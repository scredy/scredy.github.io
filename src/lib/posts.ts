import { photo } from './photo';
// Blog posts are Markdown files in src/content/blog/.
type Frontmatter = { title: string; description: string; date: string; category: string; image?: string; draft?: boolean };
type Mod = { frontmatter: Frontmatter; Content: any };
const mods = import.meta.glob<Mod>('../content/blog/*.md', { eager: true });

// Real photo names (see image-prompts.md) for each post.
const blogPhotos: Record<string, string> = {
  'banana-coins-or-banana-dices': 'blog-banana-cuts',
  'preparing-for-private-label': 'blog-private-label',
  'mango-season-2026': 'blog-mango-season',
};

export const posts = Object.entries(mods)
  .map(([path, m]) => ({ slug: path.split('/').pop()!.replace(/\.md$/, ''), ...m.frontmatter, Content: m.Content }))
  .map((p) => ({ ...p, image: photo(blogPhotos[p.slug] ?? p.slug, p.image ?? '') }))
  .filter((p) => !p.draft)
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const categoriesOfPosts = [...new Set(posts.map((p) => p.category))];
export const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
