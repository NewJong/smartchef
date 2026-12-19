import React, { useState } from 'react';
import { Animated, StyleProp, StyleSheet, View, ViewStyle } from 'react-native';
import { colors } from '@/constants/theme';
import { useGlide } from '@/hooks/useGlide';
import { getImageUri } from '@/utils/getImageUri';

interface Props {
  image: string;
  testID?: string;
  style?: StyleProp<ViewStyle>;
}

export default function Photo({ image, testID, style }: Props) {
  const [loaded, setLoaded] = useState(false);
  const opacity = useGlide(loaded ? 1 : 0, { duration: 280 });

  return (
    <View style={[styles.frame, style]}>
      <Animated.Image
        testID={testID}
        source={{ uri: getImageUri(image) }}
        onLoad={() => setLoaded(true)}
        style={[StyleSheet.absoluteFill, { opacity }]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  frame: {
    overflow: 'hidden',
    backgroundColor: colors.tint,
  },
});
