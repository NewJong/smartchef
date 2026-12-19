import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Content from '@/components/ui/Content';

interface Props {
  title: string;
}

export default function ScreenHeader({
  title,
  children,
}: React.PropsWithChildren<Props>) {
  return (
    <Content style={styles.header}>
      <ThemedText
        type="display"
        accessibilityRole="header"
        numberOfLines={1}
        style={styles.title}
      >
        {title}
      </ThemedText>
      {children}
    </Content>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 48,
    marginBottom: 12,
  },
  title: {
    flex: 1,
  },
});
