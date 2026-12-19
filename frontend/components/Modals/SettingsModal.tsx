import React, { useState } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import ProfileCard from '@/components/ProfileCard';
import Content from '@/components/ui/Content';
import { IconName } from '@/components/ui/IconButton';
import ScreenModal from '@/components/ui/ScreenModal';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors, shadow } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { ModalProps } from '@/interfaces/ModalProps';
import { confirmAction } from '@/utils/confirmAction';
import { getErrorMessage } from '@/utils/fetchData';

export default function SettingsModal({ visible, onClose }: ModalProps) {
  const { user, signOut, deleteAccount } = useAuth();
  const [error, setError] = useState<string | null>(null);

  const runAndClose = async (action: () => Promise<void>) => {
    setError(null);
    try {
      await action();
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    }
  };

  return (
    <ScreenModal visible={visible} onClose={onClose} title="Settings">
      <ScrollView>
        <Content style={styles.content}>
          <ProfileCard
            guestTitle="Guest"
            guestHint="Sign in on the Account tab"
          />
          {user && (
            <Group title="Account">
              <Row
                icon="log-out-outline"
                label="Log out"
                onPress={() => runAndClose(signOut)}
              />
              <View style={styles.divider} />
              <Row
                icon="person-remove-outline"
                label="Delete account"
                danger
                onPress={() =>
                  confirmAction(
                    'Are you sure you want to delete your account?',
                    () => runAndClose(deleteAccount),
                  )
                }
              />
            </Group>
          )}
          {error && <StatusMessage text={error} />}
          <Group title="About">
            <Row icon="restaurant-outline" label="SmartChef" value="v1.0.0" />
          </Group>
        </Content>
      </ScrollView>
    </ScreenModal>
  );
}

function Group({
  title,
  children,
}: React.PropsWithChildren<{ title: string }>) {
  return (
    <View>
      <Text style={styles.groupTitle}>{title}</Text>
      <View style={styles.group}>{children}</View>
    </View>
  );
}

interface RowProps {
  icon: IconName;
  label: string;
  value?: string;
  danger?: boolean;
  onPress?: () => void;
}

function Row({ icon, label, value, danger, onPress }: RowProps) {
  const color = danger ? colors.danger : colors.text;
  const backgroundColor = danger ? colors.dangerSoft : colors.surfaceAccent;

  return (
    <TouchableOpacity style={styles.row} disabled={!onPress} onPress={onPress}>
      <View style={[styles.rowIcon, { backgroundColor }]}>
        <Ionicons name={icon} size={20} color={color} />
      </View>
      <Text style={[styles.rowLabel, { color }]}>{label}</Text>
      {value && <Text style={styles.rowValue}>{value}</Text>}
      {onPress && (
        <Ionicons name="chevron-forward" size={18} color={colors.textMuted} />
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  content: {
    maxWidth: 560,
    gap: 24,
    paddingTop: 8,
    paddingBottom: 32,
  },
  groupTitle: {
    marginLeft: 4,
    marginBottom: 8,
    fontSize: 13,
    fontWeight: '600',
    letterSpacing: 0.5,
    textTransform: 'uppercase',
    color: colors.textMuted,
  },
  group: {
    borderRadius: 16,
    backgroundColor: colors.surface,
    ...shadow,
  },
  divider: {
    height: 1,
    marginLeft: 64,
    backgroundColor: colors.divider,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  rowLabel: {
    flex: 1,
    fontSize: 16,
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 15,
    color: colors.textMuted,
  },
});
