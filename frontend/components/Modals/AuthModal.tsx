import React, { useState } from 'react';
import {
  Image,
  KeyboardAvoidingView,
  Platform,
  StyleSheet,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import Appear from '@/components/ui/Appear';
import Button from '@/components/ui/Button';
import SegmentedControl from '@/components/ui/SegmentedControl';
import Sheet from '@/components/ui/Sheet';
import StatusMessage from '@/components/ui/StatusMessage';
import Tappable from '@/components/ui/Tappable';
import TextField from '@/components/ui/TextField';
import { colors, radius } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { ModalProps } from '@/interfaces/ModalProps';
import { getErrorMessage } from '@/utils/fetchData';
import { getImageUri } from '@/utils/getImageUri';
import { pickImage } from '@/utils/pickImage';

const MODES = ['Log in', 'Sign up'] as const;

export default function AuthModal({ visible, onClose }: ModalProps) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<(typeof MODES)[number]>('Log in');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSignUp = mode === 'Sign up';
  const complete = email && password && (!isSignUp || username);

  const handlePickImage = async () => {
    const picked = await pickImage();
    if (picked) setImage(picked);
  };

  const handleSubmit = async () => {
    if (!complete || submitting) return;
    setSubmitting(true);
    setError(null);
    try {
      await (isSignUp
        ? signUp({ user_name: username, email, password, image })
        : signIn(email, password));
      setPassword('');
      onClose();
    } catch (err) {
      setError(getErrorMessage(err));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Sheet
      visible={visible}
      onClose={onClose}
      title={isSignUp ? 'Join the kitchen' : 'Welcome back'}
    >
      <KeyboardAvoidingView
        style={styles.form}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <SegmentedControl options={MODES} value={mode} onChange={setMode} />
        {isSignUp && (
          <Appear offset={-8} style={styles.form}>
            <Tappable
              accessibilityLabel="Choose profile photo"
              style={styles.photoPicker}
              onPress={handlePickImage}
            >
              <View style={styles.photo}>
                {image ? (
                  <Image
                    source={{ uri: getImageUri(image) }}
                    style={StyleSheet.absoluteFill}
                  />
                ) : (
                  <Ionicons name="camera-outline" size={24} />
                )}
              </View>
              <ThemedText type="label" color={colors.primary}>
                {image ? 'Change photo' : 'Add a photo'}
              </ThemedText>
            </Tappable>
            <TextField
              placeholder="Name"
              value={username}
              onChangeText={setUsername}
            />
          </Appear>
        )}
        <TextField
          placeholder="Email"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          autoCapitalize="none"
          autoComplete="email"
        />
        <TextField
          placeholder="Password"
          value={password}
          onChangeText={setPassword}
          onSubmitEditing={handleSubmit}
          autoCapitalize="none"
          secureTextEntry
        />
        {error && <StatusMessage text={error} />}
        <Button
          title={mode}
          onPress={handleSubmit}
          disabled={!complete || submitting}
        />
      </KeyboardAvoidingView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  form: {
    gap: 12,
  },
  photoPicker: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  photo: {
    width: 56,
    height: 56,
    borderRadius: radius.pill,
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.tint,
  },
});
