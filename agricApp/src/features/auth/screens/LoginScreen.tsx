import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { TextInputInstance } from 'react-native';

import { AuthTextField } from '@/shared/components/AuthTextField';
import { PrimaryButton } from '@/shared/components/PrimaryButton';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useLoginForm } from '../hooks/useLoginForm';

/** Presentational only: renders state from the hook and forwards user events. */
export function LoginScreen() {
  const router = useRouter();
  const { values, setValue, submit, isSubmitting } = useLoginForm();

  const passwordRef = useRef<TextInputInstance>(null);

  return (
    <AuthScreenLayout title="Login" greeting="Welcome back!">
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

      <AuthTextField
        ref={passwordRef}
        icon="lock-closed-outline"
        placeholder="Password"
        value={values.password}
        onChangeText={setValue('password')}
        secure
        autoComplete="current-password"
        returnKeyType="done"
        onSubmitEditing={submit}
      />
      <AuthFooterLink
        prompt="Forget Password?"
        linkLabel="Reset Password"
        onPress={() => router.replace('/forget-password')}
      />

      <PrimaryButton label="Log In" onPress={submit} loading={isSubmitting} />

      <AuthFooterLink
        prompt="Don't have an account?"
        linkLabel="Sign up"
        onPress={() => router.replace('/sign-up')}
      />
    </AuthScreenLayout>
  );
}