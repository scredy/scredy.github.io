// Blog posts are Markdown files in src/content/blog/.
type Frontmatter = { title: string; description: string; date: string; category: string; image?: string; draft?: boolean };
type Mod = { frontmatter: Frontmatter; Content: any };
const mods = import.meta.glob<Mod>('../content/blog/*.md', { eager: true });

export const posts = Object.entries(mods)
  .map(([path, m]) => ({ slug: path.split('/').pop()!.replace(/\.md$/, ''), ...m.frontmatter, Content: m.Content }))
  .filter((p) => !p.draft)
  .sort((a, b) => +new Date(b.date) - +new Date(a.date));

export const categoriesOfPosts = [...new Set(posts.map((p) => p.category))];
export const fmtDate = (d: string) => new Date(d).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
