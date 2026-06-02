'use client'

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EmployeeEdit, EmployeeList, EmployeeDetail } from '@/backend/route-params';
import {
  getEmployeeEditDetail,
  updateEmployee,
  getShiftOptions,
  getDepartmentOptions,
  getPositionOptions
} from '@/backend/actions/EmployeeEdit';
import type {
  EmployeeEditDetail,
  UpdateEmployeeInput,
  EmployeeStatus,
  ShiftOption
} from '@/backend/actions/EmployeeEdit';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<EmployeeStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  TERMINATED: 'Terminated',
  ON_LEAVE: 'On Leave'
};

export interface EmployeeEditState {
  /** 加载状态 */
  loading: boolean;
  /** 保存中状态 */
  saving: boolean;
  /** 初始员工详情数据 */
  initData: EmployeeEditDetail | null;
  /** 班次选项列表 */
  shifts: ShiftOption[];
  /** 部门选项列表 */
  departments: string[];
  /** 职位选项列表 */
  positions: string[];
  /** 表单编辑数据 */
  formData: UpdateEmployeeInput | null;
  /** 当前选中的班次详情（计算属性） */
  selectedShift: ShiftOption | null;
  /** 状态枚举对应的文本标签 */
  statusLabels: Record<EmployeeStatus, string>;
}

export interface EmployeeEditHandlers {
  /** 更新表单字段 */
  handleFieldChange: <K extends keyof UpdateEmployeeInput>(field: K, value: UpdateEmployeeInput[K]) => void;
  /** 处理头像上传 */
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 提交保存修改 */
  handleSave: () => Promise<void>;
  /** 放弃修改，返回详情页 */
  handleDiscard: () => void;
  /** 返回员工列表页（用于错误兜底） */
  handleBackToList: () => void;
}

export const useEmployeeEdit = (): { state: EmployeeEditState, handlers: EmployeeEditHandlers } => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = EmployeeEdit.getParams(searchParams);
  const { employeeId } = params;

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initData, setInitData] = useState<EmployeeEditDetail | null>(null);
  
  const [shifts, setShifts] = useState<ShiftOption[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);
  const [positions, setPositions] = useState<string[]>([]);
  
  const [formData, setFormData] = useState<UpdateEmployeeInput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    if (!employeeId) {
      EmployeeList.navigateTo(router);
      return;
    }

    const fetchData = async () => {
      setLoading(true);
      try {
        const [detailRes, shiftsRes, deptRes, posRes] = await Promise.all([
          getEmployeeEditDetail({ employeeId }),
          getShiftOptions(),
          getDepartmentOptions(),
          getPositionOptions()
        ]);

        const emp = detailRes.employee;
        setInitData(emp);
        setShifts(shiftsRes.shifts);
        setDepartments(deptRes.departments);
        setPositions(posRes.positions);

        setFormData({
          employee_id: emp.employee_id,
          employee_fullName: emp.employee_fullName,
          employee_nationalId: emp.employee_nationalId,
          employee_phoneNumber: emp.employee_phoneNumber,
          employee_address: emp.employee_address,
          employee_profileImageUrl: emp.employee_profileImageUrl,
          employee_employeeCode: emp.employee_employeeCode,
          employee_department: emp.employee_department,
          employee_position: emp.employee_position,
          employee_hireDate: emp.employee_hireDate.split('T')[0], // Extract pure YYYY-MM-DD
          employee_baseSalary: emp.employee_baseSalary,
          employee_allowances: emp.employee_allowances,
          employee_emergencyContactName: emp.employee_emergencyContactName,
          employee_emergencyContactPhone: emp.employee_emergencyContactPhone,
          employee_status: emp.employee_status,
          employee_shiftId: emp.employee_shiftId,
          salary_effectiveDate: null,
          shift_effectiveDate: null,
        });
      } catch (error: unknown) {
        const errMsg = error instanceof Error ? error.message : String(error);
        toast.error(errMsg);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [employeeId, router]);

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof UpdateEmployeeInput>(field: K, value: UpdateEmployeeInput[K]) => {
    setFormData(prev => {
      if (!prev) return prev;
      return { ...prev, [field]: value };
    });
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      toast.info('Uploading image...');
      const url = await upload_image_file(file);
      handleFieldChange('employee_profileImageUrl', url);
      toast.success('Image uploaded');
    } catch (error: unknown) {
      toast.error('Image upload failed');
    }
  };

  const handleSave = async () => {
    if (!formData) return;
    setSaving(true);
    try {
      const payload: UpdateEmployeeInput = { ...formData };
      
      // Transform local pure dates to standard UTC start-of-day ISO string for DB storage
      if (payload.employee_hireDate && !payload.employee_hireDate.includes('T')) {
        payload.employee_hireDate = `${payload.employee_hireDate}T00:00:00.000Z`;
      }
      if (payload.salary_effectiveDate && !payload.salary_effectiveDate.includes('T')) {
        payload.salary_effectiveDate = `${payload.salary_effectiveDate}T00:00:00.000Z`;
      }
      if (payload.shift_effectiveDate && !payload.shift_effectiveDate.includes('T')) {
        payload.shift_effectiveDate = `${payload.shift_effectiveDate}T00:00:00.000Z`;
      }

      await updateEmployee(payload);
      toast.success('Employee updated successfully');
      EmployeeDetail.navigateToWithEmployeeId(router, { employeeId: formData.employee_id });
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : String(error);
      toast.error(errMsg);
    } finally {
      setSaving(false);
    }
  };

  const handleDiscard = useCallback(() => {
    if (initData?.employee_id) {
      EmployeeDetail.navigateToWithEmployeeId(router, { employeeId: initData.employee_id });
    } else {
      EmployeeList.navigateTo(router);
    }
  }, [initData, router]);

  const handleBackToList = useCallback(() => {
    EmployeeList.navigateTo(router);
  }, [router]);

  // ===== Computed =====
  const selectedShift = useMemo(() => {
    if (!formData?.employee_shiftId) return null;
    return shifts.find(s => s.shift_id === formData.employee_shiftId) || null;
  }, [formData?.employee_shiftId, shifts]);

  return {
    state: {
      loading,
      saving,
      initData,
      shifts,
      departments,
      positions,
      formData,
      selectedShift,
      statusLabels: STATUS_LABELS
    },
    handlers: {
      handleFieldChange,
      handleImageUpload,
      handleSave,
      handleDiscard,
      handleBackToList
    }
  };
};
