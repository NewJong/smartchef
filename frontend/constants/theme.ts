import { TextStyle, ViewStyle } from 'react-native';

export const colors = {
  background: '#f3f7f6',
  surface: '#ffffff',
  tint: '#dfebe9',
  divider: '#d5e0de',
  text: '#0a2533',
  textMuted: '#55676f',
  primary: '#0e6f75',
  yolk: '#f7b733',
  danger: '#b3382a',
  onPhoto: '#ffffff',
  scrim: 'rgba(10,37,51,0.55)',
};

export const radius = {
  control: 14,
  photo: 18,
  sheet: 28,
  pill: 999,
};

export const fonts = {
  display: 'YanoneKaffeesatz-Bold',
  body: 'Onest-Regular',
  strong: 'Onest-SemiBold',
};

export const typography = {
  display: { fontFamily: fonts.display, fontSize: 46, lineHeight: 46 },
  title: { fontFamily: fonts.display, fontSize: 34, lineHeight: 36 },
  heading: { fontFamily: fonts.display, fontSize: 28, lineHeight: 30 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },
  label: { fontFamily: fonts.strong, fontSize: 16, lineHeight: 21 },
  small: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
} satisfies Record<string, TextStyle>;

export const floating: ViewStyle = {
  shadowColor: colors.text,
  shadowOpacity: 0.18,
  shadowOffset: { width: 0, height: 8 },
  shadowRadius: 24,
  elevation: 8,
};
