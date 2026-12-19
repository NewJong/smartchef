import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import { colors } from '@/constants/theme';

export default function StatusMessage({ text }: { text: string }) {
  return (
    <ThemedText
      accessibilityRole="alert"
      color={colors.danger}
      style={styles.text}
    >
      {text}
    </ThemedText>
  );
}

const styles = StyleSheet.create({
  text: {
    paddingVertical: 12,
    textAlign: 'center',
  },
});
