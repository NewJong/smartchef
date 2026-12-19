import React, { useState } from 'react';
import {
  Platform,
  StyleSheet,
  TextInput,
  TextInputProps,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { IconName } from '@/components/ui/IconButton';
import { colors, radius, typography } from '@/constants/theme';

interface Props extends TextInputProps {
  icon?: IconName;
}

export default function TextField({
  icon,
  children,
  ...rest
}: React.PropsWithChildren<Props>) {
  const [focused, setFocused] = useState(false);

  return (
    <View style={[styles.field, focused && styles.focused]}>
      {icon && <Ionicons name={icon} size={22} color={colors.textMuted} />}
      <TextInput
        accessibilityLabel={rest.placeholder}
        placeholderTextColor={colors.textMuted}
        style={styles.input}
        {...rest}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
      />
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  field: {
    minHeight: 52,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    paddingLeft: 16,
    borderWidth: 2,
    borderColor: colors.divider,
    borderRadius: radius.control,
    backgroundColor: colors.surface,
  },
  focused: {
    borderColor: colors.primary,
  },
  input: {
    flex: 1,
    minWidth: 0,
    alignSelf: 'stretch',
    paddingRight: 16,
    fontFamily: typography.body.fontFamily,
    fontSize: typography.body.fontSize,
    color: colors.text,
    ...(Platform.OS === 'web' && { outlineStyle: 'none' }),
  },
});
