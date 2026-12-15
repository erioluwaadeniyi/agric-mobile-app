import { useCallback, useState } from 'react';

/**
 * Generic controlled-form state. Returns the values plus a curried setter
 * so a field can be wired as: onChangeText={setValue('email')}
 */
export function useFormValues<T extends Record<string, string>>(initialValues: T) {
  const [values, setValues] = useState<T>(initialValues);

  const setValue = useCallback(
    (field: keyof T) => (text: string) => {
      setValues((previous) => ({ ...previous, [field]: text }));
    },
    [],
  );

  return { values, setValue };
}
