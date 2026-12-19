import React, { useState } from 'react';
import {
  Image,
  ImageBackground,
  KeyboardAvoidingView,
  Modal,
  Platform,
  ScrollView,
  StyleSheet,
  Text,
  TextInput,
  TextInputProps,
  TouchableOpacity,
  View,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import Button from '@/components/ui/Button';
import SegmentedControl from '@/components/ui/SegmentedControl';
import { colors } from '@/constants/theme';
import { useAuth } from '@/hooks/useAuth';
import { ModalProps } from '@/interfaces/ModalProps';
import { getErrorMessage } from '@/utils/fetchData';
import { getImageUri } from '@/utils/getImageUri';
import { pickImage } from '@/utils/pickImage';

const MODES = ['Sign In', 'Sign Up'] as const;

export default function AuthModal({ visible, onClose }: ModalProps) {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<(typeof MODES)[number]>('Sign In');
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [image, setImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const isSignUp = mode === 'Sign Up';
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
    <Modal visible={visible} animationType="slide" onRequestClose={onClose}>
      <ImageBackground
        source={require('../../assets/images/bglogin.jpg')}
        style={styles.flex}
      >
        <KeyboardAvoidingView
          style={styles.flex}
          behavior={Platform.OS === 'ios' ? 'padding' : undefined}
        >
          <ScrollView
            contentContainerStyle={styles.scroll}
            keyboardShouldPersistTaps="handled"
          >
            <View style={styles.form}>
              <SegmentedControl
                options={MODES}
                value={mode}
                onChange={setMode}
              />
              {isSignUp && (
                <>
                  <TouchableOpacity
                    accessibilityLabel="Choose profile photo"
                    style={styles.avatarPicker}
                    onPress={handlePickImage}
                  >
                    {image ? (
                      <Image
                        source={{ uri: getImageUri(image) }}
                        style={styles.avatar}
                      />
                    ) : (
                      <Ionicons
                        name="camera-outline"
                        size={36}
                        color={colors.primary}
                      />
                    )}
                  </TouchableOpacity>
                  <Field
                    placeholder="Username"
                    value={username}
                    onChangeText={setUsername}
                  />
                </>
              )}
              <Field
                placeholder="Email"
                value={email}
                onChangeText={setEmail}
                keyboardType="email-address"
                autoComplete="email"
              />
              <Field
                placeholder="Password"
                value={password}
                onChangeText={setPassword}
                onSubmitEditing={handleSubmit}
                secureTextEntry
              />
              {error && <Text style={styles.error}>{error}</Text>}
              <Button
                title={mode}
                onPress={handleSubmit}
                disabled={!complete || submitting}
              />
              <TouchableOpacity onPress={onClose}>
                <ThemedText style={styles.close}>Close</ThemedText>
              </TouchableOpacity>
            </View>
          </ScrollView>
        </KeyboardAvoidingView>
      </ImageBackground>
    </Modal>
  );
}

function Field(props: TextInputProps) {
  return (
    <TextInput
      autoCapitalize="none"
      placeholderTextColor={colors.textMuted}
      style={styles.input}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  flex: {
    flex: 1,
  },
  scroll: {
    flexGrow: 1,
    justifyContent: 'center',
    padding: 20,
  },
  form: {
    width: '100%',
    maxWidth: 380,
    alignSelf: 'center',
    gap: 14,
    padding: 24,
    borderRadius: 20,
    backgroundColor: colors.background,
  },
  avatarPicker: {
    width: 72,
    height: 72,
    borderRadius: 36,
    overflow: 'hidden',
    alignSelf: 'center',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.surfaceAccent,
  },
  avatar: {
    width: '100%',
    height: '100%',
  },
  input: {
    padding: 10,
    fontSize: 16,
    borderBottomWidth: 1,
    borderBottomColor: colors.primary,
    color: colors.text,
  },
  error: {
    textAlign: 'center',
    color: colors.danger,
  },
  close: {
    textAlign: 'center',
    fontWeight: 'bold',
  },
});
