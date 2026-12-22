import { Search } from "lucide-react";

export default function HeaderButtons() {
  return (
    <div className="hidden shrink-0 items-center gap-4 xl:flex">

      <div className="relative">
        <input
          type="search"
          placeholder="Search blog..."
          aria-label="Search blog"
          className="w-44 rounded-lg border border-gray-200 bg-white py-2.5 pr-10 pl-3 text-sm text-gray-800 outline-none placeholder:text-gray-400 focus:border-[#5032d4] 2xl:w-56"
        />

        <Search
          size={20}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600"
        />
      </div>

      <button
        type="button"
        className="rounded-lg bg-[#5032d4] px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#4024b8]"
      >
        Subscribe
      </button>

    </div>
  );
}