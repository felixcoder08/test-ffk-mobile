import { useInfiniteQuery } from '@tanstack/react-query';
import { fetchPhotos, PHOTOS_PER_PAGE } from './api';

export function useFeedQuery() {
  return useInfiniteQuery({
    queryKey: ['feed'],
    queryFn: ({ pageParam }) => fetchPhotos(pageParam),
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length < PHOTOS_PER_PAGE ? undefined : allPages.length + 1,
  });
}
