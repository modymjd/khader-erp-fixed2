'use client';

import { useState, useEffect, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DamagedInventoryList, InventoryMovementLog, DamagedInventoryCreate } from '@/backend/route-params';
import type { InventoryItemType, ItemOption, EmployeeOption } from '@/backend/actions/DamagedInventoryCreate';
import { getItemsForDamageForm, getActiveEmployees, createDamageRecord } from '@/backend/actions/DamagedInventoryCreate';
import { toast } from "sonner";

// Shadcn UI components placeholder imports
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Label } from "@/components/ui/label";
import { Popover, PopoverTrigger, PopoverContent } from "@/components/ui/popover";
import { Calendar } from "@/components/ui/calendar";
import { Separator } from "@/components/ui/separator";

// ===== 枚举映射 =====
const ITEM_TYPE_LABELS: Record<InventoryItemType, string> = {
  RAW_MATERIAL: 'Raw Material',
  FINAL_PRODUCT: 'Final Product'
};
const REASON_OPTIONS = ['Expired', 'Spillage / Handling Error', 'Manufacturing Defect', 'Storage Damage (Water/Heat)', 'Other'];
interface FormFields {
  itemType: InventoryItemType;
  itemId: string;
  quantityLost: string;
  damageDate: string; // YYYY-MM-DD
  reason: string;
  responsibleEmployeeId: string;
  notes: string;
}
export default function DamagedInventoryCreatePage() {
  const router = useRouter();
  const searchParams = useSearchParams();

  // 使用 function_note 中提供的带缓存的工具函数获取 URL 原始参数
  const urlParams = DamagedInventoryCreate.getParams(searchParams);

  // 解析并收敛初始类型
  const initialItemType: InventoryItemType = urlParams.itemType === 'FINAL_PRODUCT' ? 'FINAL_PRODUCT' : 'RAW_MATERIAL';
  const initialItemId = urlParams.itemType === 'FINAL_PRODUCT' ? urlParams.finalProductId : urlParams.rawMaterialId;

  // ===== State =====
  const [formState, setFormState] = useState<FormFields>({
    itemType: initialItemType,
    itemId: initialItemId || '',
    quantityLost: '',
    damageDate: (() => {
      // 默认今天
      const d = new Date();
      return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    })(),
    reason: '',
    responsibleEmployeeId: 'NONE',
    // 特殊值代表未选择
    notes: ''
  });
  const [items, setItems] = useState<ItemOption[]>([]);
  const [employees, setEmployees] = useState<EmployeeOption[]>([]);
  const [isLoadingInitial, setIsLoadingInitial] = useState(true);
  const [isLoadingItems, setIsLoadingItems] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // ===== Effects =====
  // 1. 初始化员工列表
  useEffect(() => {
    let isMounted = true;
    const fetchEmployees = async () => {
      try {
        const res = await getActiveEmployees();
        if (isMounted) {
          setEmployees(res.employees);
        }
      } catch (err) {
        toast.error((err as Error).message);
      } finally {
        if (isMounted) {
          setIsLoadingInitial(false);
        }
      }
    };
    fetchEmployees();
    return () => {
      isMounted = false;
    };
  }, []);

  // 2. 监听物品类型变化，重新获取物品列表
  useEffect(() => {
    let isMounted = true;
    const fetchItems = async () => {
      setIsLoadingItems(true);
      try {
        const res = await getItemsForDamageForm({
          item_type: formState.itemType
        });
        if (isMounted) {
          setItems(res.items);
          // 如果当前选择的物品在新列表中不存在，则清空
          if (formState.itemId && !res.items.some(i => i.item_id === formState.itemId)) {
            setFormState(prev => ({
              ...prev,
              itemId: ''
            }));
          }
        }
      } catch (err) {
        toast.error((err as Error).message);
      } finally {
        if (isMounted) {
          setIsLoadingItems(false);
        }
      }
    };
    fetchItems();
    return () => {
      isMounted = false;
    };
  }, [formState.itemType]); // formState.itemType 是稳定字符串，没问题

  // ===== Computed / Derived State =====
  const selectedItem = useMemo(() => {
    return items.find(i => i.item_id === formState.itemId);
  }, [items, formState.itemId]);
  const previewMetrics = useMemo(() => {
    const qLost = parseFloat(formState.quantityLost) || 0;
    const unitPrice = selectedItem?.unit_price || 0;
    const currentStock = selectedItem?.current_quantity || 0;
    const threshold = selectedItem?.low_stock_threshold || 0;
    const costImpact = qLost * unitPrice;
    const projectedStock = currentStock - qLost;
    const showLowStockWarning = projectedStock < threshold;
    return {
      unitPrice,
      costImpact,
      currentStock,
      projectedStock,
      showLowStockWarning,
      measurementUnit: selectedItem?.measurement_unit || ''
    };
  }, [selectedItem, formState.quantityLost]);
  const displayDateObj = useMemo(() => {
    if (!formState.damageDate) return undefined;
    // 使用本地时区构建年月日，不带时间后缀以避免时区偏移
    const [y, m, d] = formState.damageDate.split('-');
    return new Date(Number(y), Number(m) - 1, Number(d));
  }, [formState.damageDate]);

  // ===== Handlers =====
  const handleFormFieldChange = <K extends keyof FormFields,>(field: K, value: FormFields[K]) => {
    setFormState(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleDateSelect = (d?: Date) => {
    if (d) {
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      handleFormFieldChange('damageDate', `${yyyy}-${mm}-${dd}`);
    } else {
      handleFormFieldChange('damageDate', '');
    }
  };
  const handleSubmit = async () => {
    if (!formState.itemId) return toast.error('Please select the damaged item.');
    if (!formState.damageDate) return toast.error('Please specify the date of damage.');
    if (!formState.reason) return toast.error('Please provide a reason for the damage.');
    const quantityToDeduct = parseFloat(formState.quantityLost);
    if (isNaN(quantityToDeduct) || quantityToDeduct <= 0) {
      return toast.error('Quantity lost must be a positive number.');
    }
    if (quantityToDeduct > previewMetrics.currentStock) {
      return toast.error('Quantity lost cannot exceed the current stock level.');
    }
    setIsSubmitting(true);
    try {
      await createDamageRecord({
        item_type: formState.itemType,
        item_id: formState.itemId,
        quantity_lost: quantityToDeduct,
        damage_date: formState.damageDate,
        reason: formState.reason,
        responsible_employee_id: formState.responsibleEmployeeId !== 'NONE' ? formState.responsibleEmployeeId : undefined,
        notes: formState.notes
      });
      toast.success('Damage record successfully posted.');
      DamagedInventoryList.navigateTo(router);
    } catch (err) {
      toast.error((err as Error).message);
    } finally {
      setIsSubmitting(false);
    }
  };

  // ===== Render =====
  if (isLoadingInitial) {
    return <main data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r833ff094d5991e26-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
        <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rb807bf72324bd14a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Loading initialization data...</div>
      </main>;
  }
  return <main data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rbeee796074b2b556-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
      <header data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r7a0568c6a038c3d0-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
        <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r64425019d371d63b-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
          <span data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rdc2131b2b95c3559-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Inventory Management / Damaged Records / Record Damage</span>
          <h1 data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5932054e4b25507a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Record Damaged Inventory</h1>
        </div>
        <menu data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r471ee74be73e9c33-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
          <Button variant="outline" disabled={isSubmitting} onClick={() => DamagedInventoryList.navigateTo(router)} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rbbb3169597ffa8b4-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            Cancel
          </Button>
          <Button disabled={isSubmitting} onClick={handleSubmit} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r878e01398e521ba0-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            Confirm & Post Record
          </Button>
        </menu>
      </header>

      <article data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r49529dfe80284e26-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
        {/* Column A: Data Entry Form */}
        <section data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rce40a77f4ab12001-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
          <fieldset data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r1d402a821a265838-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r2ae38d599ac33808-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Item Identification</legend>
            
            <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-re619c307683f84f7-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r0d9e6166c147e6c0-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Item Category</Label>
              <RadioGroup value={formState.itemType} onValueChange={(val: string) => handleFormFieldChange('itemType', val as InventoryItemType)} disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rb897266f1e944f4a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rdf571a6ac83ca890-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <RadioGroupItem value="RAW_MATERIAL" id="type-rm" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r15e661d58d18465c-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  <Label htmlFor="type-rm" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r11a8f2dc2530362e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{ITEM_TYPE_LABELS['RAW_MATERIAL']}</Label>
                </div>
                <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-re2b13c38cac5ac17-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <RadioGroupItem value="FINAL_PRODUCT" id="type-fp" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r6d66c81e8fdd8348-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  <Label htmlFor="type-fp" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r9cc58233c54ee701-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{ITEM_TYPE_LABELS['FINAL_PRODUCT']}</Label>
                </div>
              </RadioGroup>
            </div>

            <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-ra6c85a23aa706a57-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r3a6d521787f4c972-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Select Specific Item</Label>
              <Select value={formState.itemId} onValueChange={val => handleFormFieldChange('itemId', val)} disabled={isLoadingItems || isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rf0cb2e1a4d084a50-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <SelectTrigger data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r29ee8fcc9b36c218-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <SelectValue placeholder={isLoadingItems ? "Loading items..." : "Select an item"} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rb2608e9d4b67aa94-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                </SelectTrigger>
                <SelectContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rf68d760cd34ead33-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  {items.length === 0 ? <SelectItem value="empty" disabled data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rd8a7f81c5d57ac6c-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>No items found</SelectItem> : items.map((item, index) => <SelectItem key={item.item_id} value={item.item_id} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r45896dc11ec54485-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`items-${index}-item_code`} data-api-map-var-name='item'>
                        {item.item_code} - {item.item_name} (Stock: {item.current_quantity})
                      </SelectItem>)}
                </SelectContent>
              </Select>
            </div>
          </fieldset>

          <Separator data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r809cbd51990f7826-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />

          <fieldset data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r4ff4521d2ff76a9a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rcb6cad0f2a35253a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Damage Metrics</legend>
            
            <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r9c1df43c4410868c-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5f977eb29f07b331-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-re3358961d1aed3a9-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Quantity Lost</Label>
                <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5526c24437f868aa-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <Input type="number" min="0" step="0.001" value={formState.quantityLost} onChange={e => handleFormFieldChange('quantityLost', e.target.value)} disabled={!formState.itemId || isSubmitting} placeholder="0.00" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rb9c90d16cb19ce86-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  {previewMetrics.measurementUnit && <span data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r6fd34179cc97f3ea-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{previewMetrics.measurementUnit}</span>}
                </div>
              </div>
              
              <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r7f5d1f7ae37017cf-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r6654b8319f040409-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Date of Damage</Label>
                <Popover data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rf80cc67390e6b545-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <PopoverTrigger asChild data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r8750d020e58a000d-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <Button variant="outline" disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r9375fda59a962e9e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                      {formState.damageDate ? formState.damageDate : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rc226a9dbc5b03fbb-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <Calendar mode="single" selected={displayDateObj} onSelect={handleDateSelect} initialFocus data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-raeda3a777fb54ea5-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  </PopoverContent>
                </Popover>
              </div>
            </div>
          </fieldset>

          <Separator data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rda48edb90f921e39-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />

          <fieldset data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r87a9dae28fcc35ad-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <legend data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r61cd667f9c822c85-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Context & Accountability</legend>
            
            <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r3693c7f88cf45e87-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-ra903a0108d2d0324-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r381552d56b7a3b79-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Primary Reason</Label>
                <Select value={formState.reason} onValueChange={val => handleFormFieldChange('reason', val)} disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r92bd3115ff690dfc-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rd8cb0973488eed9e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <SelectValue placeholder="Select reason" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r29f9298040a16586-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rf22304db5dcfcb57-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    {REASON_OPTIONS.map((opt, index) => <SelectItem key={opt} value={opt} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r4b51ff55ed4aa16d-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`REASON_OPTIONS-${index}-$item`} data-api-map-var-name='opt'>{opt}</SelectItem>)}
                  </SelectContent>
                </Select>
              </div>

              <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rdf8a7a7b29f883ba-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r9118337453afe38e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Responsible Employee (Optional)</Label>
                <Select value={formState.responsibleEmployeeId} onValueChange={val => handleFormFieldChange('responsibleEmployeeId', val)} disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5ccd8aef9d460f86-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <SelectTrigger data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-ra206d144a1788706-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <SelectValue placeholder="Select employee" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rc57680fc7ad91103-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
                  </SelectTrigger>
                  <SelectContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r98d49b357cb13940-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <SelectItem value="NONE" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-ra04a88f85e1fab19-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>-- None --</SelectItem>
                    {employees.map((emp, index) => <SelectItem key={emp.employee_id} value={emp.employee_id} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r306149680e0fd05c-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`employees-${index}-employee_code`} data-api-map-var-name='emp'>
                        {emp.employee_code} - {emp.full_name}
                      </SelectItem>)}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <div data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5f37d65b36f0d59f-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <Label data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r52b8377ea8a8b557-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Additional Notes</Label>
              <Textarea value={formState.notes} onChange={e => handleFormFieldChange('notes', e.target.value)} placeholder="Provide any additional context or incident description..." disabled={isSubmitting} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rdf9d3264de639ee1-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic' />
            </div>
          </fieldset>
        </section>

        {/* Column B: Live Impact Analysis & Audit Context */}
        <aside data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-re9f4add5bf173046-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
          <Card data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-ra1ba171cd6ec9dbe-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r672084610e154695-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rc52a35b63c95df1b-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Financial Impact Preview</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r29621b04fbda738d-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <dl data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r1a6daabd7090785e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <dt data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r68204cfbf6bf1967-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Current Unit Value</dt>
                <dd data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r40e63460b515059b-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{previewMetrics.unitPrice.toFixed(2)}</dd>
                
                <dt data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r9c19b824a9a421c0-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Total Financial Loss</dt>
                <dd data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r4c2b30c1f1569af3-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <Badge variant={previewMetrics.costImpact > 0 ? "destructive" : "secondary"} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rfeed6098543caca4-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    {previewMetrics.costImpact.toFixed(2)}
                  </Badge>
                </dd>
              </dl>
            </CardContent>
          </Card>

          <Card data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rc3de9d119f772425-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r08f91d7010ddcc2a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rcdb5041a08a2bf64-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Stock Level Projection</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r2566fb374c82348d-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <dl data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r6b3f0ae301d28b5f-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <dt data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r6efd169cad2318d0-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Current Stock</dt>
                <dd data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r61ac71a22e20b43a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{previewMetrics.currentStock}</dd>
                
                <dt data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r4b0671eb37f7bc1e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Projected Post-Damage Stock</dt>
                <dd data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r8db021add6184e2a-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>{previewMetrics.projectedStock.toFixed(3)}</dd>
              </dl>

              {previewMetrics.showLowStockWarning && <Alert variant="destructive" data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r8fe2abd9c464e63b-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <AlertTitle data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rc028724bed284564-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Low Stock Warning</AlertTitle>
                  <AlertDescription data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-reb8d8d127cd6014e-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    Posting this damage record will drop the inventory level below its minimum threshold.
                  </AlertDescription>
                </Alert>}
            </CardContent>
          </Card>

          <Card data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-reeac352d72dd5181-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
            <CardHeader data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rece40166385b06a7-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <CardTitle data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rccc9801ad8ab8d33-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>Audit & System Actions</CardTitle>
            </CardHeader>
            <CardContent data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r1e8b9f3f4c811d3d-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
              <Alert data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rfe281d719df98bfa-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <AlertTitle data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r1cb2c7f8d78e98a2-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>System Notice</AlertTitle>
                <AlertDescription data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rd290dc4b905d5bce-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  This action is irreversible. Submitting this form will instantly deduct stock, generate an audited <strong data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r5d69c0ba8cf5fbb4-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>DAMAGE</strong> movement, and record the financial loss.
                </AlertDescription>
              </Alert>

              <nav data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r1870f037a193d1a3-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                <ul data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rfb46bc97d845fe30-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                  <li data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-read5b5fd6eb05530-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <Button variant="link" onClick={() => DamagedInventoryList.navigateTo(router)} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rb3e3db70a92762c7-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                      View Recent Damaged Inventory List
                    </Button>
                  </li>
                  <li data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-r8aae76a8bff4b303-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                    <Button variant="link" onClick={() => InventoryMovementLog.navigateTo(router)} data-api-unique-id='damagedinventorycreateview-skeleton-with-logic-rf79017f0a3035962-s134943682' data-api-unique-page-name='src/backend/components/DamagedInventoryCreateView_skeleton_with_logic'>
                      View Global Inventory Movement Logs
                    </Button>
                  </li>
                </ul>
              </nav>
            </CardContent>
          </Card>
        </aside>
      </article>
    </main>;
}