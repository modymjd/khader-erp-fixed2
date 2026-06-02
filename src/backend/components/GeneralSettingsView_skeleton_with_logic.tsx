'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { SecuritySettings } from '@/backend/route-params';
import { getGeneralSettings, saveGeneralSettings } from '@/backend/actions/GeneralSettings';
import type { SystemLanguage, SaveGeneralSettingsInput } from '@/backend/actions/GeneralSettings';
import { toast } from 'sonner';
import { upload_image_file } from '@/tools/tools';

// ===== 枚举映射 =====
const LANGUAGE_LABELS: Record<SystemLanguage, string> = {
  en: 'English',
  ar: 'Arabic'
};
const CURRENCY_OPTIONS = ['USD', 'SAR', 'AED', 'EUR', 'CNY'];
const NUMBER_FORMAT_OPTIONS = ['1,000.00', '1.000,00', '1 000.00'];
const DATE_TIME_FORMAT_OPTIONS = ['YYYY-MM-DD HH:mm', 'DD/MM/YYYY HH:mm', 'MM/DD/YYYY hh:mm A'];
export default function GeneralSettingsPage() {
  const router = useRouter();

  // ===== State =====
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [initialData, setInitialData] = useState<SaveGeneralSettingsInput | null>(null);
  const [formData, setFormData] = useState<SaveGeneralSettingsInput | null>(null);

  // ===== Effects =====
  useEffect(() => {
    const fetchSettings = async () => {
      try {
        setLoading(true);
        const data = await getGeneralSettings();

        // Map output to input structure
        const mappedData: SaveGeneralSettingsInput = {
          factory_logo: data.settings.factory_logo,
          factory_name: data.settings.factory_name,
          factory_phone: data.settings.factory_phone,
          factory_email: data.settings.factory_email,
          factory_address: data.settings.factory_address,
          default_language: data.settings.default_language,
          base_currency: data.settings.base_currency,
          number_format: data.settings.number_format,
          date_time_format: data.settings.date_time_format,
          shift_name: data.settings.shift_name,
          shift_code: data.settings.shift_code,
          shift_start_time: data.settings.shift_start_time,
          shift_end_time: data.settings.shift_end_time,
          shift_late_grace_period: data.settings.shift_late_grace_period,
          shift_early_leave_allowance: data.settings.shift_early_leave_allowance,
          default_low_stock_raw_material: data.settings.default_low_stock_raw_material,
          default_low_stock_final_product: data.settings.default_low_stock_final_product
        };
        setInitialData(mappedData);
        setFormData(mappedData);
      } catch (error: any) {
        toast.error(error.message || 'Failed to load settings');
      } finally {
        setLoading(false);
      }
    };
    fetchSettings();
  }, []);

  // ===== Derived State =====
  const calculatedWorkingHours = useMemo(() => {
    if (!formData?.shift_start_time || !formData?.shift_end_time) return 0;
    const [startH, startM] = formData.shift_start_time.split(':').map(Number);
    const [endH, endM] = formData.shift_end_time.split(':').map(Number);
    let diffH = endH - startH;
    let diffM = endM - startM;
    if (diffM < 0) {
      diffH -= 1;
      diffM += 60;
    }
    let hours = diffH + diffM / 60;
    if (hours < 0) hours += 24;
    return Number(hours.toFixed(2));
  }, [formData?.shift_start_time, formData?.shift_end_time]);

  // ===== Handlers =====
  const handleFormChange = useCallback(<K extends keyof SaveGeneralSettingsInput,>(field: K, value: SaveGeneralSettingsInput[K]) => {
    setFormData(prev => prev ? {
      ...prev,
      [field]: value
    } : prev);
  }, []);
  const handleLogoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      const url = await upload_image_file(file);
      handleFormChange('factory_logo', url);
      toast.success('Logo uploaded successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to upload logo');
    }
  };
  const handleRemoveLogo = () => {
    handleFormChange('factory_logo', '');
  };
  const handleDiscard = () => {
    setFormData(initialData);
    toast.success('Changes discarded');
  };
  const handleSave = async () => {
    if (!formData) return;
    try {
      setSaving(true);
      await saveGeneralSettings(formData);
      setInitialData(formData);
      toast.success('Configuration saved successfully');
    } catch (error: any) {
      toast.error(error.message || 'Failed to save configuration');
    } finally {
      setSaving(false);
    }
  };
  const navigateToSecuritySettings = () => {
    SecuritySettings.navigateTo(router);
  };

  // ===== Render =====
  if (loading) {
    return <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r83349c61899d3880-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Loading configuration...</div>;
  }
  if (!formData) {
    return <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r27e3c46cee41a22f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>No configuration data found.</div>;
  }
  return <article data-api-unique-id='generalsettingsview-skeleton-with-logic-ra23cdca104085b85-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
      <header data-api-unique-id='generalsettingsview-skeleton-with-logic-r40404393d5c6bf0c-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
        <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r21bd0a1ab3ffaf16-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
          <h2 data-api-unique-id='generalsettingsview-skeleton-with-logic-r176aac0c1e5c2f4d-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>General Settings</h2>
          <p data-api-unique-id='generalsettingsview-skeleton-with-logic-r1746afcd35654343-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Manage factory profile, localization, operational schedules, and system thresholds.</p>
        </div>
        <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r98248098d20eeac4-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
          <button onClick={navigateToSecuritySettings} data-api-unique-id='generalsettingsview-skeleton-with-logic-re690f5616beb1eca-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Go to Security Settings</button>
          <button disabled={saving} onClick={handleDiscard} data-api-unique-id='generalsettingsview-skeleton-with-logic-r251b58bb81832f11-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Discard Changes</button>
          <button disabled={saving} onClick={handleSave} data-api-unique-id='generalsettingsview-skeleton-with-logic-r84532548ea336940-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
            {saving ? 'Saving...' : 'Save Configuration'}
          </button>
        </div>
      </header>

      <main data-api-unique-id='generalsettingsview-skeleton-with-logic-r9c7e1e5c558aa29e-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
        {/* Column 1: Identity & Localization */}
        <section data-api-unique-id='generalsettingsview-skeleton-with-logic-re5b0367be0d6cd90-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
          {/* Card A: Factory Profile */}
          <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r4720234de46eb3ee-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
            <h3 data-api-unique-id='generalsettingsview-skeleton-with-logic-r6cac2edf71714877-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Company Information</h3>
            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r66fc56e31bd9185d-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r5c8cef4c10b7f367-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Logo</label>
              {formData.factory_logo ? <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rb8908b39f64bd72a-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                  <img src={formData.factory_logo} alt="Factory Logo" data-api-unique-id='generalsettingsview-skeleton-with-logic-r63085b30aff50727-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
                  <button onClick={handleRemoveLogo} data-api-unique-id='generalsettingsview-skeleton-with-logic-r2d044aff2dd6af86-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Remove</button>
                </div> : <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r1b56caf247e65369-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                  <input type="file" accept="image/*" onChange={handleLogoUpload} data-api-unique-id='generalsettingsview-skeleton-with-logic-r29d727cb3b38d7cf-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
                </div>}
            </div>
            
            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r6177f77324716666-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r875552e45bc52215-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Factory Name</label>
              <input type="text" value={formData.factory_name} onChange={e => handleFormChange('factory_name', e.target.value)} placeholder="Enter factory name" data-api-unique-id='generalsettingsview-skeleton-with-logic-rb90a96232ef71006-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rf1bdcb7469ea9754-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r4609a733f233ec44-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Official Phone Number</label>
              <input type="tel" value={formData.factory_phone} onChange={e => handleFormChange('factory_phone', e.target.value)} placeholder="e.g. +1234567890" data-api-unique-id='generalsettingsview-skeleton-with-logic-r8b2565ef4dc180e0-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-racd9fc6ff3bff77b-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r264d3942f768a968-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Contact Email Address</label>
              <input type="email" value={formData.factory_email} onChange={e => handleFormChange('factory_email', e.target.value)} placeholder="contact@factory.com" data-api-unique-id='generalsettingsview-skeleton-with-logic-r0ba183a4ce0bc455-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r0a2dd4a1b56c0bab-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r548e01f6ea1c3c0f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Physical Address</label>
              <textarea value={formData.factory_address} onChange={e => handleFormChange('factory_address', e.target.value)} placeholder="Full factory physical address" data-api-unique-id='generalsettingsview-skeleton-with-logic-rf8e46a5885f6484f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>
          </div>

          {/* Card B: Localization & Regional Settings */}
          <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r2b5affe1fe27655a-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
            <h3 data-api-unique-id='generalsettingsview-skeleton-with-logic-rd9f895c36c7d7748-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Language & Formatting</h3>
            <p data-api-unique-id='generalsettingsview-skeleton-with-logic-rdb4bad03fa5a4cb8-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Settings define default behavior for admin portal, employee portal, and generated reports.</p>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r53dae606bf072546-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r854fe3b3e8ed6ab1-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Default System Language</label>
              <select value={formData.default_language} onChange={e => handleFormChange('default_language', e.target.value as SystemLanguage)} data-api-unique-id='generalsettingsview-skeleton-with-logic-rea407c680a77d573-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                <option value="en" data-api-unique-id='generalsettingsview-skeleton-with-logic-rf5306e6d703f7c4a-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>{LANGUAGE_LABELS.en}</option>
                <option value="ar" data-api-unique-id='generalsettingsview-skeleton-with-logic-reea0bb8bc8d8bcb6-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>{LANGUAGE_LABELS.ar}</option>
              </select>
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r7dc45d1ba0bef6ec-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r07a655ed27f9cd3c-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Base Currency</label>
              <select value={formData.base_currency} onChange={e => handleFormChange('base_currency', e.target.value)} data-api-unique-id='generalsettingsview-skeleton-with-logic-r9275651f0e45dc31-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                {CURRENCY_OPTIONS.map((currency, index) => <option key={currency} value={currency} data-api-unique-id='generalsettingsview-skeleton-with-logic-r2cb57c83bed9fb24-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`CURRENCY_OPTIONS-${index}-$item`} data-api-map-var-name='currency'>{currency}</option>)}
              </select>
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rb907e7c14be28b86-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r5399a2900864aaeb-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Number Format System</label>
              <select value={formData.number_format} onChange={e => handleFormChange('number_format', e.target.value)} data-api-unique-id='generalsettingsview-skeleton-with-logic-r5879d93a9647ba2b-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                {NUMBER_FORMAT_OPTIONS.map((format, index) => <option key={format} value={format} data-api-unique-id='generalsettingsview-skeleton-with-logic-r1d2ffdec3a507d38-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`NUMBER_FORMAT_OPTIONS-${index}-$item`} data-api-map-var-name='format'>{format}</option>)}
              </select>
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-ra97a5f0ef2546441-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r47767ffb238ca29e-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Date & Time Format</label>
              <select value={formData.date_time_format} onChange={e => handleFormChange('date_time_format', e.target.value)} data-api-unique-id='generalsettingsview-skeleton-with-logic-rd7229a57d833bc1f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                {DATE_TIME_FORMAT_OPTIONS.map((format, index) => <option key={format} value={format} data-api-unique-id='generalsettingsview-skeleton-with-logic-r8b5ce06515ecf707-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`DATE_TIME_FORMAT_OPTIONS-${index}-$item`} data-api-map-var-name='format'>{format}</option>)}
              </select>
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r5e8c5d57ddbf1601-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <h4 data-api-unique-id='generalsettingsview-skeleton-with-logic-re6910a92571d3fa4-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>RTL / LTR Interface Preview Box</h4>
              <p data-api-unique-id='generalsettingsview-skeleton-with-logic-rc34f88d9ba277254-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Current Direction: {formData.default_language === 'ar' ? 'RTL (Right-to-Left)' : 'LTR (Left-to-Right)'}</p>
              <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r75ba014c80d0a5b4-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                [Preview Interface reflecting {LANGUAGE_LABELS[formData.default_language]} settings]
              </div>
            </div>
          </div>
        </section>

        {/* Column 2: Operational Parameters */}
        <section data-api-unique-id='generalsettingsview-skeleton-with-logic-rc9a76f618f092704-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
          {/* Card C: Default Working Hours & Shift */}
          <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rf3ac8d9de55761ad-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
            <h3 data-api-unique-id='generalsettingsview-skeleton-with-logic-ra4981fbe0cba3968-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Standard Shift Configuration</h3>
            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rb771b15149e8e068-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <strong data-api-unique-id='generalsettingsview-skeleton-with-logic-r3f3ccf83b4f1cead-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Warning:</strong> Changes to shift hours will only affect future attendance tracking and payroll generation. Posted historical records remain unchanged.
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r84fe7e4d3ded8a9f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r6ca346efcae07e34-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Default Shift Name</label>
              <input type="text" value={formData.shift_name} onChange={e => handleFormChange('shift_name', e.target.value)} placeholder="e.g. Standard Day Shift" data-api-unique-id='generalsettingsview-skeleton-with-logic-r90296fb9224d0e83-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r5a83de218e17711f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r06983bff593e9ac2-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Shift Code</label>
              <input type="text" value={formData.shift_code} onChange={e => handleFormChange('shift_code', e.target.value)} placeholder="e.g. DS-01" data-api-unique-id='generalsettingsview-skeleton-with-logic-r7c11c9b098b9139c-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r2507248ab7f52339-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r1372cf8e8f243ecc-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Shift Start Time</label>
              <input type="time" value={formData.shift_start_time} onChange={e => handleFormChange('shift_start_time', e.target.value)} data-api-unique-id='generalsettingsview-skeleton-with-logic-r3b03e4819288877a-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-re392eac9b34967d1-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-red1a7f5b68ecb51e-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Shift End Time</label>
              <input type="time" value={formData.shift_end_time} onChange={e => handleFormChange('shift_end_time', e.target.value)} data-api-unique-id='generalsettingsview-skeleton-with-logic-r555c81cf9dba306d-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r51a8a51875da7a31-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r750374f94cc9c3f3-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Late Grace Period (Minutes)</label>
              <input type="number" min={0} value={formData.shift_late_grace_period} onChange={e => handleFormChange('shift_late_grace_period', Number(e.target.value))} data-api-unique-id='generalsettingsview-skeleton-with-logic-r9e36974e8344ef38-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rb54899df6eb072ee-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r33d0140694a83754-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Early Leave Allowance (Minutes)</label>
              <input type="number" min={0} value={formData.shift_early_leave_allowance} onChange={e => handleFormChange('shift_early_leave_allowance', Number(e.target.value))} data-api-unique-id='generalsettingsview-skeleton-with-logic-r0d1bf34a800d00bb-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r14f6a9e86c03539a-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r200774f9112dc126-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Total Standard Working Hours</label>
              <input type="number" readOnly value={calculatedWorkingHours} disabled data-api-unique-id='generalsettingsview-skeleton-with-logic-raded6b22ae0c6b8c-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
            </div>
          </div>

          {/* Card D: System Default Thresholds */}
          <div data-api-unique-id='generalsettingsview-skeleton-with-logic-rc06d6f18bd370437-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
            <h3 data-api-unique-id='generalsettingsview-skeleton-with-logic-rb16928a1f586267f-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Inventory Alerts</h3>
            <p data-api-unique-id='generalsettingsview-skeleton-with-logic-r0b4d84984240cbb1-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>These global defaults are applied when individual materials or products do not have specific thresholds defined.</p>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r1950f5e69b6125c7-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r60eefa1ad2a3695e-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Default Low-Stock Threshold (Raw Materials)</label>
              <div data-api-unique-id='generalsettingsview-skeleton-with-logic-raf07be092b060973-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                <input type="number" min={0} step={0.001} value={formData.default_low_stock_raw_material} onChange={e => handleFormChange('default_low_stock_raw_material', Number(e.target.value))} data-api-unique-id='generalsettingsview-skeleton-with-logic-r705097638ed1f444-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
                <span data-api-unique-id='generalsettingsview-skeleton-with-logic-rf006aac6e549dc9c-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Units</span>
              </div>
            </div>

            <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r58c9e25dfb2c4106-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
              <label data-api-unique-id='generalsettingsview-skeleton-with-logic-r700f04efde9868e0-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Default Low-Stock Threshold (Final Products)</label>
              <div data-api-unique-id='generalsettingsview-skeleton-with-logic-r4ad0db865afde2a9-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>
                <input type="number" min={0} step={0.001} value={formData.default_low_stock_final_product} onChange={e => handleFormChange('default_low_stock_final_product', Number(e.target.value))} data-api-unique-id='generalsettingsview-skeleton-with-logic-r3e84cca32d0f26c8-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic' />
                <span data-api-unique-id='generalsettingsview-skeleton-with-logic-r2e9463475c0d0840-s1956769667' data-api-unique-page-name='src/backend/components/GeneralSettingsView_skeleton_with_logic'>Units</span>
              </div>
            </div>
          </div>
        </section>
      </main>
    </article>;
}