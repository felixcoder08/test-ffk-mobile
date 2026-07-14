import { Ionicons } from '@expo/vector-icons';
import { Image } from 'expo-image';
import { memo } from 'react';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { COLORS } from '../../../lib/theme';
import type { Photo } from '../types';

interface PostCardProps {
  photo: Photo;
  isLiked: boolean;
  onToggleLike: () => void;
}

export const PostCard = memo(function PostCard({
  photo,
  isLiked,
  onToggleLike,
}: PostCardProps) {
  // Calculer le ratio d'aspect de l'image pour l'affichage, en le limitant entre 0.8 et 1.91
  const ratio = Math.min(Math.max(photo.width / photo.height, 0.8), 1.91);
  const likeCount = photo.likes + (isLiked ? 1 : 0);

  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Image source={photo.authorAvatar} style={styles.avatar} />
        <Text style={styles.username}>{photo.authorUsername}</Text>
        <Ionicons name="ellipsis-horizontal" size={16} color={COLORS.text} />
      </View>

      <Image
        source={photo.url}
        placeholder={photo.blurHash ? { blurhash: photo.blurHash } : undefined}
        style={[styles.photo, { aspectRatio: ratio }]}
        contentFit="cover"
        transition={200}
      />

      <View style={styles.actions}>
        <Pressable
          onPress={onToggleLike}
          hitSlop={8}
          accessibilityLabel={isLiked ? 'Retirer le like' : 'Liker'}
        >
          <Ionicons
            name={isLiked ? 'heart' : 'heart-outline'}
            size={26}
            color={isLiked ? COLORS.heart : COLORS.text}
          />
        </Pressable>
        <Ionicons name="chatbubble-outline" size={24} color={COLORS.text} />
        <Ionicons name="paper-plane-outline" size={24} color={COLORS.text} />
        <View style={styles.spacer} />
        <Ionicons name="bookmark-outline" size={24} color={COLORS.text} />
      </View>

      <Text style={styles.likes}>
        {likeCount.toLocaleString('en-US')} likes
      </Text>
      {photo.description ? (
        <Text style={styles.caption} numberOfLines={2}>
          <Text style={styles.captionAuthor}>{photo.authorUsername}</Text>{' '}
          {photo.description}
        </Text>
      ) : null}
    </View>
  );
});

const styles = StyleSheet.create({
  card: {
    backgroundColor: COLORS.background,
    marginBottom: 18,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingVertical: 8,
    gap: 10,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
  },
  username: {
    flex: 1,
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
  },
  photo: {
    width: '100%',
    backgroundColor: COLORS.inputBackground,
  },
  actions: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 12,
    paddingTop: 10,
    gap: 14,
  },
  spacer: {
    flex: 1,
  },
  likes: {
    fontSize: 13,
    fontWeight: '600',
    color: COLORS.text,
    paddingHorizontal: 12,
    paddingTop: 8,
  },
  caption: {
    fontSize: 13,
    color: COLORS.text,
    paddingHorizontal: 12,
    paddingTop: 4,
  },
  captionAuthor: {
    fontWeight: '600',
  },
});
