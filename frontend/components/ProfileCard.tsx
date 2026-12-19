import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Avatar from '@/components/Avatar';
import { colors, shadow } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';

interface Props {
  guestTitle: string;
  guestHint?: string;
}

export default function ProfileCard({
  guestTitle,
  guestHint,
  children,
}: React.PropsWithChildren<Props>) {
  const { user } = useAuth();
  const details = user ? user.email : guestHint;

  return (
    <View style={styles.card}>
      <Avatar size={60} />
      <View style={styles.info}>
        <Text style={styles.name} numberOfLines={2}>
          {user ? user.user_name || 'Chef' : guestTitle}
        </Text>
        {details && (
          <Text style={styles.details} numberOfLines={1}>
            {details}
          </Text>
        )}
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 16,
    borderRadius: 20,
    backgroundColor: colors.surface,
    ...shadow,
  },
  info: {
    flex: 1,
    gap: 2,
  },
  name: {
    fontSize: 17,
    fontWeight: 'bold',
    color: colors.text,
  },
  details: {
    fontSize: 14,
    color: colors.textMuted,
  },
});
