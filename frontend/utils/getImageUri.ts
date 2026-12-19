import { API_URL } from '@/utils/fetchData';

export const getImageUri = (image?: string) => {
  if (!image) return undefined;
  if (image.startsWith('http') || image.startsWith('data:')) return image;
  if (image.startsWith('/images/')) return `${API_URL}${image}`;
  return `data:image/jpeg;base64,${image}`;
};
