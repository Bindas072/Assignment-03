import NavItem from "./NavItem";
import { navLinks } from "./NavLink";

export default function Navigation() {
  return (
    <nav className="hidden items-center gap-5 xl:flex 2xl:gap-24">
      {navLinks.map((item) => (
        <NavItem
          key={item.label}
          label={item.label}
          href={item.href}
          dropdown={item.dropdown}
        />
      ))}
    </nav>
  );
}