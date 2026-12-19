import React, { ComponentProps } from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Tappable from '@/components/ui/Tappable';
import { colors } from '@/constants/theme';

export type IconName = ComponentProps<typeof Ionicons>['name'];

interface Props {
  icon: IconName;
  label: string;
  onPress: () => void;
  size?: number;
  color?: string;
  disabled?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function IconButton({
  icon,
  label,
  onPress,
  size = 24,
  color = colors.text,
  disabled,
  style,
}: Props) {
  return (
    <Tappable
      accessibilityLabel={label}
      disabled={disabled}
      onPress={onPress}
      style={[styles.button, disabled && styles.disabled, style]}
    >
      <Ionicons name={icon} size={size} color={color} />
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: {
    width: 44,
    height: 44,
    alignItems: 'center',
    justifyContent: 'center',
  },
  disabled: {
    opacity: 0.4,
  },
});
