'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { toast } from 'sonner';
import { MyAccountSecurity, EmployeePersonalDashboard } from '@/frontend/route-params';
import type { MyProfileData, SessionItem, UserStatus, LanguagePreference } from '@/frontend/actions/MyAccountSecurity';
import { getMyAccountProfile, updateLanguage, updatePassword, getActiveSessions, revokeSession, revokeAllOtherSessions, toggle2FA, generate2FARecoveryCodes } from '@/frontend/actions/MyAccountSecurity';
import { useUserSession } from '@/tools/FrontendSession';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogFooter } from '@/components/ui/dialog';

// ===== 枚举映射 =====
const STATUS_LABELS: Record<UserStatus, string> = {
  ACTIVE: 'Active',
  INACTIVE: 'Inactive',
  PENDING_APPROVAL: 'Pending Approval',
  LOCKED: 'Locked'
};
const LANG_LABELS: Record<LanguagePreference, string> = {
  ar: 'Arabic',
  en: 'English'
};

// ===== Form Types =====
interface PasswordFormFields {
  current_password: string;
  new_password: string;
  confirm_password: string;
}
export default function MyAccountSecurityPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = useMemo(() => MyAccountSecurity.getParams(searchParams), [searchParams]);
  const {
    set: setSessionState
  } = useUserSession();

  // ===== State =====
  const [profile, setProfile] = useState<MyProfileData | null>(null);
  const [loadingProfile, setLoadingProfile] = useState(true);
  const [sessions, setSessions] = useState<SessionItem[]>([]);
  const [loadingSessions, setLoadingSessions] = useState(true);
  const [passwordForm, setPasswordForm] = useState<PasswordFormFields>({
    current_password: '',
    new_password: '',
    confirm_password: ''
  });
  const [isPasswordSubmitting, setIsPasswordSubmitting] = useState(false);
  const [codesDialogOpen, setCodesDialogOpen] = useState(false);
  const [generatedCodes, setGeneratedCodes] = useState<string[]>([]);

  // ===== Data Loaders =====
  const loadProfile = useCallback(async () => {
    try {
      setLoadingProfile(true);
      const data = await getMyAccountProfile();
      setProfile(data.profile);
    } catch (error) {
      // Framework handles toast and throwing
    } finally {
      setLoadingProfile(false);
    }
  }, []);
  const loadSessions = useCallback(async () => {
    try {
      setLoadingSessions(true);
      const data = await getActiveSessions();
      setSessions(data.sessions);
    } catch (error) {
      // Framework handles toast and throwing
    } finally {
      setLoadingSessions(false);
    }
  }, []);

  // ===== Effects =====
  useEffect(() => {
    loadProfile();
    loadSessions();
  }, [loadProfile, loadSessions]);

  // ===== Handlers =====
  const handlePasswordFormChange = useCallback(<K extends keyof PasswordFormFields,>(field: K, value: PasswordFormFields[K]) => {
    setPasswordForm(prev => ({
      ...prev,
      [field]: value
    }));
  }, []);
  const handleLanguageChange = async (val: LanguagePreference) => {
    try {
      await updateLanguage({
        preferred_language: val
      });
      setSessionState({
        language: val
      });
      toast.success('System language preference updated successfully.');
      loadProfile();
    } catch (error) {}
  };
  const handlePasswordSubmit = async () => {
    if (passwordForm.new_password !== passwordForm.confirm_password) {
      toast.error('New passwords do not match.');
      return;
    }
    if (!passwordForm.current_password || !passwordForm.new_password) {
      return;
    }
    try {
      setIsPasswordSubmitting(true);
      await updatePassword({
        current_password: passwordForm.current_password,
        new_password: passwordForm.new_password
      });
      toast.success('Cryptographic keys updated and other sessions revoked.');
      setPasswordForm({
        current_password: '',
        new_password: '',
        confirm_password: ''
      });
      loadSessions(); // Refresh active sessions as others are terminated
    } catch (error) {} finally {
      setIsPasswordSubmitting(false);
    }
  };
  const handleToggle2FA = async () => {
    if (!profile) return;
    try {
      await toggle2FA({
        enable: !profile.two_factor_enabled
      });
      toast.success(profile.two_factor_enabled ? 'Two-Factor Authentication Disabled.' : 'Two-Factor Authentication Enabled.');
      loadProfile();
    } catch (error) {}
  };
  const handleGenerateCodes = async () => {
    try {
      const data = await generate2FARecoveryCodes();
      setGeneratedCodes(data.new_codes);
      setCodesDialogOpen(true);
      loadProfile();
    } catch (error) {}
  };
  const handleRevokeSession = async (sessionId: string) => {
    try {
      await revokeSession({
        session_id: sessionId
      });
      toast.success('Session revoked successfully.');
      loadSessions();
    } catch (error) {}
  };
  const handleRevokeAllOtherSessions = async () => {
    try {
      await revokeAllOtherSessions();
      toast.success('All unauthorized sessions terminated.');
      loadSessions();
    } catch (error) {}
  };

  // ===== Render =====
  return <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r24d8feecc6d57413-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
      <header data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r2bef86045c12706e-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
        <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1839df39ddbc4678-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <h1 data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd1bfd46e1ddd5fad-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>OPERATOR IDENTITY & SECURITY PROTOCOLS</h1>
          <p data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rf9faa85fc9a38a7d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Manage access credentials, authentication layers, and active network telemetry.</p>
        </div>
        <Button onClick={() => EmployeePersonalDashboard.navigateToDefault(router)} variant="outline" data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd23decc4278bc92d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          Return to Dashboard
        </Button>
      </header>

      <main data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ref2f0a17e90a96ad-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
        {/* Card A: Operator Identity & Localization */}
        <Card data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd94e8bacfbb59670-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r83b5131f6a41e81b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra236dab28b2fb2ac-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Operator Identity & Localization</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r601c9cd0144ee6be-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            {loadingProfile ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r5af9de7f7140445d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Loading operator profile...</div> : !profile ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r8ce9f9465996c131-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Profile data unavailable.</div> : <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd30d24919ab81bea-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r4ec7c36a36914a09-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <Badge variant={profile.status === 'ACTIVE' ? 'default' : 'destructive'} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r4ca95ab084cc1ac6-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                    {STATUS_LABELS[profile.status]}
                  </Badge>
                </div>
                <dl data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r06a82345397e1086-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <dt data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r8174986dbd98fd2a-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Full Name</dt>
                  <dd data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ref13f0f61d9e4aa2-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.full_name}</dd>
                  
                  <dt data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r7adbd0e5dede68ac-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Account ID</dt>
                  <dd data-api-unique-id='myaccountsecurityview-skeleton-with-logic-re155f56119a4983b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.account_username}</dd>
                  
                  <dt data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r7a8f4853411f9e12-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Employee Code</dt>
                  <dd data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1161c3638dce2298-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.employee_code || 'Unlinked'}</dd>
                  
                  <dt data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra65ec858bfe0ecd3-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Position</dt>
                  <dd data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r9f03d872cd5df747-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.employee_position || 'Unlinked'}</dd>
                  
                  <dt data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ref568ad09ab5f4bf-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Registered Email</dt>
                  <dd data-api-unique-id='myaccountsecurityview-skeleton-with-logic-raca13904159b717c-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.email}</dd>
                </dl>
                
                <hr data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r0a56bca00b3ea4cd-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
                
                <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rf09ded08e0d5079c-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <Label data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r46b6c8a93afc9155-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>System Language Interface</Label>
                  <Select value={profile.preferred_language} onValueChange={val => handleLanguageChange(val as LanguagePreference)} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rf8c7353c27f9f6cf-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                    <SelectTrigger data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rece3a9b586039852-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                      <SelectValue placeholder="Select Language" data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r2d5c9bba0f83af3d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
                    </SelectTrigger>
                    <SelectContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r3215c9ddc40edd07-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                      <SelectItem value="en" data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r2b443d0c362e8fcb-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{LANG_LABELS['en']}</SelectItem>
                      <SelectItem value="ar" data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r030a9bdf93e017cd-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{LANG_LABELS['ar']}</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>}
          </CardContent>
        </Card>

        {/* Card B: Cryptographic Credentials */}
        <Card data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r086b67df7a241f87-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r81f0440046a34dcc-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r8733c6a54d22103d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Password Modification</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r81930c1268dd4a6a-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <form onSubmit={e => {
            e.preventDefault();
            handlePasswordSubmit();
          }} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-re937cd0c334a8013-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
              <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r108828c6f52c4382-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <Label data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1824cfdd89898a15-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Current Password</Label>
                <Input type="password" value={passwordForm.current_password} onChange={e => handlePasswordFormChange('current_password', e.target.value)} disabled={isPasswordSubmitting} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r2b978b812502f2e6-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r68dd8a1f74995f3d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <Label data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd8a1dec2a81de614-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>New Password</Label>
                <Input type="password" value={passwordForm.new_password} onChange={e => handlePasswordFormChange('new_password', e.target.value)} disabled={isPasswordSubmitting} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-re35d7c0ef2e89f46-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
              </div>
              <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r55982f0be64900d4-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <Label data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rc807228f19cba5c2-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Confirm New Password</Label>
                <Input type="password" value={passwordForm.confirm_password} onChange={e => handlePasswordFormChange('confirm_password', e.target.value)} disabled={isPasswordSubmitting} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r3656ff0612aed8b7-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
              </div>
              <Button type="submit" disabled={isPasswordSubmitting || !passwordForm.current_password || !passwordForm.new_password || !passwordForm.confirm_password} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra7393a86efbacd43-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                Update Key & Revoke Other Sessions
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Card C: Multi-Factor Authentication */}
        <Card data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r8abdc491426ddc16-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-recc07daee70d91c6-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r86e13e47029bc35b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Two-Factor Authentication</CardTitle>
          </CardHeader>
          <CardContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rcf84a9c3d9ce718b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            {loadingProfile ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rf802543704192d7f-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Loading security status...</div> : !profile ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rc611c6a401e77092-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Security data unavailable.</div> : <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r81603008f43e1e41-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rdc1ba8207f85454f-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <Badge variant={profile.two_factor_enabled ? 'default' : 'secondary'} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1b916821afde430d-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                    {profile.two_factor_enabled ? '2FA Active' : '2FA Inactive'}
                  </Badge>
                  <p data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r21db5f7e0c0dc8cb-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Requires an authenticator app (e.g., Google Authenticator) to verify sign-in attempts.</p>
                </div>
                
                <Button onClick={handleToggle2FA} variant={profile.two_factor_enabled ? 'destructive' : 'default'} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd62fe39527c3657a-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  {profile.two_factor_enabled ? 'Disable 2FA' : 'Configure 2FA'}
                </Button>
                
                <hr data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd1568e8290bcd461-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' />
                
                <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r6a7d78f41642638e-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <Label data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rb1db43897f049724-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Recovery Codes Status</Label>
                  <p data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rb651e53888a01bbb-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>{profile.recovery_codes_count} Codes Remaining</p>
                  <Button variant="secondary" onClick={handleGenerateCodes} disabled={!profile.two_factor_enabled} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rf921f88344f56784-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                    Generate New Codes
                  </Button>
                </div>
              </div>}
          </CardContent>
        </Card>

        {/* Card D: Network Telemetry & Active Sessions */}
        <Card data-api-unique-id='myaccountsecurityview-skeleton-with-logic-re564ab39ce7be784-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r3e556abc23b6b91b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd3df2370f222ebe3-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Active System Sessions</CardTitle>
            <Button variant="destructive" onClick={handleRevokeAllOtherSessions} disabled={loadingSessions || sessions.length <= 1} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r81846811e3c3e026-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
              Terminate All Unauthorized Sessions
            </Button>
          </CardHeader>
          <CardContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r6138020e1edd8872-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            {loadingSessions ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra34d11cce3fcb59e-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Scanning network telemetry...</div> : sessions.length === 0 ? <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-reee73469df73fab7-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>No telemetry data available.</div> : <Table data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r7e861cae3b1a4a6a-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                <TableHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1f7388a04bc7c2f7-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  <TableRow data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rcf93e52e60990911-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                    <TableHead data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r81b7e6f228470464-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Device Identity</TableHead>
                    <TableHead data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r0c46ce0cb2096b5e-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>IP Address</TableHead>
                    <TableHead data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r1ca238733d2c2a3c-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Last Uplink</TableHead>
                    <TableHead data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rafc313a0d2d86c03-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Status</TableHead>
                    <TableHead data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r7d421ca80108073b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rd249ad7883e6b7b1-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
                  {sessions.map((session, index) => <TableRow key={session.session_id} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rc7b20b7400e654cd-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                      <TableCell data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rda6b8d53d0b34c88-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>{session.device_info || 'Unidentified Client'}</TableCell>
                      <TableCell data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r0fea081020c860cc-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>{session.ip_address || 'Unknown Origin'}</TableCell>
                      <TableCell data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rb1ee62464e637d6c-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`sessions-${index}-last_activity_at`} data-api-map-var-name='session'>{session.last_activity_at}</TableCell>
                      <TableCell data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra0eef39b12d9f528-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                        <Badge variant={session.is_current ? 'default' : 'outline'} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rcc25d3ba2305cf96-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                          {session.is_current ? 'Current Session' : 'Active'}
                        </Badge>
                      </TableCell>
                      <TableCell data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rbde0c17dd3a76425-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                        <Button variant="outline" size="sm" disabled={session.is_current} onClick={() => handleRevokeSession(session.session_id)} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ref7665f853509a15-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                          Revoke
                        </Button>
                      </TableCell>
                    </TableRow>)}
                </TableBody>
              </Table>}
          </CardContent>
        </Card>
      </main>

      {/* Recovery Codes Dialog */}
      <Dialog open={codesDialogOpen} onOpenChange={setCodesDialogOpen} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-raf250acc78c723e8-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
        <DialogContent data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rfd10297987f426df-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
          <DialogHeader data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rfcda35d6a51a4875-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <DialogTitle data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rcc7a05e3f563ceec-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>Cryptographic Recovery Codes</DialogTitle>
            <DialogDescription data-api-unique-id='myaccountsecurityview-skeleton-with-logic-ra51f7148e3666ebd-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
              Store these codes in a secure location. They will not be displayed again. Each code can be used exactly once.
            </DialogDescription>
          </DialogHeader>
          <div data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r0385948dd1248e7e-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <ul data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r2ccab8c181b0bed3-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
              {generatedCodes.map((code, index) => <li key={index} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r72f9f5d29c300811-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1'>
                  <strong data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rc3f236e0a7e30851-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic' data-api-in-loop='1' data-api-bind-info={`generatedCodes-${index}-$item`} data-api-map-var-name='code'>{code}</strong>
                </li>)}
            </ul>
          </div>
          <DialogFooter data-api-unique-id='myaccountsecurityview-skeleton-with-logic-rb38e22bf09fcf639-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>
            <Button onClick={() => setCodesDialogOpen(false)} data-api-unique-id='myaccountsecurityview-skeleton-with-logic-r03adb119939f8e4b-s2541383003' data-api-unique-page-name='src/frontend/components/MyAccountSecurityView_skeleton_with_logic'>I have secured these codes</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>;
}