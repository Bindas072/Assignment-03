import { Link } from "react-router-dom";
import { Search } from "lucide-react";
import { navLinks } from "./NavLink";

interface MobileMenuProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function MobileMenu({
  isOpen,
  onClose,
}: MobileMenuProps) {
  if (!isOpen) return null;

  return (
    <nav className="space-y-3 border-t border-gray-200 bg-white px-4 py-4 xl:hidden">

      <div className="relative">
        <input
          type="search"
          placeholder="Search blog..."
          aria-label="Search blog"
          className="w-full rounded-lg border border-gray-300 py-2 pr-10 pl-3 text-sm"
        />

        <Search
          size={20}
          className="absolute top-1/2 right-3 -translate-y-1/2 text-gray-600"
        />
      </div>

      {navLinks.map((item) => (
        <Link
          key={item.label}
          to={item.href}
          onClick={onClose}
          className="block rounded-lg px-3 py-2 text-sm font-medium text-gray-800 hover:bg-purple-50 hover:text-[#5032d4]"
        >
          {item.label}
        </Link>
      ))}

      <button
        type="button"
        className="w-full rounded-lg bg-[#5032d4] px-5 py-3 text-sm font-semibold text-white"
      >
        Subscribe
      </button>

    </nav>
  );
}