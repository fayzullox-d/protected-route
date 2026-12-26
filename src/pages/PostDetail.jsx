/** @format */

import PostCard from "../components/PostCard";

export default function PostDetail({
  post,
  relatedPosts,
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
          className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
        >
          ← Back to Posts
        </button>
      </main>
    );
  }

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
          <span className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-600">
            {post.category}
          </span>
          <span className="font-medium text-slate-700">{post.author}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500">{post.date}</span>
          <span className="text-slate-400">•</span>
          <span className="text-slate-500">{post.readTime}</span>
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl">
          {post.title}
        </h1>

        <div className="my-8 overflow-hidden rounded-2xl border border-slate-200 bg-slate-100 shadow-sm">
          <img
            src={post.image}
            alt={post.title}
            className="max-h-[460px] w-full object-cover"
          />
        </div>

        <p className="mb-6 text-lg font-medium leading-relaxed text-slate-700">
          {post.excerpt}
        </p>

        <div className="space-y-5 text-base leading-8 text-slate-600">
          {post.content.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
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
