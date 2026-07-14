import { File, Paths } from 'expo-file-system';
import type { ImagePickerAsset } from 'expo-image-picker';

const EXTENSION_BY_MIME_TYPE: Record<string, string> = {
  'image/jpeg': 'jpg',
  'image/jpg': 'jpg',
  'image/png': 'png',
  'image/webp': 'webp',
  'image/heic': 'heic',
  'image/heif': 'heif',
};

function resolveExtension(asset: ImagePickerAsset): string {
  const fromFileName = asset.fileName?.split('.').pop();
  if (fromFileName && fromFileName.length <= 5) return fromFileName.toLowerCase();

  const fromMimeType = asset.mimeType ? EXTENSION_BY_MIME_TYPE[asset.mimeType] : undefined;
  if (fromMimeType) return fromMimeType;

  return 'jpg';
}

/**
 * Gallery picks on Android can come back as `content://` URIs (e.g. from the
 * system photo picker) instead of a plain `file://` path. Those are not
 * reliably readable as multipart upload sources, and their last path segment
 * is just a numeric media ID with no file extension. Copying the asset into
 * the app's own cache directory gives every downstream step (preview, upload)
 * a stable `file://` path with a real extension, regardless of source.
 */
export async function normalizePickedImage(asset: ImagePickerAsset): Promise<string> {
  if (asset.uri.startsWith('file://')) {
    return asset.uri;
  }

  const extension = resolveExtension(asset);
  const source = new File(asset.uri);
  const destination = new File(Paths.cache, `calpro-${Date.now()}.${extension}`);
  source.copy(destination);
  return destination.uri;
}
