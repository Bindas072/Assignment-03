
import logo from "../../../assets/Logo.png";

import { Link } from "react-router-dom";

export default function Logo() {
  return (
    <Link
      to="/"
      className="flex shrink-0 items-center gap-2"
    >
      <img
        src={logo}
        alt="TryLity Logo"
        className="h-11 w-11 object-contain"
      />

      <span className="text-2xl font-bold text-[#5032d4]">
        TryLity
      </span>

      <span className="text-2xl font-medium text-[#15182b]">
        Blog
      </span>
    </Link>
  );
}