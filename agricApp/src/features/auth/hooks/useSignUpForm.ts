import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { useFormValues } from '@/shared/hooks/useFormValues';

import { authService } from '../services/authService';
import { SignUpValues } from '../types';
import { getSignUpError } from '../validation/authValidation';

const INITIAL_VALUES: SignUpValues = {
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
};

export function useSignUpForm() {
  const router = useRouter();
  const { values, setValue } = useFormValues(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const error = getSignUpError(values);
    if (error) {
      Alert.alert('Error', error);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.signUp(values);
      router.replace('/dashboard');
    } catch (error) {
      Alert.alert(
        'Sign up failed',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [values, router]);

  return { values, setValue, submit, isSubmitting };
}
