import { FileText } from "lucide-react";
import type { Post } from "../../../../api/posts/posts.types";
import type { User } from "../../../../api/users/users.types";
import placeholderStyles from "../Placeholder";
interface BlogListProps {
  posts: Post[];
  users: User[];
}



export default function BlogList({ posts, users }: BlogListProps) {
  if (posts.length === 0) {
    return (
      <p className="py-10 text-center text-gray-500">
        No posts available.
      </p>
    );
  }

  return (
    <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {posts.slice(0, 6).map((post, index) => {
        const author = users.find(
          (user) => user.id === post.userId
        );

        return (
          <article
            key={post.id}
            className="flex w-80  min-w-0 flex-col overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
          >
            {/* Decorative placeholder */}
            <div
              aria-hidden="true"
              className={`flex aspect-[16/9] items-center justify-center bg-gradient-to-br ${
                placeholderStyles[index % placeholderStyles.length]
              }`}
            >
              <div className="rounded-2xl bg-white/20 p-4">
                <FileText className="h-9 w-9" strokeWidth={1.5} />
              </div>
            </div>

            {/* Actual API data */}
            <div className="flex flex-1 flex-col p-5">
              <h2 className="mb-3 line-clamp-2 text-lg font-bold leading-7 text-gray-900">
                {post.title}
              </h2>

              <p className="mb-4 line-clamp-3 text-sm leading-6 text-gray-600">
                {post.body}
              </p>

              <p className="mt-auto border-t border-gray-100 pt-3 text-xs text-gray-500">
                By {author?.name ?? "Unknown Author"}
              </p>
            </div>
          </article>
        );
      })}
    </section>
  );
}