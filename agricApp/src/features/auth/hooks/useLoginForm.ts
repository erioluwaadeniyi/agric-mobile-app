import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { useFormValues } from '@/shared/hooks/useFormValues';

import { authService } from '../services/authService';
import { LoginValues } from '../types';
import { getLoginError } from '../validation/authValidation';

const INITIAL_VALUES: LoginValues = { email: '', password: '' };

/** View-model for the login screen: state + behaviour, no UI. */
export function useLoginForm() {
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
      await authService.login(values);
      Alert.alert('Success', 'You are logged in!');
    } catch {
      Alert.alert('Error', 'Login failed. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [values]);

  return { values, setValue, submit, isSubmitting };
}
