/** @format */

export default function PostCard({ post, onSelectPost }) {
  return (
    <article
      onClick={() => onSelectPost(post.id)}
      className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200/90 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-200 hover:shadow-md"
    >
      <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
        <img
          src={post.image}
          alt={post.title}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
        />
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-3 flex items-center justify-between gap-2 text-xs">
          <span className="rounded-full bg-indigo-50 px-2.5 py-1 font-medium text-indigo-600">
            {post.category}
          </span>
          <span className="text-slate-400">{post.date}</span>
        </div>

        <h3 className="text-lg font-bold text-slate-900 transition group-hover:text-indigo-600">
          {post.title}
        </h3>

        <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-slate-500">
          {post.excerpt}
        </p>

        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs font-medium text-slate-600">
          <span>{post.author}</span>
          <span className="text-indigo-600">Read More →</span>
        </div>
      </div>
    </article>
  );
}
