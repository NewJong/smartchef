import React from 'react';
import { Modal } from 'react-native';
import IconButton from '@/components/ui/IconButton';
import Screen from '@/components/ui/Screen';
import ScreenHeader from '@/components/ui/ScreenHeader';
import { ModalProps } from '@/interfaces/ModalProps';

interface Props extends ModalProps {
  title: string;
  actions?: React.ReactNode;
}

export default function ScreenModal({
  visible,
  onClose,
  title,
  actions,
  children,
}: React.PropsWithChildren<Props>) {
  return (
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <Screen>
        <ScreenHeader title={title}>
          {actions}
          <IconButton icon="close" label="Close" onPress={onClose} />
        </ScreenHeader>
        {children}
      </Screen>
    </Modal>
  );
}
