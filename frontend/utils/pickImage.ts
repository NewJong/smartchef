import * as ImagePicker from 'expo-image-picker';

export const pickImage = async (): Promise<string | null> => {
  const result = await ImagePicker.launchImageLibraryAsync({
    mediaTypes: ['images'],
    allowsEditing: true,
    aspect: [1, 1],
    base64: true,
  });
  if (result.canceled) return null;

  const { base64, uri } = result.assets[0];
  return (
    base64 || (uri.startsWith('data:') ? uri.slice(uri.indexOf(',') + 1) : null)
  );
};
