/** @format */

import PostCard from "../components/PostCard";

export default function PostDetail({
  post,
  relatedPosts = [],
  onBack,
  onSelectPost,
}) {
  if (!post) {
    return (
      <main className="mx-auto max-w-4xl px-4 py-16 text-center">
        <p className="text-slate-600">Post not found.</p>
        <button
          type="button"
          onClick={onBack}
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          ← Back to Posts
        </button>
      </main>
    );
  }

  const paragraphs = Array.isArray(post.content) ? post.content : [];
  const sections = Array.isArray(post.sections) ? post.sections : [];

  return (
    <main className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <button
        type="button"
        onClick={onBack}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-semibold text-slate-600 transition hover:text-indigo-600"
      >
        ← Back to Posts
      </button>

      <article>
        <div className="mb-4 flex flex-wrap items-center gap-3 text-xs sm:text-sm">
          <span className="rounded-full bg-indigo-600 px-3 py-1 font-semibold text-white">
            {post.category}
          </span>
          <span className="font-medium text-slate-700">{post.author}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500">{post.date}</span>
          {post.readTime && (
            <>
              <span className="text-slate-400">•</span>
              <span className="text-slate-500">{post.readTime}</span>
            </>
          )}
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {post.title}
        </h1>

        {post.image && (
          <div className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
            <img
              src={post.image}
              alt={post.title}
              className="max-h-[460px] w-full object-cover"
            />
          </div>
        )}

        {post.excerpt && (
          <p className="mb-7 text-lg font-medium leading-relaxed text-slate-700">
            {post.excerpt}
          </p>
        )}

        <div className="space-y-6 text-base leading-8 text-slate-600">
          {paragraphs.map((paragraph, index) => (
            <p key={`p-${index}`}>{paragraph}</p>
          ))}

          {sections.map((section, index) => (
            <section key={`s-${index}`} className="space-y-2 pt-2">
              <h2 className="text-2xl font-bold tracking-tight text-slate-900">
                {section.heading}
              </h2>
              <p>{section.text}</p>
            </section>
          ))}
        </div>
      </article>

      {relatedPosts.length > 0 && (
        <section className="mt-16 border-t border-slate-200 pt-10">
          <h2 className="mb-6 text-2xl font-bold text-slate-900">
            Related Posts
          </h2>
          <div className="grid gap-6 sm:grid-cols-2">
            {relatedPosts.map((item) => (
              <PostCard key={item.id} post={item} onSelectPost={onSelectPost} />
            ))}
          </div>
        </section>
      )}
    </main>
  );
}
