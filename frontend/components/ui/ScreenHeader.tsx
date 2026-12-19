import React from 'react';
import { StyleSheet, View } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Content from '@/components/ui/Content';

interface Props {
  title: string;
  left?: React.ReactNode;
  right?: React.ReactNode;
}

export default function ScreenHeader({ title, left, right }: Props) {
  return (
    <Content style={styles.header}>
      <View style={styles.side}>{left}</View>
      <ThemedText type="title" numberOfLines={1} style={styles.title}>
        {title}
      </ThemedText>
      <View style={[styles.side, styles.right]}>{right}</View>
    </Content>
  );
}

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    zIndex: 1,
  },
  side: {
    width: 44,
    alignItems: 'flex-start',
  },
  right: {
    alignItems: 'flex-end',
  },
  title: {
    flex: 1,
    textAlign: 'center',
  },
});
