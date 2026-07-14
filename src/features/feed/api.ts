import type { Photo } from './types';

export const PHOTOS_PER_PAGE = 10;

interface RawPhoto {
  id: string;
  alt_description: string | null;
  blur_hash: string | null;
  width: number;
  height: number;
  urls: { regular: string };
  user: {
    name: string;
    username: string;
    profile_image: { medium: string };
  };
  likes: number;
}

export async function fetchPhotos(page: number): Promise<Photo[]> {
  const key = process.env.EXPO_PUBLIC_UNSPLASH_ACCESS_KEY;
  const baseUrl = process.env.EXPO_PUBLIC_UNSPLASH_API_URL;
  if (!key || !baseUrl) {
    throw new Error(
      'EXPO_PUBLIC_UNSPLASH_ACCESS_KEY ou EXPO_PUBLIC_UNSPLASH_API_URL manquante (voir .env.example)',
    );
  }

  const response = await fetch(
    `${baseUrl}/photos?page=${page}&per_page=${PHOTOS_PER_PAGE}&order_by=popular`,
    { headers: { Authorization: `Client-ID ${key}` } },
  );

  if (response.status === 403) {
    throw new Error('Limite de requêtes Unsplash atteinte, réessayez dans quelques minutes');
  }
  if (!response.ok) {
    throw new Error(`Unsplash a répondu ${response.status}`);
  }

  const raw = (await response.json()) as RawPhoto[];
  return raw.map((photo) => ({
    id: photo.id,
    url: photo.urls.regular,
    blurHash: photo.blur_hash,
    width: photo.width,
    height: photo.height,
    description: photo.alt_description ?? '',
    authorName: photo.user.name,
    authorUsername: photo.user.username,
    authorAvatar: photo.user.profile_image.medium,
    likes: photo.likes,
  }));
}
