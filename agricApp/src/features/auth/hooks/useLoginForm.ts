import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useRouter } from 'expo-router';

import { useFormValues } from '@/shared/hooks/useFormValues';

import { authService } from '../services/authService';
import { LoginValues } from '../types';
import { getLoginError } from '../validation/authValidation';

const INITIAL_VALUES: LoginValues = { email: '', password: '' };

export function useLoginForm() {
  const router = useRouter();
  const { values, setValue } = useFormValues(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const error = getLoginError(values);
    if (error) {
      Alert.alert('Error', error);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await authService.login(values);
      router.replace('/dashboard');
    } catch (error) {
      Alert.alert(
        'Login failed',
        error instanceof Error ? error.message : 'Please try again.',
      );
    } finally {
      setIsSubmitting(false);
    }
  }, [values, router]);

  return { values, setValue, submit, isSubmitting };
}
