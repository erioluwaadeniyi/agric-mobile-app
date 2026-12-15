import { useRouter } from 'expo-router';

import { AuthTextField } from '@/shared/components/AuthTextField';
import { PrimaryButton } from '@/shared/components/PrimaryButton';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useOtpForm } from '../hooks/useOtp';

/** Presentational only: renders state from the hook and forwards user events. */
export default function OTPScreen() {
  const router = useRouter();
  const { values, setValue, submit, isSubmitting } = useOtpForm();

  return (
    <AuthScreenLayout title="Verify OTP" greeting="Enter the code sent to your email">
      <AuthTextField
        icon="keypad-outline"
        placeholder="Enter OTP"
        value={values.otp}
        onChangeText={setValue('otp')}
        keyboardType="number-pad"
        autoComplete="one-time-code"
        textContentType="oneTimeCode"
        maxLength={6}
        returnKeyType="done"
        onSubmitEditing={submit}
      />

      <PrimaryButton label="Verify OTP" onPress={submit} loading={isSubmitting} />

      <AuthFooterLink
        prompt="Didn't receive the code?"
        linkLabel="Resend Code"
        onPress={() => router.replace('/verify-otp')}
      />
    </AuthScreenLayout>
  );
}