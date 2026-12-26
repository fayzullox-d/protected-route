/** @format */

import heroIllustration from "../assets/Hero illustration.png";
import overlayFast from "../assets/Overlay.png";
import overlaySecure from "../assets/Overlay-1.png";
import overlayEasy from "../assets/Overlay-2.png";
import PostCard from "../components/PostCard";

const features = [
  {
    title: "Fast",
    description:
      "Lightning-fast performance with modern architecture and instant page transitions.",
    icon: overlayFast,
  },
  {
    title: "Secure",
    description:
      "Your content is protected with industry-standard security and reliable backups.",
    icon: overlaySecure,
  },
  {
    title: "Easy to Manage",
    description:
      "Clean editing flow, categories, and publishing tools built for creators.",
    icon: overlayEasy,
  },
];

export default function Home({ posts, onNavigate, onSelectPost }) {
  const latestPosts = posts.slice(0, 3);

  return (
    <main className="mx-auto max-w-6xl px-4 sm:px-6">
      {/* Hero */}
      <section className="grid items-center gap-10 py-14 md:grid-cols-2 md:py-20">
        <div className="space-y-6">
          <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl lg:text-6xl">
            Create, Read, <span className="text-indigo-600">Inspire.</span>
          </h1>
          <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Discover stories written by amazing people. Share your knowledge and
            inspire others with your unique perspective.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => onNavigate("posts")}
              className="rounded-xl bg-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
            >
              Explore Posts →
            </button>
            <button
              type="button"
              onClick={() => onNavigate("posts")}
              className="rounded-xl border border-slate-300 bg-white px-6 py-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-50"
            >
              Get Started
            </button>
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-slate-50 p-3 shadow-sm">
          <img
            src={heroIllustration}
            alt="Blogify illustration"
            className="h-full w-full rounded-xl object-cover"
          />
        </div>
      </section>

      {/* Why Choose Blogify */}
      <section className="py-12">
        <div className="mb-10 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Why Choose Blogify?
          </h2>
          <p className="mt-2 text-sm text-slate-500 sm:text-base">
            Built with modern technologies and best practices to provide the
            best blogging experience.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((item) => (
            <div
              key={item.title}
              className="rounded-2xl border border-slate-200/90 bg-white p-6 text-center shadow-sm"
            >
              <img
                src={item.icon}
                alt={item.title}
                className="mx-auto mb-4 h-12 w-12 rounded-xl object-cover"
              />
              <h3 className="text-lg font-bold text-slate-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Latest Posts */}
      <section className="py-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Latest Posts
          </h2>
          <button
            type="button"
            onClick={() => onNavigate("posts")}
            className="text-sm font-semibold text-indigo-600 hover:text-indigo-700"
          >
            View All →
          </button>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {latestPosts.map((post) => (
            <PostCard key={post.id} post={post} onSelectPost={onSelectPost} />
          ))}
        </div>
      </section>
    </main>
  );
}
