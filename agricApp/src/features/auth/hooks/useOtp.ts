import { useCallback, useState } from 'react';
import { Alert } from 'react-native';

import { useFormValues } from '@/shared/hooks/useFormValues';

import { authService } from '../services/authService';
import { OtpValues } from '../types';
import { getOtpError, getLoginError, getForgetPasswordError } from '../validation/authValidation';

const INITIAL_VALUES: OtpValues = { otp: ''};

/* View-model for the OTP screen: state + behaviour, no UI. */
export function useOtpForm() {
  const { values, setValue } = useFormValues(INITIAL_VALUES);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const submit = useCallback(async () => {
    const error = getOtpError(values);
    if (error) {
      Alert.alert('Error', error);
      return;
    }

    setIsSubmitting(true);
    try {
      await authService.verifyOtp(values);
      Alert.alert('Success', 'OTP verified successfully!');
    } catch {
      Alert.alert('Error', 'Failed to verify OTP. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  }, [values]);

  return { values, setValue, submit, isSubmitting };
}
