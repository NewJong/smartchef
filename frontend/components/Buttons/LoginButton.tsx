import React, { useState } from 'react';
import { StyleProp, ViewStyle } from 'react-native';
import AuthModal from '@/components/Modals/AuthModal';
import Button from '@/components/ui/Button';

interface Props {
  title?: string;
  style?: StyleProp<ViewStyle>;
}

export default function LoginButton({ title = 'Log in', style }: Props) {
  const [visible, setVisible] = useState(false);

  return (
    <>
      <Button title={title} onPress={() => setVisible(true)} style={style} />
      <AuthModal visible={visible} onClose={() => setVisible(false)} />
    </>
  );
}
