import { Ionicons } from '@expo/vector-icons';
import { ComponentProps, Ref, useState } from 'react';
import { Pressable, StyleSheet, TextInput, TextInputInstance, TextInputProps, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

type Props = TextInputProps & {
  icon: ComponentProps<typeof Ionicons>['name'];
  /** Masks the text and shows a show/hide toggle. */
  secure?: boolean;
  ref?: Ref<TextInputInstance>;
};

export function AuthTextField({ icon, secure = false, ref, ...inputProps }: Props) {
  const [hidden, setHidden] = useState(secure);

  return (
    <View style={styles.container}>
      <Ionicons name={icon} size={19} color={colors.icon} />

      <TextInput
        ref={ref}
        style={styles.input}
        placeholderTextColor={colors.placeholder}
        autoCapitalize="none"
        autoCorrect={false}
        secureTextEntry={hidden}
        {...inputProps}
      />

      {secure && (
        <Pressable
          onPress={() => setHidden((current) => !current)}
          hitSlop={10}
          accessibilityRole="button"
          accessibilityLabel={hidden ? 'Show password' : 'Hide password'}
        >
          <Ionicons
            name={hidden ? 'eye-off-outline' : 'eye-outline'}
            size={19}
            color={colors.icon}
          />
        </Pressable>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1.5,
    borderBottomColor: colors.inputBorder,
    height: 48,
    paddingHorizontal: 4,
  },
  input: {
    flex: 1,
    marginLeft: 12,
    color: colors.inputText,
    fontSize: 15,
    paddingVertical: 8,
  },
});
