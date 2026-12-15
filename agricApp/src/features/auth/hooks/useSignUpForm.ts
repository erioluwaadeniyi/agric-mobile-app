import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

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

/** View-model for the sign-up screen: state + behaviour, no UI. */
export function useSignUpForm() {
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
      Alert.alert('Success', 'Your account details are ready!');
    } catch {
      Alert.alert('Error', 'Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [values]);

  return { values, setValue, submit, isSubmitting };
}
