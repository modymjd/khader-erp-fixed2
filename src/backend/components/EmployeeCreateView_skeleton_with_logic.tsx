'use client';

import { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { EmployeeList, EmployeeDetail } from '@/backend/route-params';
import { getShiftOptions, getDepartmentOptions, createEmployee } from '@/backend/actions/EmployeeCreate';
import type { CreateEmployeeInput, ShiftOption } from '@/backend/actions/EmployeeCreate';
import { toast } from "sonner";
import { upload_image_file } from '@/tools/tools';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Label } from "@/components/ui/label";

// ===== 枚举映射 =====
// 此页面没有用到后端的展示状态枚举映射，Role 和 System Access 为硬编码展示逻辑。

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
  initialPassword: null
};
export default function EmployeeCreatePage() {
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
        const [shiftData, deptData] = await Promise.all([getShiftOptions(), getDepartmentOptions()]);
        if (isMounted) {
          setShifts(shiftData.options);
          setDepartments(deptData.options);
          const defaultShift = shiftData.options.find(s => s.is_default);
          if (defaultShift) {
            setForm(prev => ({
              ...prev,
              shiftId: defaultShift.shift_id
            }));
          }
        }
      } catch (error: any) {
        toast.error(error.message || "Failed to load dependencies");
      } finally {
        if (isMounted) setIsFetching(false);
      }
    };
    loadDependencies();
    return () => {
      isMounted = false;
    };
  }, []);

  // ===== Handlers =====
  const handleFieldChange = <K extends keyof CreateEmployeeInput,>(field: K, value: CreateEmployeeInput[K]) => {
    setForm(prev => ({
      ...prev,
      [field]: value
    }));
  };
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
        window.scrollTo({
          top: 0,
          behavior: 'smooth'
        });
      } else {
        EmployeeDetail.navigateToWithEmployeeId(router, {
          employeeId: data.employee_id
        });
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
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }, []);

  // ===== Render =====
  if (isFetching) {
    return <div data-api-unique-id='employeecreateview-skeleton-with-logic-r5d43af81652a78eb-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
        <p data-api-unique-id='employeecreateview-skeleton-with-logic-r008f70d9fd1c6f8e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Loading components...</p>
      </div>;
  }
  return <div data-api-unique-id='employeecreateview-skeleton-with-logic-r02c55ac7401168fb-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
      <header data-api-unique-id='employeecreateview-skeleton-with-logic-r86a725c91552750a-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
        <div data-api-unique-id='employeecreateview-skeleton-with-logic-r9833144b1b99502f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
          <Button variant="outline" onClick={() => EmployeeList.navigateTo(router)} disabled={isSaving} data-api-unique-id='employeecreateview-skeleton-with-logic-rc42f42265427d28e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button variant="secondary" onClick={() => handleSave(true)} disabled={isSaving || isUploading} data-api-unique-id='employeecreateview-skeleton-with-logic-rc3ff0a15b0381e56-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            Save & Add
          </Button>
          <Button onClick={() => handleSave(false)} disabled={isSaving || isUploading} data-api-unique-id='employeecreateview-skeleton-with-logic-rd69ab9c6417b41ab-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            Save Employee
          </Button>
        </div>
      </header>

      <div data-api-unique-id='employeecreateview-skeleton-with-logic-r8d3ea1889ccc500a-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
        <aside data-api-unique-id='employeecreateview-skeleton-with-logic-r618615f37462e637-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
          <nav data-api-unique-id='employeecreateview-skeleton-with-logic-r4a27561e14c19d07-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <ul data-api-unique-id='employeecreateview-skeleton-with-logic-re3ad6d4398278375-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <li data-api-unique-id='employeecreateview-skeleton-with-logic-rd1a8378c4fa3aa77-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'><Button variant="ghost" onClick={() => scrollToSection('profile')} data-api-unique-id='employeecreateview-skeleton-with-logic-r7fe743f123f80f9d-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Profile & Identity</Button></li>
              <li data-api-unique-id='employeecreateview-skeleton-with-logic-rc79a37c3fef394c1-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'><Button variant="ghost" onClick={() => scrollToSection('employment')} data-api-unique-id='employeecreateview-skeleton-with-logic-r7b60ff99e7684be8-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Employment Details</Button></li>
              <li data-api-unique-id='employeecreateview-skeleton-with-logic-r4fb18bff410a83f5-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'><Button variant="ghost" onClick={() => scrollToSection('compensation')} data-api-unique-id='employeecreateview-skeleton-with-logic-r218ce7727a266ebb-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Compensation</Button></li>
              <li data-api-unique-id='employeecreateview-skeleton-with-logic-rf6049375a87fa90f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'><Button variant="ghost" onClick={() => scrollToSection('contact')} data-api-unique-id='employeecreateview-skeleton-with-logic-r3097c417e97366ea-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Contact Information</Button></li>
              <li data-api-unique-id='employeecreateview-skeleton-with-logic-r647e7bb6ed8f18fb-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'><Button variant="ghost" onClick={() => scrollToSection('system')} data-api-unique-id='employeecreateview-skeleton-with-logic-r90fe6c0ba999c724-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>System Access</Button></li>
            </ul>
          </nav>
        </aside>

        <div data-api-unique-id='employeecreateview-skeleton-with-logic-r4c93ca8c2e2b1c0d-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
          <Card id="profile" data-api-unique-id='employeecreateview-skeleton-with-logic-re7ffece762410752-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeecreateview-skeleton-with-logic-r3b54501b9f3ee33f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeecreateview-skeleton-with-logic-r557126369c93ce09-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Personal Information</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeecreateview-skeleton-with-logic-r99da78ebed72713c-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-ree86d2c8823785ff-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-rf68abecd27780592-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Profile Image</Label>
                <Input type="file" accept="image/*" onChange={handleImageUpload} disabled={isUploading} data-api-unique-id='employeecreateview-skeleton-with-logic-rac04a6877e36a9b8-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
                {form.profileImageUrl && <img src={form.profileImageUrl} alt="Profile preview" data-api-unique-id='employeecreateview-skeleton-with-logic-r1b33206b5e5a3eb4-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />}
              </div>
              
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r30f0cd5e78453c14-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r35a81a0eb0b5cb7e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Full Name *</Label>
                <Input value={form.fullName} onChange={e => handleFieldChange('fullName', e.target.value)} placeholder="Enter full name" data-api-unique-id='employeecreateview-skeleton-with-logic-r2d34ec0f4566b75b-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r0491d972785795d2-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r4662b9c99f8355e3-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>National ID *</Label>
                <Input value={form.nationalId} onChange={e => handleFieldChange('nationalId', e.target.value)} placeholder="Enter national identification number" data-api-unique-id='employeecreateview-skeleton-with-logic-rfceeb01067ddd0d6-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          <Card id="employment" data-api-unique-id='employeecreateview-skeleton-with-logic-rcc68f93e9a913f17-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeecreateview-skeleton-with-logic-rc7f140b90795a753-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeecreateview-skeleton-with-logic-r1c55ba36b9605f82-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Job Assignment</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeecreateview-skeleton-with-logic-r8c729d7ec4275142-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-re97e8f1c23103c59-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r00bb14be01cf017f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Department *</Label>
                <Input list="department-suggestions" value={form.department} onChange={e => handleFieldChange('department', e.target.value)} placeholder="Select or type department" data-api-unique-id='employeecreateview-skeleton-with-logic-r9a4bda0afce1c096-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
                <datalist id="department-suggestions" data-api-unique-id='employeecreateview-skeleton-with-logic-rc58ac3ab3ea3474b-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                  {departments.map((dept, index) => <option key={dept} value={dept} data-api-unique-id='employeecreateview-skeleton-with-logic-re6ce7e0add3797e7-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' data-api-in-loop='1' />)}
                </datalist>
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r84ff56ae6628cf1e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r7ac0ee9275eb96c2-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Position *</Label>
                <Input value={form.position} onChange={e => handleFieldChange('position', e.target.value)} placeholder="Enter job position" data-api-unique-id='employeecreateview-skeleton-with-logic-rb53d6d3d780ba1f7-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r2eb6dbb1c37f8895-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r2ab7203c12286220-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Hire Date *</Label>
                <Input type="date" value={form.hireDate} onChange={e => handleFieldChange('hireDate', e.target.value)} data-api-unique-id='employeecreateview-skeleton-with-logic-rf9e97f9d8bda5718-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r67c09a03e77e515d-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r3133c046c450c629-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Shift Assignment</Label>
                <Select value={form.shiftId || undefined} onValueChange={val => handleFieldChange('shiftId', val)} data-api-unique-id='employeecreateview-skeleton-with-logic-r802d46f91e2fcc4d-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='employeecreateview-skeleton-with-logic-r79180c67d0f75eb3-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                    <SelectValue placeholder="Select shift schedule" data-api-unique-id='employeecreateview-skeleton-with-logic-r33a29371659541ca-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='employeecreateview-skeleton-with-logic-r91ef4644528c1658-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                    {shifts.map((shift, index) => <SelectItem key={shift.shift_id} value={shift.shift_id} data-api-unique-id='employeecreateview-skeleton-with-logic-rbacfde826c2daf3c-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`shifts-${index}-shift_name`} data-api-map-var-name='shift'>
                        {shift.shift_name} ({shift.shift_time}) {shift.is_default && " - Default"}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          <Card id="compensation" data-api-unique-id='employeecreateview-skeleton-with-logic-r33841d2db4751002-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeecreateview-skeleton-with-logic-r32c48708ddcf27ed-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeecreateview-skeleton-with-logic-rc4b7fcb8c28fb453-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Salary Information</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeecreateview-skeleton-with-logic-r5fa063896a15b9c5-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r47763a386d567bf2-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r91858ef01a829a71-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Base Salary *</Label>
                <Input type="number" min="0" step="0.01" value={form.baseSalary.toString()} onChange={e => handleFieldChange('baseSalary', parseFloat(e.target.value) || 0)} data-api-unique-id='employeecreateview-skeleton-with-logic-ra39d63c32c585a57-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-rc95417a5bd7fe4c1-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r31ecb1ef8fa56977-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Allowances</Label>
                <Input type="number" min="0" step="0.01" value={form.allowances?.toString() || ''} onChange={e => handleFieldChange('allowances', parseFloat(e.target.value) || 0)} data-api-unique-id='employeecreateview-skeleton-with-logic-r2deddbc99f594488-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          <Card id="contact" data-api-unique-id='employeecreateview-skeleton-with-logic-rb5d212bd8daf34ce-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeecreateview-skeleton-with-logic-r7bdd955c5ddc7f57-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeecreateview-skeleton-with-logic-r37ef2c61dc7c8a0a-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Contact & Location</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeecreateview-skeleton-with-logic-r317304a7c2d2b298-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-rd26261f978bf220f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r26ad49bd8de3ba9d-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Phone Number</Label>
                <Input type="tel" value={form.phoneNumber || ''} onChange={e => handleFieldChange('phoneNumber', e.target.value)} placeholder="Enter primary phone number" data-api-unique-id='employeecreateview-skeleton-with-logic-ref376734c4651da1-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r3a549ceeda326878-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r5ef47d2bef99717b-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Emergency Contact Name</Label>
                <Input value={form.emergencyContactName || ''} onChange={e => handleFieldChange('emergencyContactName', e.target.value)} data-api-unique-id='employeecreateview-skeleton-with-logic-rd9d1b2cccec7bb53-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r8ab3dadc64782169-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-rf8fad49411726041-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Emergency Contact Phone</Label>
                <Input type="tel" value={form.emergencyContactPhone || ''} onChange={e => handleFieldChange('emergencyContactPhone', e.target.value)} data-api-unique-id='employeecreateview-skeleton-with-logic-r28ca3dbca2ab08e3-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r792495ffd5cc073a-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r3226f2c7b4d5573e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Address</Label>
                <Textarea value={form.address || ''} onChange={e => handleFieldChange('address', e.target.value)} placeholder="Enter full residential address" data-api-unique-id='employeecreateview-skeleton-with-logic-rbfc23a2a074716e0-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>
            </CardContent>
          </Card>

          <Card id="system" data-api-unique-id='employeecreateview-skeleton-with-logic-r82fbbc27bd98b659-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='employeecreateview-skeleton-with-logic-rda83cdb0387fb672-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='employeecreateview-skeleton-with-logic-r4352370b95a548e2-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Account Linking</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='employeecreateview-skeleton-with-logic-r695284ac6963c3b2-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
              <div data-api-unique-id='employeecreateview-skeleton-with-logic-r77580e971efc4dcc-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='employeecreateview-skeleton-with-logic-rdcbf157698752b9e-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Enable System Access (Create Linked Account)</Label>
                <Switch checked={form.enableSystemAccess || false} onCheckedChange={checked => handleFieldChange('enableSystemAccess', checked)} data-api-unique-id='employeecreateview-skeleton-with-logic-r918dab3adf171509-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
              </div>

              {form.enableSystemAccess && <div data-api-unique-id='employeecreateview-skeleton-with-logic-r78b24360772de226-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                  <div data-api-unique-id='employeecreateview-skeleton-with-logic-r0311d67ad14286d1-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                    <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r5946c766f116b676-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Account Email *</Label>
                    <Input type="email" value={form.accountEmail || ''} onChange={e => handleFieldChange('accountEmail', e.target.value)} placeholder="Email for login" data-api-unique-id='employeecreateview-skeleton-with-logic-r8f3865c850d813ff-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
                  </div>

                  <div data-api-unique-id='employeecreateview-skeleton-with-logic-r29cdcee7059163ea-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                    <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r5bd18bb80e92b23f-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Initial Password *</Label>
                    <Input type="password" value={form.initialPassword || ''} onChange={e => handleFieldChange('initialPassword', e.target.value)} placeholder="Set initial login password" data-api-unique-id='employeecreateview-skeleton-with-logic-r316b731f37582b60-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic' />
                  </div>

                  <div data-api-unique-id='employeecreateview-skeleton-with-logic-r7ae66e34fbf4f6bb-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                    <Label data-api-unique-id='employeecreateview-skeleton-with-logic-r37a188ead907cdc1-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>Role</Label>
                    <div data-api-unique-id='employeecreateview-skeleton-with-logic-rbc5f18c594bd9675-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>
                      <Badge variant="secondary" data-api-unique-id='employeecreateview-skeleton-with-logic-r9651cf796ed78002-s2930902156' data-api-unique-page-name='src/backend/components/EmployeeCreateView_skeleton_with_logic'>EMPLOYEE</Badge>
                    </div>
                  </div>
                </div>}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>;
}