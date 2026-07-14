export interface Photo {
  id: string;
  url: string;
  blurHash: string | null;
  width: number;
  height: number;
  description: string;
  authorName: string;
  authorUsername: string;
  authorAvatar: string;
  likes: number;
}
