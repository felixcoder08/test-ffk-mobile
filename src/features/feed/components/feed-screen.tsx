import { Ionicons } from '@expo/vector-icons';
import { useRouter } from 'expo-router';
import { useCallback } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuth } from '../../auth/auth-context';
import { useLikes } from '../../likes/use-likes';
import { COLORS } from '../../../lib/theme';
import { useFeedQuery } from '../queries';
import type { Photo } from '../types';
import { PostCard } from './post-card';

export function FeedScreen() {
  const router = useRouter();
  const { username, logout } = useAuth();
  const { likedIds, toggleLike } = useLikes(username);

  const {
    data,
    status,
    error,
    refetch,
    isRefetching,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useFeedQuery();

  // Filtrer les doublons de photos (par ID) pour éviter d'afficher plusieurs fois la même photo dans le flux
  const seenIds = new Set<string>();
  const photos = (data?.pages.flat() ?? []).filter((photo) => {
    if (seenIds.has(photo.id)) return false;
    seenIds.add(photo.id);
    return true;
  });

  const handleLogout = useCallback(async () => {
    await logout();
    router.replace('/login');
  }, [logout, router]);

  const renderItem = useCallback(
    ({ item }: { item: Photo }) => (
      <PostCard
        photo={item}
        isLiked={likedIds.has(item.id)}
        onToggleLike={() => toggleLike(item.id)}
      />
    ),
    [likedIds, toggleLike],
  );

  return (
    <SafeAreaView style={styles.safeArea} edges={['top']}>
      <View style={styles.topBar}>
        <Text style={styles.logo}>Instagram</Text>
        <Pressable onPress={handleLogout} hitSlop={8} accessibilityLabel="Se déconnecter">
          <Ionicons name="log-out-outline" size={24} color={COLORS.text} />
        </Pressable>
      </View>

      {status === 'pending' && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={COLORS.textMuted} />
        </View>
      )}

      {status === 'error' && (
        <View style={styles.center}>
          <Text style={styles.errorText}>{error.message}</Text>
          <Pressable style={styles.retryButton} onPress={() => refetch()}>
            <Text style={styles.retryText}>Réessayer</Text>
          </Pressable>
        </View>
      )}

      {status === 'success' && (
        <FlatList
          data={photos}
          keyExtractor={(item) => item.id}
          renderItem={renderItem}
          onEndReached={() => {
            if (hasNextPage && !isFetchingNextPage) fetchNextPage();
          }}
          onEndReachedThreshold={1}
          refreshControl={
            <RefreshControl refreshing={isRefetching} onRefresh={refetch} />
          }
          ListFooterComponent={
            isFetchingNextPage ? (
              <ActivityIndicator style={styles.footerLoader} color={COLORS.textMuted} />
            ) : null
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: COLORS.background,
  },
  topBar: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 14,
    paddingVertical: 6,
    borderBottomWidth: StyleSheet.hairlineWidth,
    borderBottomColor: COLORS.border,
  },
  logo: {
    fontFamily: 'InstagramLogo',
    fontSize: 30,
    color: COLORS.text,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    gap: 14,
    padding: 24,
  },
  errorText: {
    color: COLORS.textMuted,
    fontSize: 14,
    textAlign: 'center',
  },
  retryButton: {
    paddingHorizontal: 20,
    paddingVertical: 9,
    borderRadius: 8,
    backgroundColor: COLORS.blue,
  },
  retryText: {
    color: '#fff',
    fontSize: 14,
    fontWeight: '600',
  },
  footerLoader: {
    paddingVertical: 20,
  },
});
