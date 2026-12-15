import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { useFormValues } from '@/shared/hooks/useFormValues';

import { authService } from '../services/authService';
import { ForgetPasswordValues } from '../types';
import { getForgetPasswordError, getLoginError } from '../validation/authValidation';

const INITIAL_VALUES: ForgetPasswordValues = { email: ''};

/** View-model for the forget password screen: state + behaviour, no UI. */
export function useForgetPasswordForm() {
  const { values, setValue } = useFormValues(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const error = getForgetPasswordError(values);
    if (error) {
      Alert.alert('Error', error);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.forgetPassword(values);
      Alert.alert('Success', 'Password reset instructions have been sent!');
    } catch {
      Alert.alert('Error', 'Failed to send password reset instructions. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [values]);

  return { values, setValue, submit, isSubmitting };
}
