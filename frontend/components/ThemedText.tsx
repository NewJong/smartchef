import React from 'react';
import { Text, TextProps } from 'react-native';
import { colors, typography } from '@/constants/theme';

type Props = TextProps & {
  type?: keyof typeof typography;
  color?: string;
};

export function ThemedText({
  type = 'body',
  color = colors.text,
  style,
  ...rest
}: Props) {
  return <Text style={[typography[type], { color }, style]} {...rest} />;
}
