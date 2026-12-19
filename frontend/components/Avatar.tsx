import React, { useEffect, useState } from 'react';
import { Image } from 'react-native';
import { useAuth } from '@/hooks/useAuth';
import { getImageUri } from '@/utils/getImageUri';

const GUEST_IMAGE = require('../assets/images/noneuser.png');
const DEFAULT_IMAGE = require('../assets/images/monkey.png');

export default function Avatar({ size }: { size: number }) {
  const { user } = useAuth();
  const uri = getImageUri(user?.profile_image);
  const [failed, setFailed] = useState(false);

  useEffect(() => setFailed(false), [uri]);

  const placeholder = user ? DEFAULT_IMAGE : GUEST_IMAGE;

  return (
    <Image
      style={{ width: size, height: size, borderRadius: size / 2 }}
      source={uri && !failed ? { uri } : placeholder}
      onError={() => setFailed(true)}
    />
  );
}
