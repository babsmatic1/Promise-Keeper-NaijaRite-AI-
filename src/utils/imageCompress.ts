import { CivicState } from '../types';

export interface CompressedImageResult {
  dataUrl: string;
  originalKb: number;
  compressedKb: number;
  savedPercent: number;
}

export async function compressImageForLowBandwidth(file: File): Promise<CompressedImageResult> {
  const originalKb = Math.max(1, Math.round(file.size / 1024));

  const dataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read file'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to read image file'));
    reader.readAsDataURL(file);
  });

  const img = await new Promise<HTMLImageElement>((resolve, reject) => {
    const image = new Image();
    image.onload = () => resolve(image);
    image.onerror = () => reject(new Error('Invalid image format'));
    image.src = dataUrl;
  });

  const maxWidth = 720;
  const scale = img.width > maxWidth ? maxWidth / img.width : 1;
  const targetWidth = Math.max(1, Math.round(img.width * scale));
  const targetHeight = Math.max(1, Math.round(img.height * scale));

  const canvas = document.createElement('canvas');
  canvas.width = targetWidth;
  canvas.height = targetHeight;

  const ctx = canvas.getContext('2d');
  if (!ctx) {
    return {
      dataUrl,
      originalKb,
      compressedKb: originalKb,
      savedPercent: 0
    };
  }

  ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
  const compressedUrl = canvas.toDataURL('image/jpeg', 0.55);

  const base64Length = compressedUrl.split(',')[1]?.length ?? compressedUrl.length;
  const compressedBytes = Math.round((base64Length * 3) / 4);
  const compressedKb = Math.max(1, Math.round(compressedBytes / 1024));
  const savedPercent =
    originalKb > compressedKb
      ? Math.round(((originalKb - compressedKb) / originalKb) * 100)
      : 0;

  return {
    dataUrl: compressedUrl,
    originalKb,
    compressedKb,
    savedPercent
  };
}

const STATE_MOCK_COORDS: Record<CivicState, { lat: number; lng: number }> = {
  Amani: { lat: 9.124, lng: 7.412 },
  Bassa: { lat: 11.422, lng: 8.215 },
  Kora: { lat: 6.724, lng: 3.579 },
  Zuri: { lat: 6.558, lng: 7.446 },
  Tamba: { lat: 4.915, lng: 6.849 }
};

export function formatWatTimestamp(date = new Date()): string {
  const pad = (n: number) => String(n).padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const mins = pad(date.getMinutes());
  return `${year}-${month}-${day} ${hours}:${mins} WAT`;
}

export function captureLocationWithFallback(state: CivicState): Promise<{
  coordinates: string;
  capturedAt: string;
  source: 'gps' | 'fallback';
}> {
  const timestamp = formatWatTimestamp();

  return new Promise((resolve) => {
    const buildFallback = () => {
      const base = STATE_MOCK_COORDS[state];
      const jitterLat = (Math.random() - 0.5) * 0.04;
      const jitterLng = (Math.random() - 0.5) * 0.04;
      const lat = (base.lat + jitterLat).toFixed(4);
      const lng = (base.lng + jitterLng).toFixed(4);
      resolve({
        coordinates: `${lat}° N, ${lng}° E`,
        capturedAt: timestamp,
        source: 'fallback'
      });
    };

    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      buildFallback();
      return;
    }

    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const lat = pos.coords.latitude.toFixed(4);
        const lng = pos.coords.longitude.toFixed(4);
        resolve({
          coordinates: `${lat}° N, ${lng}° E`,
          capturedAt: timestamp,
          source: 'gps'
        });
      },
      () => {
        buildFallback();
      },
      { enableHighAccuracy: false, timeout: 4000, maximumAge: 60000 }
    );
  });
}
