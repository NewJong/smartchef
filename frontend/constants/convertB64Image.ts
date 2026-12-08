import { API_URL } from "@/constants/fetchData";

export const convertBase64ToImage = (image: string) => {
    if (!image) return image;
    if (image.startsWith("/")) return `${API_URL}${image}`;
    if (image.startsWith("http") || image.startsWith("data:")) return image;
    return `data:image/jpeg;base64,${image}`;
};
