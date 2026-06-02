'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { EmployeeEdit, EmployeeList, EmployeeDetail } from '@/backend/route-params';
import { getEmployeeEditDetail, updateEmployee, getShiftOptions, getDepartmentOptions, getPositionOptions } from '@/backend/actions/EmployeeEdit';
import type { EmployeeEditDetail, UpdateEmployeeInput, EmployeeStatus, ShiftOption } from '@/backend/actions/EmployeeEdit';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<EmployeeStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  TERMINATED: 'Terminated',
  ON_LEAVE: 'On Leave'
};
export default function EmployeeEditPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = EmployeeEdit.getParams(searchParams);
  const {
    employeeId
  } = params;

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
        const [detailRes, shiftsRes, deptRes, posRes] = await Promise.all([getEmployeeEditDetail({
          employeeId
        }), getShiftOptions(), getDepartmentOptions(), getPositionOptions()]);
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
          employee_hireDate: emp.employee_hireDate.split('T')[0],
          // Extract pure YYYY-MM-DD
          employee_baseSalary: emp.employee_baseSalary,
          employee_allowances: emp.employee_allowances,
          employee_emergencyContactName: emp.employee_emergencyContactName,
          employee_emergencyContactPhone: emp.employee_emergencyContactPhone,
          employee_status: emp.employee_status,
          employee_shiftId: emp.employee_shiftId,
          salary_effectiveDate: null,
          shift_effectiveDate: null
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
  // 场景 B: 表单纯 state 更新，无副作用，无需 useRef 拦截 IME
  const handleFieldChange = <K extends keyof UpdateEmployeeInput,>(field: K, value: UpdateEmployeeInput[K]) => {
    setFormData(prev => {
      if (!prev) return prev;
      return {
        ...prev,
        [field]: value
      };
    });
  };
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
      const payload: UpdateEmployeeInput = {
        ...formData
      };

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
      EmployeeDetail.navigateToWithEmployeeId(router, {
        employeeId: formData.employee_id
      });
    } catch (error: unknown) {
      const errMsg = error instanceof Error ? error.message : String(error);
      toast.error(errMsg);
    } finally {
      setSaving(false);
    }
  };
  const handleDiscard = useCallback(() => {
    if (initData?.employee_id) {
      EmployeeDetail.navigateToWithEmployeeId(router, {
        employeeId: initData.employee_id
      });
    } else {
      EmployeeList.navigateTo(router);
    }
  }, [initData, router]);

  // ===== Computed =====
  const selectedShift = useMemo(() => {
    if (!formData?.employee_shiftId) return null;
    return shifts.find(s => s.shift_id === formData.employee_shiftId) || null;
  }, [formData?.employee_shiftId, shifts]);

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='employeeeditview-skeleton-with-logic-rc709b7920cdc110a-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
        <p data-api-unique-id='employeeeditview-skeleton-with-logic-r29b361c9806c35fc-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Loading employee data...</p>
      </div>;
  }
  if (!initData || !formData) {
    return <div data-api-unique-id='employeeeditview-skeleton-with-logic-rb861ebb8d4cf1e98-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
        <p data-api-unique-id='employeeeditview-skeleton-with-logic-r22128a475056cbc8-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Employee not found or data is empty.</p>
        <Button onClick={() => EmployeeList.navigateTo(router)} data-api-unique-id='employeeeditview-skeleton-with-logic-r50f33c7e47de2c49-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Back to List</Button>
      </div>;
  }
  return <div data-api-unique-id='employeeeditview-skeleton-with-logic-r43fa8f315194b74f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
      <header data-api-unique-id='employeeeditview-skeleton-with-logic-rf397f423bff8a247-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
        <div data-api-unique-id='employeeeditview-skeleton-with-logic-r8558c14680584d84-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
          <span data-api-unique-id='employeeeditview-skeleton-with-logic-r7fc8c0ad3279ce11-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>{initData.employee_fullName}</span>
          <span data-api-unique-id='employeeeditview-skeleton-with-logic-ra04b47a02179ed74-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'> ({initData.employee_employeeCode})</span>
        </div>
        <div data-api-unique-id='employeeeditview-skeleton-with-logic-r3798f31f85c3f6e9-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
          <Button variant="outline" disabled={saving} onClick={handleDiscard} data-api-unique-id='employeeeditview-skeleton-with-logic-rac4702d5a73ed80f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            Discard Changes
          </Button>
          <Button disabled={saving} onClick={handleSave} data-api-unique-id='employeeeditview-skeleton-with-logic-r8f9efdf5da29dedf-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            Save Config
          </Button>
        </div>
      </header>

      <main data-api-unique-id='employeeeditview-skeleton-with-logic-r1f42494c5aee2502-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
        <div data-api-unique-id='employeeeditview-skeleton-with-logic-rc5810b2e5cc3daae-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
          {/* Module A: Personal Identity Matrix */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-r644f58073626d9bd-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-r0baea7563aa0d2e0-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Personal Information</h2>
            
            <div data-api-unique-id='employeeeditview-skeleton-with-logic-r21b2dcaf14929bc8-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              {formData.employee_profileImageUrl ? <img src={formData.employee_profileImageUrl} alt="Profile preview" data-api-unique-id='employeeeditview-skeleton-with-logic-r724cb7c2e4aa1f39-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' /> : <p data-api-unique-id='employeeeditview-skeleton-with-logic-r43a787902f63cf01-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>No Image</p>}
              <Input type="file" accept="image/*" disabled={saving} onChange={handleImageUpload} data-api-unique-id='employeeeditview-skeleton-with-logic-r83896d905ab2486b-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
            </div>

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r9c13873d6f2ac0dd-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Full Name</label>
            <Input value={formData.employee_fullName} disabled={saving} onChange={e => handleFieldChange('employee_fullName', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r9a64b2ef0c7c2336-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-re405a5ed1338a87d-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>National ID</label>
            <Input value={formData.employee_nationalId} disabled={saving} onChange={e => handleFieldChange('employee_nationalId', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r9fe3bed140c08f86-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r7c2e904ff6e083f3-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Phone Number</label>
            <Input value={formData.employee_phoneNumber || ''} disabled={saving} onChange={e => handleFieldChange('employee_phoneNumber', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-rea71944c1ca833f2-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r86603c56e9a3a45f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Physical Address</label>
            <Textarea value={formData.employee_address || ''} disabled={saving} onChange={e => handleFieldChange('employee_address', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r941f571d0832e5d5-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
          </section>

          {/* Module B: Organizational Placement */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-rd2a94ad881e67662-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-r6cb1559777877ab5-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Corporate Assignment</h2>
            
            <label data-api-unique-id='employeeeditview-skeleton-with-logic-rfae6396fc629b40d-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Employee Code</label>
            <Input value={formData.employee_employeeCode} disabled={saving} onChange={e => handleFieldChange('employee_employeeCode', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r6695f5998271c92f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-red70affbe6bdb420-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Department</label>
            <Select value={formData.employee_department} disabled={saving} onValueChange={v => handleFieldChange('employee_department', v)} data-api-unique-id='employeeeditview-skeleton-with-logic-r35bf2c48e2cb9279-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='employeeeditview-skeleton-with-logic-r331ebae36542cb0a-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <SelectValue placeholder="Select Department" data-api-unique-id='employeeeditview-skeleton-with-logic-r61206a9aa6cc68e7-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='employeeeditview-skeleton-with-logic-rf08e3efbbbfedd13-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                {departments.map((d, index) => <SelectItem key={d} value={d} data-api-unique-id='employeeeditview-skeleton-with-logic-r388df567c21b23e0-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`departments-${index}-$item`} data-api-map-var-name='d'>{d}</SelectItem>)}
                {!departments.includes(formData.employee_department) && formData.employee_department && <SelectItem value={formData.employee_department} data-api-unique-id='employeeeditview-skeleton-with-logic-rc2378ed5c5ac8b65-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>{formData.employee_department}</SelectItem>}
              </SelectContent>
            </Select>

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-rbd0b1686ce1f6cec-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Position</label>
            <Select value={formData.employee_position} disabled={saving} onValueChange={v => handleFieldChange('employee_position', v)} data-api-unique-id='employeeeditview-skeleton-with-logic-rd06f3d8e92e2100e-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='employeeeditview-skeleton-with-logic-r0ccb8b89ffbcbff4-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <SelectValue placeholder="Select Position" data-api-unique-id='employeeeditview-skeleton-with-logic-r3e0de0f05c2bd075-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='employeeeditview-skeleton-with-logic-r6ba06ce693a07192-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                {positions.map((p, index) => <SelectItem key={p} value={p} data-api-unique-id='employeeeditview-skeleton-with-logic-rba8749c73c1968a1-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`positions-${index}-$item`} data-api-map-var-name='p'>{p}</SelectItem>)}
                {!positions.includes(formData.employee_position) && formData.employee_position && <SelectItem value={formData.employee_position} data-api-unique-id='employeeeditview-skeleton-with-logic-r417155adc46ff5cd-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>{formData.employee_position}</SelectItem>}
              </SelectContent>
            </Select>

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r1a51a11aba34f81d-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Hire Date</label>
            <Input type="date" value={formData.employee_hireDate} disabled={saving} onChange={e => handleFieldChange('employee_hireDate', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r166741918cea2887-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
          </section>

          {/* Module C: Compensation Parameters */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-redda270ec02c7222-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-r072e16234d007611-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Payroll Configuration</h2>
            <div data-api-unique-id='employeeeditview-skeleton-with-logic-rbec1c93085845216-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <p data-api-unique-id='employeeeditview-skeleton-with-logic-r7a0e4ce35c6f8af1-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Salary changes apply to future payroll and attendance calculations unless an effective date is specified.</p>
            </div>
            
            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r9c3b198c213de668-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Base Salary</label>
            <Input type="number" value={formData.employee_baseSalary} disabled={saving} onChange={e => handleFieldChange('employee_baseSalary', Number(e.target.value))} data-api-unique-id='employeeeditview-skeleton-with-logic-r72f7d0309f7a6c8b-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r64ff8609f724dbf9-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Allowances</label>
            <Input type="number" value={formData.employee_allowances} disabled={saving} onChange={e => handleFieldChange('employee_allowances', Number(e.target.value))} data-api-unique-id='employeeeditview-skeleton-with-logic-re9da291caa92e66f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-ra4e53a9836185299-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Effective Date</label>
            <Input type="date" value={formData.salary_effectiveDate || ''} disabled={saving} onChange={e => handleFieldChange('salary_effectiveDate', e.target.value || null)} data-api-unique-id='employeeeditview-skeleton-with-logic-r74ffb7c11c09d246-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
          </section>

          {/* Module D: Emergency Protocol */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-r1235e2925f7ee1f7-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-r55752e42fd839ef8-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Emergency Contacts</h2>
            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r717256a36614c1a4-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Emergency Contact Name</label>
            <Input value={formData.employee_emergencyContactName || ''} disabled={saving} onChange={e => handleFieldChange('employee_emergencyContactName', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-rd90c2e1f0d51098c-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r677191aef062ad65-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Emergency Contact Phone</label>
            <Input value={formData.employee_emergencyContactPhone || ''} disabled={saving} onChange={e => handleFieldChange('employee_emergencyContactPhone', e.target.value)} data-api-unique-id='employeeeditview-skeleton-with-logic-r68dafb35fec6b740-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
          </section>
        </div>

        <div data-api-unique-id='employeeeditview-skeleton-with-logic-r85417f8a81052c9a-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
          {/* Module E: Employment Status Control */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-rc74f2f6c8f9e32c6-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-rde50d1e7f4e8a28b-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Operational Status</h2>
            <Badge data-api-unique-id='employeeeditview-skeleton-with-logic-r84e88545ba1de899-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>{STATUS_LABELS[initData.employee_status]}</Badge>
            
            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r36ab6d11c8553f90-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>New Status</label>
            <Select value={formData.employee_status} disabled={saving} onValueChange={v => handleFieldChange('employee_status', v as EmployeeStatus)} data-api-unique-id='employeeeditview-skeleton-with-logic-r1881955619e8c9a5-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='employeeeditview-skeleton-with-logic-r77283a7b04b08bb3-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <SelectValue placeholder="Select Status" data-api-unique-id='employeeeditview-skeleton-with-logic-rce0874b13ac66e0e-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='employeeeditview-skeleton-with-logic-r0b31a7a89af0eb79-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                {(Object.keys(STATUS_LABELS) as EmployeeStatus[]).map((key, index) => <SelectItem key={key} value={key} data-api-unique-id='employeeeditview-skeleton-with-logic-rcd283e35d93a21d9-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' data-api-in-loop='1'>{STATUS_LABELS[key]}</SelectItem>)}
              </SelectContent>
            </Select>
          </section>

          {/* Module F: Shift & Attendance Assignment */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-r818b78331038ada3-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-red4ea9f35e943e3e-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Schedule Configuration</h2>
            
            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r78fac21f042c3a08-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Assigned Shift</label>
            <Select value={formData.employee_shiftId || "NONE"} disabled={saving} onValueChange={v => handleFieldChange('employee_shiftId', v === "NONE" ? null : v)} data-api-unique-id='employeeeditview-skeleton-with-logic-r1b8f9b0ec978855c-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <SelectTrigger data-api-unique-id='employeeeditview-skeleton-with-logic-r11dcd034ead4bbf4-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <SelectValue placeholder="Select Shift" data-api-unique-id='employeeeditview-skeleton-with-logic-r18acc4617b317870-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
              </SelectTrigger>
              <SelectContent data-api-unique-id='employeeeditview-skeleton-with-logic-r44de87c6d7507bbf-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <SelectItem value="NONE" data-api-unique-id='employeeeditview-skeleton-with-logic-r157900a3d4439d8c-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>No Shift</SelectItem>
                {shifts.map((s, index) => <SelectItem key={s.shift_id} value={s.shift_id} data-api-unique-id='employeeeditview-skeleton-with-logic-re74e675d64df5765-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_name`} data-api-map-var-name='s'>
                    {s.shift_name}
                  </SelectItem>)}
              </SelectContent>
            </Select>

            {selectedShift ? <div data-api-unique-id='employeeeditview-skeleton-with-logic-r8bb12f5a2d2b1213-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
                <p data-api-unique-id='employeeeditview-skeleton-with-logic-r06ba50a4a578a4e6-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Start Time: {selectedShift.shift_startTime}</p>
                <p data-api-unique-id='employeeeditview-skeleton-with-logic-r26aa948f08b0aa20-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>End Time: {selectedShift.shift_endTime}</p>
                <p data-api-unique-id='employeeeditview-skeleton-with-logic-r53da6d42c2e16d66-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Working Hours: {selectedShift.shift_workingHours}</p>
              </div> : <p data-api-unique-id='employeeeditview-skeleton-with-logic-r979c6b557476a00e-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>No active shift selected.</p>}

            <div data-api-unique-id='employeeeditview-skeleton-with-logic-r1717fd95fc97e4af-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
              <p data-api-unique-id='employeeeditview-skeleton-with-logic-re27f8e0b74d676e1-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Shift changes apply to attendance calculations unless an effective date is specified.</p>
            </div>

            <label data-api-unique-id='employeeeditview-skeleton-with-logic-r27b443de80f50092-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Effective Date</label>
            <Input type="date" value={formData.shift_effectiveDate || ''} disabled={saving} onChange={e => handleFieldChange('shift_effectiveDate', e.target.value || null)} data-api-unique-id='employeeeditview-skeleton-with-logic-r308613735098522f-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic' />
          </section>

          {/* Module G: System Credentials & Artifacts */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-r4d5f940c457f03a8-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-r2206cb7c9d49ee0d-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>System Associations</h2>
            <p data-api-unique-id='employeeeditview-skeleton-with-logic-rc9edacd5a1828958-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Linked User Account: {initData.has_linked_user ? 'Present' : 'Not Linked'}</p>
            <p data-api-unique-id='employeeeditview-skeleton-with-logic-r6d2ee1bdefff8e25-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>QR Code Provisioning: Active (Code: {initData.employee_qrCode})</p>
          </section>

          {/* Module H: Audit Metadata */}
          <section data-api-unique-id='employeeeditview-skeleton-with-logic-red49f326bc39fc63-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>
            <h2 data-api-unique-id='employeeeditview-skeleton-with-logic-rd2dd5295c5076f80-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Record History</h2>
            <p data-api-unique-id='employeeeditview-skeleton-with-logic-re6c684bdab9d1849-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Created At: {new Date(initData.employee_createdAt).toLocaleString('en-US')}</p>
            <p data-api-unique-id='employeeeditview-skeleton-with-logic-r4509d5d6d28fd819-s824067060' data-api-unique-page-name='src/backend/components/EmployeeEditView_skeleton_with_logic'>Last Updated At: {new Date(initData.employee_updatedAt).toLocaleString('en-US')}</p>
          </section>
        </div>
      </main>
    </div>;
}