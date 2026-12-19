import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';

interface Props {
  title: string;
  action?: React.ReactNode;
}

export default function Section({
  title,
  action,
  children,
}: React.PropsWithChildren<Props>) {
  return (
    <View style={styles.section}>
      <View style={styles.header}>
        <ThemedText
          type="title"
          accessibilityRole="header"
          style={styles.title}
        >
          {title}
        </ThemedText>
        {action}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  section: {
    gap: 14,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 12,
  },
  title: {
    flexShrink: 1,
  },
});
