import { httpClient } from '@/services/http-client';

interface UploadImageResponse {
  success: true;
  data: { imageUrl: string };
}

const MIME_TYPE_BY_EXTENSION: Record<string, string> = {
  jpg: 'image/jpeg',
  jpeg: 'image/jpeg',
  png: 'image/png',
  webp: 'image/webp',
  heic: 'image/heic',
  heif: 'image/heif',
};

export async function uploadMealImage(
  imageUri: string,
  onProgress?: (percent: number) => void,
  signal?: AbortSignal,
): Promise<string> {
  const formData = new FormData();
  const filename = imageUri.split('/').pop() ?? 'meal.jpg';
  const extension = filename.split('.').pop()?.toLowerCase() ?? 'jpg';
  const mimeType = MIME_TYPE_BY_EXTENSION[extension] ?? 'image/jpeg';

  formData.append('image', {
    uri: imageUri,
    name: filename,
    type: mimeType,
  } as unknown as Blob);

  const response = await httpClient.post<UploadImageResponse>('/api/uploads/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
    signal,
    onUploadProgress: (event) => {
      if (!onProgress || !event.total) return;
      onProgress(Math.round((event.loaded / event.total) * 100));
    },
  });

  return response.data.data.imageUrl;
}
