import { useEffect } from "react";
import { ArrowLeft, Clock } from "lucide-react";

import { useLanguage } from "../../context/LanguageContext";
import { getPost, posts, type Post } from "../../lib/blog";
import type { Route } from "../../lib/useRoute";
import { Container } from "../layout/Container";
import { Section } from "../layout/Section";
import { TerminalWindow } from "../ui/TerminalWindow";

function formatDate(date: string, lang: string) {
  return new Date(date).toLocaleDateString(lang === "hu" ? "hu-HU" : "en-GB", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

function useDocumentTitle(title: string) {
  useEffect(() => {
    const previous = document.title;
    document.title = title;
    return () => {
      document.title = previous;
    };
  }, [title]);
}

function PostMeta({ post }: { post: Post }) {
  const { lang, t } = useLanguage();
  return (
    <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[var(--subtext)]">
      <time dateTime={post.date}>{formatDate(post.date, lang)}</time>
      <span className="inline-flex items-center gap-1">
        <Clock className="h-3.5 w-3.5" />
        {post.readingMinutes} {t.blog.minRead}
      </span>
      <span className="rounded-full border border-white/10 px-2 py-0.5 font-semibold uppercase tracking-wider text-[var(--accent)]">
        {post.lang}
      </span>
    </div>
  );
}

function PostList() {
  const { t } = useLanguage();
  const b = t.blog;
  useDocumentTitle(`${b.heading} | ${t.navbar.brandText}`);

  return (
    <Section id="blog" eyebrow={b.eyebrow} title={b.heading} description={b.description}>
      {posts.length === 0 ? (
        <p className="text-[var(--subtext)]">{b.empty}</p>
      ) : (
        <div className="grid gap-5 md:grid-cols-2">
          {posts.map((post) => (
            <a
              key={post.slug}
              href={`#/blog/${post.slug}`}
              className="panel group flex flex-col gap-3 p-6 transition-colors hover:border-[var(--accent)]"
            >
              <PostMeta post={post} />
              <h3 className="text-xl font-semibold text-white transition-colors group-hover:text-[var(--accent)]">
                {post.title}
              </h3>
              {post.description ? (
                <p className="text-sm leading-6 text-[var(--subtext)]">{post.description}</p>
              ) : null}
              <div className="mt-auto flex flex-wrap gap-2 pt-2">
                {post.tags.map((tag) => (
                  <span key={tag} className="chip">
                    {tag}
                  </span>
                ))}
              </div>
            </a>
          ))}
        </div>
      )}
    </Section>
  );
}

function PostView({ slug }: { slug: string }) {
  const { t } = useLanguage();
  const b = t.blog;
  const post = getPost(slug);
  useDocumentTitle(`${post?.title ?? b.notFoundTitle} | ${t.navbar.brandText}`);

  return (
    <section className="py-12 sm:py-16">
      <Container>
        <a
          href="#/blog"
          className="mb-6 inline-flex items-center gap-2 text-sm text-[var(--subtext)] transition-colors hover:text-[var(--accent)]"
        >
          <ArrowLeft className="h-4 w-4" />
          {b.back}
        </a>

        <div className="mx-auto max-w-3xl">
          <TerminalWindow title={`~/blog/${slug}.md`}>
            {post ? (
              <article lang={post.lang}>
                <h1 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                  {post.title}
                </h1>
                <div className="mt-3">
                  <PostMeta post={post} />
                </div>
                {post.tags.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {post.tags.map((tag) => (
                      <span key={tag} className="chip">
                        {tag}
                      </span>
                    ))}
                  </div>
                ) : null}
                <div
                  className="blog-content mt-8"
                  // Post content is authored in this repository, not user-submitted.
                  dangerouslySetInnerHTML={{ __html: post.html }}
                />
              </article>
            ) : (
              <div>
                <h1 className="text-2xl font-semibold text-white">{b.notFoundTitle}</h1>
                <p className="mt-3 text-[var(--subtext)]">{b.notFoundText}</p>
              </div>
            )}
          </TerminalWindow>
        </div>
      </Container>
    </section>
  );
}

export function BlogPage({ route }: { route: Exclude<Route, { name: "home" }> }) {
  return route.name === "post" ? <PostView slug={route.slug} /> : <PostList />;
}
