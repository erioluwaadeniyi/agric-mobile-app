import { useRouter } from 'expo-router';
import { useRef } from 'react';
import { TextInputInstance } from 'react-native';

import { AuthTextField } from '@/shared/components/AuthTextField';
import { PrimaryButton } from '@/shared/components/PrimaryButton';

import { AuthFooterLink } from '../components/AuthFooterLink';
import { AuthScreenLayout } from '../components/AuthScreenLayout';
import { useSignUpForm } from '../hooks/useSignUpForm';

/** Presentational only: renders state from the hook and forwards user events. */
export function SignUpScreen() {
  const router = useRouter();
  const { values, setValue, submit, isSubmitting } = useSignUpForm();

  const emailRef = useRef<TextInputInstance>(null);
  const passwordRef = useRef<TextInputInstance>(null);
  const confirmRef = useRef<TextInputInstance>(null);

  return (
    <AuthScreenLayout title="Sign Up" greeting="Hey, Welcome!">
      <AuthTextField
        icon="person-outline"
        placeholder="Username"
        value={values.username}
        onChangeText={setValue('username')}
        autoComplete="username-new"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => emailRef.current?.focus()}
      />

      <AuthTextField
        ref={emailRef}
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
        placeholder="Enter 8 digit Password"
        value={values.password}
        onChangeText={setValue('password')}
        secure
        autoComplete="new-password"
        returnKeyType="next"
        submitBehavior="submit"
        onSubmitEditing={() => confirmRef.current?.focus()}
      />

      <AuthTextField
        ref={confirmRef}
        icon="lock-closed-outline"
        placeholder="Confirm Password"
        value={values.confirmPassword}
        onChangeText={setValue('confirmPassword')}
        secure
        autoComplete="new-password"
        returnKeyType="done"
        onSubmitEditing={submit}
      />

      <PrimaryButton label="Sign Up" onPress={submit} loading={isSubmitting} />

      <AuthFooterLink
        prompt="Already have an account?"
        linkLabel="Log in"
        onPress={() => router.replace('/login')}
      />
    </AuthScreenLayout>
  );
}
