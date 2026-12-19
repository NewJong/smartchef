import { StyleSheet, Text, TextProps } from 'react-native';
import { colors } from '@/constants/theme';

type Props = TextProps & {
  type?: 'body' | 'title' | 'subtitle' | 'link' | 'action';
};

export function ThemedText({ type = 'body', style, ...rest }: Props) {
  return <Text style={[styles[type], style]} {...rest} />;
}

const styles = StyleSheet.create({
  body: {
    fontSize: 18,
    color: colors.text,
  },
  title: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: 'bold',
    color: colors.text,
  },
  subtitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: colors.text,
  },
  link: {
    fontSize: 16,
    lineHeight: 30,
    color: colors.text,
  },
  action: {
    fontSize: 16,
    color: colors.primary,
  },
});
