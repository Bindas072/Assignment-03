import { Link } from "react-router-dom";
import { ChevronDown } from "lucide-react";

interface NavItemProps {
  label: string;
  href: string;
  dropdown: boolean;
}

export default function NavItem({
  label,href,dropdown,}: NavItemProps) {
  return (
    <Link
      to={href}
      className="flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-black transition-colors hover:text-[#5032d4]"
    >
      {label}

      {dropdown && <ChevronDown size={16} />}
    </Link>
  );
}