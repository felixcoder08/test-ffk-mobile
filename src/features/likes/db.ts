import { openDatabaseSync } from 'expo-sqlite';

const db = openDatabaseSync('likes.db');

db.execSync(`
  CREATE TABLE IF NOT EXISTS likes (
    username TEXT NOT NULL,
    photo_id TEXT NOT NULL,
    PRIMARY KEY (username, photo_id)
  );
`);

export function getLikedPhotoIds(username: string): string[] {
  const rows = db.getAllSync<{ photo_id: string }>(
    'SELECT photo_id FROM likes WHERE username = ?',
    [username],
  );
  return rows.map((row) => row.photo_id);
}

export function addLike(username: string, photoId: string): void {
  db.runSync(
    'INSERT OR IGNORE INTO likes (username, photo_id) VALUES (?, ?)',
    [username, photoId],
  );
}

export function removeLike(username: string, photoId: string): void {
  db.runSync('DELETE FROM likes WHERE username = ? AND photo_id = ?', [
    username,
    photoId,
  ]);
}
