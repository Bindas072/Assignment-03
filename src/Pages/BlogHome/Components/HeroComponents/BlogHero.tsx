import { Link } from "react-router-dom";
import type { Post } from "../../../../api/posts/posts.types";
import featuredBlog from "../../../../assets/Futured.png";

interface BlogHeroProps {
  post?: Post;
}

export default function BlogHero({ post }: BlogHeroProps) {
  return (
    <section className="mx-auto w-full max-w-[1440px] px-4 py-6 sm:px-6 md:px-8 lg:pl-5 lg:pr-1 lg:py-10">
      <div className="grid grid-cols-1 justify-between items-center gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-6 lg:gap-8 ">

        {/* Left Content */}
        <div className="flex min-w-0 flex-col items-start">
          <span className="mb-3 text-xl font-bold uppercase tracking-wide text-[#5032d4] sm:text-sm">
            Featured
          </span>

          <h1 className="mb-3 text-2xl font-bold leading-tight text-[#15182b] sm:text-3xl lg:text-4xl xl:text-5xl">
            How to Build Better APIs, Together with Your Team
          </h1>

          <p className="mb-5 text-sm leading-relaxed text-gray-600 lg:text-base">
            Discover practices and tools that help teams design,
            build, test, and ship APIs faster and more efficiently.
          </p>

          <Link
            to="/blog/1"
            className="inline-flex items-center justify-center rounded-md bg-[#5032d4] px-8 py-4 text-sm font-semibold text-white transition-colors hover:bg-[#4024b8]"
          >
            Read the full story
          </Link>
        </div>

        {/* Right Featured Image */}
        <div className="min-w-0 w-full overflow-hidden rounded-xl">
          <img
            src={featuredBlog}
            alt="Featured blog illustration"
            className="block h-auto w-full"
          />
        </div>
        
      </div>
    </section>

  );
}