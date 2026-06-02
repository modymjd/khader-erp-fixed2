'use client';

import { useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { FrontendPasswordResetRequest, FrontendLogin } from '@/frontend/route-params';
import type { SubmitPasswordResetRequestInput } from '@/frontend/actions/FrontendPasswordResetRequest';
import { submitPasswordResetRequest } from '@/frontend/actions/FrontendPasswordResetRequest';
import { toast } from "sonner";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Alert, AlertTitle, AlertDescription } from "@/components/ui/alert";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
export default function FrontendPasswordResetRequestPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const params = FrontendPasswordResetRequest.getParams(searchParams);
  const [formFields, setFormFields] = useState<SubmitPasswordResetRequestInput>({
    accountuser_account: params.account || '',
    accountuser_email: params.email || '',
    employee_employeeCode: params.employeeCode || ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const handleFormFieldChange = <K extends keyof SubmitPasswordResetRequestInput,>(field: K, value: SubmitPasswordResetRequestInput[K]) => {
    setFormFields(prev => ({
      ...prev,
      [field]: value
    }));
  };
  const handleSubmit = async () => {
    if (!formFields.accountuser_account || !formFields.accountuser_email || !formFields.employee_employeeCode) {
      toast.error("Please provide all required identity verification fields.");
      return;
    }
    try {
      setIsSubmitting(true);
      await submitPasswordResetRequest(formFields);
      setIsSuccess(true);
      toast.success("Reset sequence initialized.");
    } catch (error) {
      // Errors are handled by the RPC layer globally (toast/throw)
      // We just catch it here to prevent the success state from rendering
    } finally {
      setIsSubmitting(false);
    }
  };
  const handleReturnToLogin = () => {
    FrontendLogin.navigateToDefault(router);
  };
  if (isSuccess) {
    return <main data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-re7a42b6e4025e48f-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
        <Card data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r41dfd73b304a0006-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
          <CardHeader data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rcc4a9682287aaf56-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            <CardTitle data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r2a8839415d004e76-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>REQUEST PENDING</CardTitle>
            <CardDescription data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r67d4f767d2a50ea0-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Security request has been generated successfully.</CardDescription>
          </CardHeader>
          <CardContent data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r1b13dc9b0ff852f1-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            <p data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rbcb2bb1784d1f1d6-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Your password reset request is now pending Master Control (Admin) review. Upon approval, a forced password rotation will be mandatory at your next terminal login.</p>
          </CardContent>
          <CardFooter data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r9c9f42e501cda710-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            <Button onClick={handleReturnToLogin} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rd41c89b237d5c64a-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
              RETURN TO LOGIN
            </Button>
          </CardFooter>
        </Card>
      </main>;
  }
  return <main data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r634b48d8261e3525-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
      <Card data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rcb09cc893f1718f6-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
        <CardHeader data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rf31e32dc462d7d9f-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
          <CardTitle data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-re584155e8ff7bd6e-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>SYSTEM OVERRIDE: PASSWORD RESET</CardTitle>
          <CardDescription data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r1e092605d3071a44-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            Identity verification required for security clearance. All requests are logged and subject to Administrator authorization.
          </CardDescription>
        </CardHeader>

        <CardContent data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r80d44ddb8462b825-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
          <Alert data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r54965c76a90b2027-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            <AlertTitle data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r1c6656ec45272d65-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Telemetry Notice</AlertTitle>
            <AlertDescription data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r76561a5f7744c629-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
              <ol data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rd037cd3245cfe35c-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
                <li data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rd41aa75fed5737d6-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>1. Submitting this form generates a PENDING security request.</li>
                <li data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r107ee889129e3492-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>2. Master Control (Admin) review is required for approval.</li>
                <li data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-raa2bf4f5dbae3f05-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>3. Upon approval, a forced password rotation is mandatory at your next terminal login.</li>
              </ol>
            </AlertDescription>
          </Alert>

          <fieldset disabled={isSubmitting} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rd339aedfbe23cab8-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            <div data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-re7a626b9dc763eac-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r3c0ad534faa4b838-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Account Username</Label>
              <Input type="text" value={formFields.accountuser_account} onChange={e => handleFormFieldChange('accountuser_account', e.target.value)} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r1d2d134fcf97000b-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic' />
            </div>
            
            <div data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rf6bb27411aab4bd8-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r97507bea5329270c-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Registered Email Address</Label>
              <Input type="email" value={formFields.accountuser_email} onChange={e => handleFormFieldChange('accountuser_email', e.target.value)} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rb3d993cc8fbad4ff-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic' />
            </div>

            <div data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r0eef46d5cecaf921-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
              <Label data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r6d29b4c345092d0a-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>Employee Identification Code</Label>
              <Input type="text" value={formFields.employee_employeeCode} onChange={e => handleFormFieldChange('employee_employeeCode', e.target.value)} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-r16b672efe772f2c6-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic' />
            </div>
          </fieldset>
        </CardContent>

        <CardFooter data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rd80b7adedd4f3f63-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
          <Button onClick={handleSubmit} disabled={isSubmitting} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rc04b00dd235cc540-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            INITIATE RESET
          </Button>
          <Button variant="ghost" onClick={handleReturnToLogin} disabled={isSubmitting} data-api-unique-id='frontendpasswordresetrequestview-skeleton-with-logic-rdf00ffee21dc92bc-s2876627271' data-api-unique-page-name='src/frontend/components/FrontendPasswordResetRequestView_skeleton_with_logic'>
            ABORT
          </Button>
        </CardFooter>
      </Card>
    </main>;
}