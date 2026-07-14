import { useCallback, useState } from 'react';
import { addLike, getLikedPhotoIds, removeLike } from './db';

// Hook personnalisé pour gérer les likes d'un utilisateur donné
export function useLikes(username: string | null) {
  const [likedIds, setLikedIds] = useState<Set<string>>(
    () => new Set(username ? getLikedPhotoIds(username) : []),
  );

  const toggleLike = useCallback(
    (photoId: string) => {
      if (!username) return;
      setLikedIds((prev) => {
        const next = new Set(prev);
        if (next.has(photoId)) {
          next.delete(photoId);
          removeLike(username, photoId);
        } else {
          next.add(photoId);
          addLike(username, photoId);
        }
        return next;
      });
    },
    [username],
  );

  return { likedIds, toggleLike };
}
