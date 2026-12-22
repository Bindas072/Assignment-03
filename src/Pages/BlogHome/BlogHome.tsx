import { useBlogHome } from "./Hooks/useBlogHome";

import BottomNewsletter from "./Components/RightComponents/BottomNewsletter";
import BlogHero from "./Components/HeroComponents/BlogHero";
import BlogFilter from "./Components/LeftComponents/BlogFilter";
import BlogList from "./Components/LeftComponents/BlogList";
import Sidebar from "./Components/RightComponents/Sidebar";

export default function BlogHome() {
  const {
    users,
    filteredPosts,
    postsLoading: loading,
    postsError: error,
    activeCategory,
    setActiveCategory,
  } = useBlogHome();

  return (
    <main className="mx-auto w-full max-w-[1416px] px-5 sm:px-8 lg:px-0">

      {/* Featured Hero */}
      <BlogHero />

      {/* Hero Slider Dots */}
      <div className="mt-4 flex items-center justify-center gap-2">
        <span className="h-1 w-6 rounded-full bg-[#5032d4]" />
        <span className="h-1 w-6 rounded-full bg-gray-200" />
        <span className="h-1 w-6 rounded-full bg-gray-200" />
        <span className="h-1 w-6 rounded-full bg-gray-200" />
      </div>

      {/* Main Blog Content */}
      <section className="py-6">

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(300px,0.85fr)] xl:gap-10">

          {/* Left Content */}
          <div className="min-w-0">

            {/* Blog Categories */}
            <BlogFilter
              active={activeCategory}
              onChange={setActiveCategory}
            />

            {/* Blog Articles */}
            <div className="mt-6">
              {loading ? (
                <p className="py-10 text-center text-gray-500">
                  Loading articles...
                </p>
              ) : error ? (
                <div className="py-10 text-center">
                  <p className="text-red-500">{error}</p>
                </div>
              ) : (
                <BlogList
                  posts={filteredPosts}
                  users={users}
                />
              )}
            </div>

          </div>

          {/* Right Sidebar */}
          <aside className="min-w-0">
            <Sidebar />
          </aside>

        </div>

        {/* Bottom Newsletter */}
        <div className="mt-8">
          <BottomNewsletter />
        </div>

      </section>
    </main>
  );
}