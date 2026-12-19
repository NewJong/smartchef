import React from 'react';
import { StyleSheet } from 'react-native';
import { ThemedText } from '@/components/ThemedText';
import Tappable from '@/components/ui/Tappable';
import { colors } from '@/constants/theme';

interface Props {
  title: string;
  onPress: () => void;
  color?: string;
}

export default function TextLink({
  title,
  onPress,
  color = colors.primary,
}: Props) {
  return (
    <Tappable onPress={onPress} style={styles.link}>
      <ThemedText type="label" color={color}>
        {title}
      </ThemedText>
    </Tappable>
  );
}

const styles = StyleSheet.create({
  link: {
    minHeight: 44,
    justifyContent: 'center',
  },
});
