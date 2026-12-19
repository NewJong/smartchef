import React from 'react';
import { StyleSheet, View, ViewProps } from 'react-native';
import { useResponsive } from '@/hooks/useResponsive';

export default function Content({ style, ...rest }: ViewProps) {
  const { gutter } = useResponsive();
  return (
    <View
      style={[styles.content, { paddingHorizontal: gutter }, style]}
      {...rest}
    />
  );
}

const styles = StyleSheet.create({
  content: {
    width: '100%',
    maxWidth: 1200,
    alignSelf: 'center',
  },
});
