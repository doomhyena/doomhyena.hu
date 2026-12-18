import { marked } from "marked";

export type PostLang = "hu" | "en";

export interface Post {
  slug: string;
  title: string;
  /** ISO date (YYYY-MM-DD) */
  date: string;
  description: string;
  tags: string[];
  lang: PostLang;
  html: string;
  readingMinutes: number;
}

const files = import.meta.glob("../content/blog/*.md", {
  query: "?raw",
  import: "default",
  eager: true,
}) as Record<string, string>;

function parseFrontmatter(raw: string): { data: Record<string, string>; body: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/);
  if (!match) return { data: {}, body: raw };

  const data: Record<string, string> = {};
  for (const line of match[1].split(/\r?\n/)) {
    const idx = line.indexOf(":");
    if (idx < 1) continue;
    const key = line.slice(0, idx).trim();
    const value = line
      .slice(idx + 1)
      .trim()
      .replace(/^["']|["']$/g, "");
    data[key] = value;
  }
  return { data, body: match[2] };
}

function parseTags(value: string | undefined): string[] {
  if (!value) return [];
  return value
    .replace(/^\[|\]$/g, "")
    .split(",")
    .map((tag) => tag.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function loadPosts(): Post[] {
  const posts: Post[] = [];

  for (const [path, raw] of Object.entries(files)) {
    const slug = path.split("/").pop()!.replace(/\.md$/, "");
    const { data, body } = parseFrontmatter(raw);

    if (data.draft === "true" && import.meta.env.PROD) continue;

    const words = body.trim().split(/\s+/).length;

    posts.push({
      slug,
      title: data.title || slug,
      date: data.date || "1970-01-01",
      description: data.description || "",
      tags: parseTags(data.tags),
      lang: data.lang === "en" ? "en" : "hu",
      html: marked.parse(body, { async: false }),
      readingMinutes: Math.max(1, Math.ceil(words / 200)),
    });
  }

  return posts.sort((a, b) => b.date.localeCompare(a.date));
}

export const posts: Post[] = loadPosts();

export function getPost(slug: string): Post | undefined {
  return posts.find((post) => post.slug === slug);
}
