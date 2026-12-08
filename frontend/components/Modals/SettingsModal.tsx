import React from 'react';
import {
  StyleSheet,
  View,
  TouchableOpacity,
  Modal,
  Image,
  Text,
  ScrollView,
  Platform,
  Alert,
} from 'react-native';
import { Ionicons, AntDesign } from '@expo/vector-icons';
import { ThemedText } from '@/components/ThemedText';
import { useAuth } from '@/hooks/useAuth';
import { ModalProps } from '@/interfaces/allInterfaces';

const confirmAction = (message: string, onYes: () => void) => {
  if (Platform.OS === 'web') {
    if (window.confirm(message)) onYes();
    return;
  }
  Alert.alert('Confirm', message, [
    { text: 'Cancel', style: 'cancel' },
    { text: 'Yes', style: 'destructive', onPress: onYes },
  ]);
};

const SettingsModal: React.FC<ModalProps> = ({ visible, onClose }) => {
  const { isLoggedIn, username, email, profileImage, handleLogout, deleteUser } =
    useAuth();

  return (
    <Modal
      animationType="slide"
      transparent
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={styles.modalOverlay}>
        <View style={styles.modalHeader}>
          <ThemedText type="title">Settings</ThemedText>
          <TouchableOpacity onPress={onClose} style={styles.closeButton}>
            <Ionicons name="close" size={28} color="#0A2533" />
          </TouchableOpacity>
        </View>

        <ScrollView contentContainerStyle={styles.content}>
          <View style={styles.profileCard}>
            <Image
              style={styles.avatar}
              source={
                isLoggedIn
                  ? profileImage
                    ? { uri: profileImage }
                    : require('../../assets/images/monkey.png')
                  : require('../../assets/images/noneuser.png')
              }
            />
            <View style={styles.profileInfo}>
              <Text style={styles.profileName} numberOfLines={1}>
                {isLoggedIn ? username || 'Chef' : 'Guest'}
              </Text>
              <Text style={styles.profileEmail} numberOfLines={1}>
                {isLoggedIn ? email : 'Sign in on the Account tab'}
              </Text>
            </View>
          </View>

          {isLoggedIn && (
            <>
              <Text style={styles.sectionTitle}>Account</Text>
              <View style={styles.group}>
                <TouchableOpacity
                  style={styles.row}
                  onPress={async () => {
                    await handleLogout();
                    onClose();
                  }}
                >
                  <View style={[styles.rowIcon, { backgroundColor: '#E0F0F5' }]}>
                    <Ionicons name="log-out-outline" size={20} color="#0A2533" />
                  </View>
                  <Text style={styles.rowText}>Log out</Text>
                  <Ionicons name="chevron-forward" size={18} color="#9aa5ab" />
                </TouchableOpacity>
                <View style={styles.divider} />
                <TouchableOpacity
                  style={styles.row}
                  onPress={() =>
                    confirmAction(
                      'Are you sure you want to delete your account?',
                      async () => {
                        await deleteUser();
                        onClose();
                      },
                    )
                  }
                >
                  <View style={[styles.rowIcon, { backgroundColor: '#ffe0e0' }]}>
                    <AntDesign name="deleteuser" size={20} color="#ff3333" />
                  </View>
                  <Text style={[styles.rowText, { color: '#ff3333' }]}>
                    Delete account
                  </Text>
                  <Ionicons name="chevron-forward" size={18} color="#9aa5ab" />
                </TouchableOpacity>
              </View>
            </>
          )}

          <Text style={styles.sectionTitle}>About</Text>
          <View style={styles.group}>
            <View style={styles.row}>
              <View style={[styles.rowIcon, { backgroundColor: '#E0F0F5' }]}>
                <Ionicons name="restaurant-outline" size={20} color="#0A2533" />
              </View>
              <Text style={styles.rowText}>SmartChef</Text>
              <Text style={styles.rowValue}>v1.0.0</Text>
            </View>
          </View>
        </ScrollView>
      </View>
    </Modal>
  );
};

export default SettingsModal;

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: '#f0f8ff',
    paddingTop: 50,
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
    paddingHorizontal: 24,
  },
  closeButton: {
    position: 'absolute',
    right: 20,
  },
  content: {
    width: '100%',
    maxWidth: 520,
    alignSelf: 'center',
    paddingHorizontal: 20,
    paddingBottom: 40,
  },
  profileCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fff',
    padding: 16,
    borderRadius: 20,
    marginTop: 16,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  avatar: {
    width: 64,
    height: 64,
    borderRadius: 32,
  },
  profileInfo: {
    flex: 1,
    marginLeft: 14,
  },
  profileName: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0A2533',
  },
  profileEmail: {
    fontSize: 14,
    color: '#777',
    marginTop: 2,
  },
  sectionTitle: {
    fontSize: 13,
    fontWeight: '600',
    color: '#748189',
    textTransform: 'uppercase',
    letterSpacing: 0.5,
    marginTop: 24,
    marginBottom: 8,
    marginLeft: 4,
  },
  group: {
    backgroundColor: '#fff',
    borderRadius: 16,
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowRadius: 4,
    elevation: 2,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: 14,
    paddingHorizontal: 16,
  },
  rowIcon: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  rowText: {
    flex: 1,
    fontSize: 16,
    color: '#0A2533',
    fontWeight: '500',
  },
  rowValue: {
    fontSize: 15,
    color: '#748189',
  },
  divider: {
    height: 1,
    backgroundColor: '#eef1f3',
    marginLeft: 64,
  },
});
