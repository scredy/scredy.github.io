// Picks a real photo when one has been added to public/images/photos/,
// otherwise falls back to the current demo image. Drop a file named
// e.g. `hero-harvest.jpg` into that folder and the site uses it on the next build.
import fs from 'node:fs';
import path from 'node:path';

const dir = path.join(process.cwd(), 'public', 'images', 'photos');
const exts = ['webp', 'jpg', 'jpeg', 'png'];

export function photo(name: string, fallback: string): string {
  for (const ext of exts) {
    if (fs.existsSync(path.join(dir, `${name}.${ext}`))) return `/images/photos/${name}.${ext}`;
  }
  return fallback;
}
