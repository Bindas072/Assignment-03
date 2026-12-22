const categories = [
  "Latest",
  "Popular",
  "Announcements",
  "Tutorials",
  "API Design",
  "Engineering",
];

interface BlogFilterProps {
  active: string;
  onChange: (category: string) => void;
}

export default function BlogFilter({
  active,
  onChange,
}: BlogFilterProps) {
  return (
    <nav
      aria-label="Blog categories"
      className="overflow-x-auto border-b-2 border-gray-200"
    >
      <div className="flex w-max min-w-full items-center gap-2 sm:gap-4 lg:gap-10">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={active === category}
            className={`shrink-0 cursor-pointer border-b-2 px-3 py-4 text-sm transition-colors ${
              active === category
                ? "border-[#5032d4] font-bold text-[#15182b]"
                : "border-transparent font-medium text-gray-700 hover:text-[#5032d4]"
            }`}
          >
            {category}
          </button>
        ))}
      </div>
    </nav>
  );
}