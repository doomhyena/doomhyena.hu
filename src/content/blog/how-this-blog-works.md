---
title: How this blog works
date: 2026-12-17
description: A short note on how posts are written and added to the site.
tags: [blog, vite, react]
lang: en
---

Each post is a Markdown file in `src/content/blog/`. The file name becomes the URL slug, so `my-post.md` is served at `#/blog/my-post`.

## Frontmatter

Every post starts with a small block of metadata:

```md
---
title: My post
date: 2026-12-18
description: One sentence shown on the list page.
tags: [one, two]
lang: en
---
```

- `lang` is either `hu` or `en`, and each post is written in a single language.
- Add `draft: true` to hide a post from the production build while you work on it.

## Writing

Start headings at `##`, since the post title is rendered above the content. Code blocks, lists, tables, quotes and images all work as in regular Markdown.
