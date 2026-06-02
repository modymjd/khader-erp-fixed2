'use client'

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { EmployeeList, EmployeeDetail } from '@/backend/route-params';
import { getShiftOptions, getDepartmentOptions, createEmployee } from '@/backend/actions/EmployeeCreate';
import type { CreateEmployeeInput, ShiftOption } from '@/backend/actions/EmployeeCreate';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';

const initialForm: CreateEmployeeInput = {
  fullName: '',
  nationalId: '',
  department: '',
  position: '',
  hireDate: '',
  baseSalary: 0,
  allowances: 0,
  enableSystemAccess: false,
  shiftId: null,
  profileImageUrl: null,
  phoneNumber: null,
  emergencyContactName: null,
  emergencyContactPhone: null,
  address: null,
  accountEmail: null,
  initialPassword: null,
};

// Export States
export interface EmployeeCreateState {
  /** 是否正在加载依赖数据 */
  isFetching: boolean;
  /** 是否正在保存 */
  isSaving: boolean;
  /** 是否正在上传图片 */
  isUploading: boolean;
  /** 表单数据对象 */
  form: CreateEmployeeInput;
  /** 班次选项列表 */
  shifts: ShiftOption[];
  /** 部门建议列表 */
  departments: string[];
}

// Export Handlers
export interface EmployeeCreateHandlers {
  /** 通用字段变更处理函数 */
  handleFieldChange: <K extends keyof CreateEmployeeInput>(field: K, value: CreateEmployeeInput[K]) => void;
  /** 图片上传处理 */
  handleImageUpload: (e: React.ChangeEvent<HTMLInputElement>) => Promise<void>;
  /** 保存表单，createAnother 为 true 时保存后重置表单继续添加 */
  handleSave: (createAnother: boolean) => Promise<void>;
  /** 滚动到指定的锚点区域 */
  scrollToSection: (id: string) => void;
  /** 取消并返回列表页 */
  handleCancel: () => void;
}

export function useEmployeeCreate(): {
  state: EmployeeCreateState
  handlers: EmployeeCreateHandlers
} {
  const router = useRouter();

  // ===== State =====
  const [isFetching, setIsFetching] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [form, setForm] = useState<CreateEmployeeInput>(initialForm);
  const [shifts, setShifts] = useState<ShiftOption[]>([]);
  const [departments, setDepartments] = useState<string[]>([]);

  // ===== Effects =====
  useEffect(() => {
    let isMounted = true;
    const loadDependencies = async () => {
      try {
        const [shiftData, deptData] = await Promise.all([
          getShiftOptions(),
          getDepartmentOptions()
        ]);
        
        if (isMounted) {
          setShifts(shiftData.options);
          setDepartments(deptData.options);

          const defaultShift = shiftData.options.find(s => s.is_default);
          if (defaultShift) {
            setForm(prev => ({ ...prev, shiftId: defaultShift.shift_id }));
          }
        }
      } catch (error: any) {
        toast.error(error.message || "Failed to load dependencies");
      } finally {
        if (isMounted) setIsFetching(false);
      }
    };
    loadDependencies();
    return () => { isMounted = false; };
  }, []);

  // ===== Handlers =====
  const handleFieldChange = useCallback(<K extends keyof CreateEmployeeInput>(field: K, value: CreateEmployeeInput[K]) => {
    setForm(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const url = await upload_image_file(file);
      handleFieldChange('profileImageUrl', url);
      toast.success("Image uploaded successfully");
    } catch (error: any) {
      toast.error(error.message || 'Image upload failed');
    } finally {
      setIsUploading(false);
    }
  };

  const handleSave = async (createAnother: boolean) => {
    if (!form.fullName || !form.nationalId || !form.department || !form.position || !form.hireDate) {
      toast.error("Please fill in all mandatory fields (Name, National ID, Department, Position, Hire Date)");
      return;
    }
    
    if (form.enableSystemAccess && (!form.accountEmail || !form.initialPassword)) {
      toast.error("Account email and initial password are required for system access");
      return;
    }

    setIsSaving(true);
    try {
      const data = await createEmployee(form);
      toast.success("Employee profile created successfully");
      
      if (createAnother) {
        setForm({
          ...initialForm,
          shiftId: shifts.find(s => s.is_default)?.shift_id || null
        });
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        EmployeeDetail.navigateToWithEmployeeId(router, { employeeId: data.employee_id });
      }
    } catch (error: any) {
      toast.error(error.message || "Failed to create employee");
    } finally {
      setIsSaving(false);
    }
  };

  const scrollToSection = useCallback((id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleCancel = () => {
    EmployeeList.navigateTo(router);
  };

  return {
    state: {
      isFetching,
      isSaving,
      isUploading,
      form,
      shifts,
      departments
    },
    handlers: {
      handleFieldChange,
      handleImageUpload,
      handleSave,
      scrollToSection,
      handleCancel
    }
  };
}
