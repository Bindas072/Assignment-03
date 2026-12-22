
import { Link } from "react-router-dom";
import { useAppSelector } from "../../../../Store/hooks";
import { NewsletterForm } from "./Newsletter";

const topics = [
  { name: "API Design", count: 124 },
  { name: "Engineering", count: 98 },
  { name: "Tutorials", count: 86 },
  { name: "Culture", count: 42 },
  { name: "Product", count: 36 },
  { name: "Announcements", count: 28 },
];

const placeholderStyles = [
  "from-violet-200 to-indigo-100 text-violet-600",
  "from-slate-800 to-slate-600 text-slate-200",
  "from-emerald-200 to-teal-100 text-emerald-700",
  "from-amber-200 to-orange-100 text-orange-700",
  "from-sky-200 to-blue-100 text-blue-700",
  "from-rose-200 to-pink-100 text-rose-700",
];

export default function BlogSidebar() {
  const { posts } = useAppSelector((state) => state.posts);

  return (
    <aside className="flex flex-col gap-4">

      {/* Newsletter */}
      <section className="rounded-xl border border-gray-100 bg-[#faf9ff] p-5 shadow-sm">
        <h2 className="mb-2 text-lg font-bold text-[#15182b]">
          Stay in the loop
        </h2>

        <p className="mb-4 text-sm leading-6 text-gray-600">
          Get the latest API news and insights delivered to your inbox.
        </p>

        <NewsletterForm vertical />
      </section>

      {/* Topics */}
      <section className="rounded-xl border border-gray-100 bg-[#faf9ff] p-5 shadow-sm">
        <h2 className="mb-3 text-xl font-bold text-[#15182b]">
          Topics
        </h2>

        <ul className="flex flex-col gap-3">
          {topics.map((topic) => (
            <li
              key={topic.name}
              className="flex items-center justify-between text-sm"
            >
              <span className="text-gray-700">
                {topic.name}
              </span>

              <span className="text-gray-500">
                ({topic.count})
              </span>
            </li>
          ))}
        </ul>

        <Link
          to="/blog"
          className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#5032d4] hover:underline"
        >
          View all topics
          <span>→</span>
        </Link>
      </section>

      {/* Popular Posts */}
      <section className="rounded-xl border border-gray-100 bg-[#faf9ff] p-5 shadow-sm">
        <h2 className="mb-5 text-xl font-bold text-[#15182b]">
          Popular Posts
        </h2>

        {posts.length === 0 ? (
          <p className="text-sm text-gray-500">
            No posts available yet.
          </p>
        ) : (
          <ul className="flex flex-col gap-5">
            {posts.slice(0, 5).map((post, index) => (
              <li key={post.id}>
                <Link
                  to={`/blog/${post.id}`}
                  className="group flex items-center gap-3"
                >
                  {/* Placeholder Thumbnail */}
                  <div
                    className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-gradient-to-br ${
                      placeholderStyles[
                        index % placeholderStyles.length
                      ]
                    }`}
                  >
                    <span className="text-sm font-bold">
                      {post.title?.charAt(0) || "P"}
                    </span>
                  </div>

                  {/* Post Details */}
                  <div className="min-w-0">
                    <h3 className="line-clamp-2 text-xs font-semibold leading-4 text-[#15182b] group-hover:text-[#5032d4]">
                      {post.title}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {post.readTime || "5 min read"}
                    </p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </section>

    </aside>
  );
}
