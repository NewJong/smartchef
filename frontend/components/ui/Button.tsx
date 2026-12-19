import React from 'react';
import { StyleProp, StyleSheet, ViewStyle } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { IconName } from '@/components/ui/IconButton';
import Tappable from '@/components/ui/Tappable';
import { colors, radius } from '@/constants/theme';

const VARIANTS = {
  primary: { background: colors.primary, text: colors.surface },
  soft: { background: colors.tint, text: colors.text },
  light: { background: colors.surface, text: colors.text },
  danger: { background: colors.danger, text: colors.surface },
};

interface Props {
  title: string;
  onPress: () => void;
  variant?: keyof typeof VARIANTS;
  icon?: IconName;
  disabled?: boolean;
  dimmed?: boolean;
  style?: StyleProp<ViewStyle>;
}

export default function Button({
  title,
  onPress,
  variant = 'primary',
  icon,
  disabled,
  dimmed = disabled,
  style,
}: Props) {
  const { background, text } = VARIANTS[variant];
  return (
    <Tappable
      style={[
        styles.button,
        { backgroundColor: background },
        dimmed && styles.dimmed,
        style,
      ]}
      onPress={onPress}
      disabled={disabled}
    >
      {icon && <Ionicons name={icon} size={20} color={text} />}
      <ThemedText type="label" color={text} numberOfLines={1}>
        {title}
      </ThemedText>
    </Tappable>
  );
}

const styles = StyleSheet.create({
  button: {
    minHeight: 50,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
    paddingHorizontal: 20,
    borderRadius: radius.control,
  },
  dimmed: {
    opacity: 0.5,
  },
});
