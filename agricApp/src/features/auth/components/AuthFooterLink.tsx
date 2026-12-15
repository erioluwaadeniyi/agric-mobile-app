import { Pressable, StyleSheet, Text, View } from 'react-native';

import { colors } from '@/shared/theme/colors';

type Props = {
  prompt: string;
  linkLabel: string;
  onPress: () => void;
};

export function AuthFooterLink({ prompt, linkLabel, onPress }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.prompt}>{prompt}</Text>
      <Pressable onPress={onPress} hitSlop={8} accessibilityRole="link">
        <Text style={styles.link}> {linkLabel}</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
  },
  prompt: {
    color: colors.mutedText,
    fontSize: 14,
  },
  link: {
    color: colors.action,
    fontSize: 15,
    fontWeight: 'bold',
  },
});
