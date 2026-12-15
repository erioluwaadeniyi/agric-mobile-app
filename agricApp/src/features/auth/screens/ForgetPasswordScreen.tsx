import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { TextInputInstance } from 'react-native';

import { AuthTextField } from '@/shared/components/AuthTextField';
import { PrimaryButton } from '@/shared/components/PrimaryButton';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useForgetPasswordForm } from '../hooks/useForgetPassword';

/** Presentational only: renders state from the hook and forwards user events. */
export default function ForgetPasswordScreen() {
  const router = useRouter();
  const { values, setValue, submit, isSubmitting } = useForgetPasswordForm();

  const passwordRef = useRef<TextInputInstance>(null);

  return (
    <AuthScreenLayout title="Forget Password" greeting="Enter your email to reset your Password!">
      <AuthTextField
        icon="mail-outline"
        placeholder="Email"
        value={values.email}
        onChangeText={setValue('email')}
        keyboardType="email-address"
        autoComplete="email"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => passwordRef.current?.focus()}
      />
      <AuthFooterLink
        prompt="Send OTP to email?"
        linkLabel="Send OTP"
        onPress={() => router.replace('/verify-otp')}
      />

      <PrimaryButton label="Reset Password" onPress={submit} loading={isSubmitting} />

      <AuthFooterLink
        prompt="You have an account?"
        linkLabel="Login"
        onPress={() => router.replace('/login')}
      />
    </AuthScreenLayout>
  );
}