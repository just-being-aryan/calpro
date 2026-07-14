import { useEffect, useRef, useState } from 'react';
import { isAxiosError } from 'axios';

import { uploadMealImage } from '../services/meals.api';

type UploadStatus = 'uploading' | 'success' | 'error' | 'cancelled';

export function useUploadImage(imageUri: string) {
  const [status, setStatus] = useState<UploadStatus>('uploading');
  const [progress, setProgress] = useState(0);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const controllerRef = useRef<AbortController | null>(null);

  useEffect(() => {
    const controller = new AbortController();
    controllerRef.current = controller;
    setStatus('uploading');
    setProgress(0);
    setErrorMessage(null);

    uploadMealImage(imageUri, setProgress, controller.signal)
      .then((url) => {
        setImageUrl(url);
        setStatus('success');
      })
      .catch((error) => {
        if (isAxiosError(error) && error.code === 'ERR_CANCELED') {
          setStatus('cancelled');
          return;
        }
        console.error('Image upload failed:', error);
        setErrorMessage('Upload failed. Please check your connection and try again.');
        setStatus('error');
      });

    return () => {
      controller.abort();
    };
  }, [imageUri]);

  function cancel() {
    controllerRef.current?.abort();
  }

  return { status, progress, imageUrl, errorMessage, cancel };
}
