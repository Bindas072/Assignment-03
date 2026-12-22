import { useState } from "react";
import Logo from "./Logo";
import Navigation from "./Navigation";
import HeaderButtons from "./HeadButtons";
import MobileMenu from "./MobileMenu";
import { Menu, X } from "lucide-react";

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  const handleMenuToggle = () => {
    setIsOpen((prev) => !prev);
  };

  const handleMenuClose = () => {
    setIsOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-[1600px] items-center justify-between gap-4 px-4 py-4 lg:px-8">

        <Logo />

        <Navigation />

        <HeaderButtons />

        <button
          type="button"
          onClick={handleMenuToggle}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 xl:hidden"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

      </div>

      <MobileMenu
        isOpen={isOpen}
        onClose={handleMenuClose}
      />
    </header>
  );
}