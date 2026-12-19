import React from 'react';
import { Animated, Modal, Pressable, StyleSheet, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { ThemedText } from '@/components/ThemedText';
import IconButton from '@/components/ui/IconButton';
import { colors, radius } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';
import { useLinger } from '@/hooks/useLinger';
import { useResponsive } from '@/hooks/useResponsive';
import { ModalProps } from '@/interfaces/ModalProps';

const DURATION = 260;

interface Props extends ModalProps {
  title: string;
}

export default function Sheet({
  visible,
  onClose,
  title,
  children,
}: React.PropsWithChildren<Props>) {
  const { isPhone } = useResponsive();
  const { bottom } = useSafeAreaInsets();
  const mounted = useLinger(visible, DURATION);
  const progress = useGlide(visible && mounted ? 1 : 0, { duration: DURATION });

  const translateY = progress.interpolate({
    inputRange: [0, 1],
    outputRange: [isPhone ? 420 : 24, 0],
  });

  return (
    <Modal visible={mounted} transparent onRequestClose={onClose}>
      <Animated.View style={[styles.backdrop, { opacity: progress }]}>
        <Pressable
          accessibilityLabel={`Close ${title}`}
          style={StyleSheet.absoluteFill}
          onPress={onClose}
        />
      </Animated.View>
      <View
        pointerEvents="box-none"
        style={[styles.frame, !isPhone && styles.centered]}
      >
        <Animated.View
          style={[
            styles.sheet,
            isPhone
              ? { paddingBottom: bottom + 20 }
              : [styles.dialog, { opacity: progress }],
            { transform: [{ translateY }] },
          ]}
        >
          <View style={styles.header}>
            <ThemedText type="title" style={styles.title}>
              {title}
            </ThemedText>
            <IconButton icon="close" label="Close" onPress={onClose} />
          </View>
          {children}
        </Animated.View>
      </View>
    </Modal>
  );
}

const styles = StyleSheet.create({
  backdrop: {
    ...StyleSheet.absoluteFillObject,
    backgroundColor: colors.scrim,
  },
  frame: {
    flex: 1,
    justifyContent: 'flex-end',
  },
  centered: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },
  sheet: {
    gap: 16,
    padding: 20,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    backgroundColor: colors.background,
  },
  dialog: {
    width: '100%',
    maxWidth: 460,
    padding: 24,
    borderRadius: radius.sheet,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  title: {
    flex: 1,
  },
});
