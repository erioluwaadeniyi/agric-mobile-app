import { StatusBar } from 'expo-status-bar';
import { ReactNode } from 'react';
import { KeyboardAvoidingView, ScrollView, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Svg, { Path } from 'react-native-svg';

import { colors } from '@/shared/theme/colors';

type Props = {
  title: string;
  greeting: string;
  children: ReactNode;
};

const WAVE_PATH = `
  M0 15
  C20 55 45 45 65 35
  C95 15 110 95 155 115
  C200 135 220 15 260 35
  C300 55 305 135 345 115
  C380 95 380 15 400 35
  L400 145
  L0 145
  Z
`;

/**
 * Shared shell for the auth screens: green header with wave, greeting, and a
 * keyboard-safe scrolling body.
 *
 * Keyboard: Expo apps are edge-to-edge on Android, so the window no longer
 * resizes when the keyboard opens. KeyboardAvoidingView therefore needs
 * behavior="padding" on BOTH platforms (the old code left Android undefined,
 * which is why the keyboard covered the form).
 */
export function AuthScreenLayout({ title, greeting, children }: Props) {
  const insets = useSafeAreaInsets();

  return (
    <View style={styles.root}>
      <StatusBar style="light" />

      <KeyboardAvoidingView style={styles.flex} behavior="padding">
        <ScrollView
          contentContainerStyle={[styles.scrollContent, { paddingBottom: insets.bottom + 32 }]}
          keyboardShouldPersistTaps="handled"
          keyboardDismissMode="on-drag"
          showsVerticalScrollIndicator={false}
        >
          <View style={[styles.header, { height: 260 + insets.top, paddingTop: insets.top + 50 }]}>
            <Text style={styles.headerTitle}>{title}</Text>

            <Svg
              width="100%"
              height="145"
              viewBox="0 0 400 145"
              preserveAspectRatio="none"
              style={styles.wave}
            >
              <Path d={WAVE_PATH} fill={colors.background} />
            </Svg>
          </View>

          <View style={styles.body}>
            <Text style={styles.greeting}>{greeting}</Text>
            <View style={styles.content}>{children}</View>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}

const styles = StyleSheet.create({
  root: {
    flex: 1,
    backgroundColor: colors.background,
  },
  flex: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  header: {
    backgroundColor: colors.primary,
    alignItems: 'center',
  },
  headerTitle: {
    color: colors.white,
    fontSize: 32,
    fontWeight: 'bold',
    letterSpacing: 0.5,
  },
  wave: {
    position: 'absolute',
    bottom: -1,
    left: 0,
  },
  body: {
    flex: 1,
    alignItems: 'center',
    paddingHorizontal: 28,
    paddingTop: 40,
  },
  greeting: {
    color: colors.heading,
    fontSize: 27,
    fontWeight: 'bold',
    marginBottom: 48,
  },
  content: {
    width: '100%',
    gap: 35,
  },
});
