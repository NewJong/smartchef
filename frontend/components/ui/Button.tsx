import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { colors } from '@/constants/theme';

interface Props {
  title: string;
  onPress: () => void;
  disabled?: boolean;
  color?: string;
}

export default function Button({
  title,
  onPress,
  disabled,
  color = colors.primary,
}: Props) {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: color },
        disabled && styles.disabled,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      <Text style={styles.title}>{title}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  button: {
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 12,
    alignItems: 'center',
  },
  disabled: {
    opacity: 0.6,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
    color: colors.surface,
  },
});
