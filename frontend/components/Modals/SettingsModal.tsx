import React, { useState } from 'react';
import Constants from 'expo-constants';
import { ThemedText } from '@/components/ThemedText';
import Button from '@/components/ui/Button';
import Sheet from '@/components/ui/Sheet';
import StatusMessage from '@/components/ui/StatusMessage';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { ModalProps } from '@/interfaces/ModalProps';
import { confirmAction } from '@/utils/confirmAction';
import { getErrorMessage } from '@/utils/fetchData';

export default function SettingsModal({ visible, onClose }: ModalProps) {
  const { signOut, deleteAccount } = useAuth();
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
    <Sheet visible={visible} onClose={onClose} title="Settings">
      <Button
        title="Log out"
        variant="soft"
        icon="log-out-outline"
        onPress={() => runAndClose(signOut)}
      />
      <Button
        title="Delete account"
        variant="danger"
        icon="trash-outline"
        onPress={() =>
          confirmAction(
            'Delete your account with its favorites, cart and statistics? This cannot be undone.',
            () => runAndClose(deleteAccount),
          )
        }
      />
      {error && <StatusMessage text={error} />}
      <ThemedText type="small" color={colors.textMuted}>
        SmartChef {Constants.expoConfig?.version}
      </ThemedText>
    </Sheet>
  );
}
