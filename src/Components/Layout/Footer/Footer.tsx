
import Logo from "../../../assets/Logo.png";

const footerColumns = [
  {
    title: "Product",
    links: ["Features", "API Platform", "Pricing", "Enterprise"],
  },
  {
    title: "Use Cases",
    links: [
      "API Development",
      "API Testing",
      "API Monitoring",
      "Collaboration",
    ],
  },
  {
    title: "Resources",
    links: ["Blog", "Learning Center", "Documentation", "Community"],
  },
  {
    title: "Company",
    links: ["About Us", "Careers", "Press", "Contact Us"],
  },
];

const socialLinks = [
  {
    name: "Twitter",
    href: "https://twitter.com",
    icon: (
      <path d="M18.9 2H22l-6.8 7.8L23.2 22h-6.3l-4.9-7.3L5.6 22H2.4l7.3-8.4L1.9 2h6.5l4.4 6.7L18.9 2Zm-1.1 18h1.7L7.3 3.9H5.5L17.8 20Z" />
    ),
  },
  {
    name: "LinkedIn",
    href: "https://linkedin.com",
    icon: (
      <path d="M5.2 3a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4ZM3.3 9h3.8v12H3.3V9Zm6.1 0H13v1.6h.1A4 4 0 0 1 16.7 8c3.9 0 4.6 2.5 4.6 5.7V21h-3.8v-6.5c0-1.5 0-3.4-2.1-3.4s-2.4 1.6-2.4 3.3V21H9.4V9Z" />
    ),
  },
  {
    name: "YouTube",
    href: "https://youtube.com",
    icon: (
      <path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8ZM9.6 15.6V8.4l6.3 3.6-6.3 3.6Z" />
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <path d="M12 .8a11.2 11.2 0 0 0-3.5 21.8c.6.1.8-.3.8-.6v-2.2c-3.1.7-3.8-1.3-3.8-1.3-.5-1.2-1.2-1.5-1.2-1.5-1-.7.1-.7.1-.7 1.1.1 1.7 1.1 1.7 1.1 1 .1.8 2.3 3.8 1.6.1-.7.4-1.2.7-1.5-2.5-.3-5.1-1.2-5.1-5.5 0-1.2.4-2.2 1.1-3-.1-.3-.5-1.5.1-3.1 0 0 .9-.3 3.1 1.1a10.8 10.8 0 0 1 5.7 0c2.2-1.4 3.1-1.1 3.1-1.1.6 1.6.2 2.8.1 3.1.7.8 1.1 1.8 1.1 3 0 4.3-2.6 5.2-5.1 5.5.4.3.8 1 .8 2v3c0 .3.2.7.8.6A11.2 11.2 0 0 0 12 .8Z" />
    ),
  },
];

export default function Footer() {
  return (
    <footer className="w-full bg-white">
      <div className="mx-auto max-w-[1416px] px-5 pb-7 pt-8 sm:px-8 lg:px-0">

        {/* Main Footer */}
        <div className="grid grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3 lg:grid-cols-[1.7fr_0.85fr_0.95fr_0.95fr_0.9fr] lg:gap-x-8">

          {/* Brand Section */}
          <div className="col-span-2 md:col-span-1">
            <a href="/" className="inline-flex items-center gap-2">
              <img
                src={Logo}
                alt="TryLity Logo"
                className="h-10 w-auto object-contain"
              />

              <span className="text-[24px] font-bold text-violet-800">
                TryLity
              </span>
            </a>

            <p className="mt-3 max-w-[270px] text-[16px] leading-[26px] text-[#454545]">
              The modern API communication
              platform. Design, build, test,
              and scale APIs with ease.
            </p>

            {/* Social Icons */}
            <div className="mt-4 flex items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-[#f5f5f7] text-[#171717] transition hover:bg-[#ece8ff] hover:text-violet-700"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-[19px] w-[19px]"
                    fill="currentColor"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    {social.icon}
                  </svg>
                </a>
              ))}
            </div>
          </div>

          {/* Footer Link Columns */}
          {footerColumns.map((column) => (
            <div key={column.title}>
              <h3 className="mb-[17px] text-[14px] font-bold text-[#171717]">
                {column.title}
              </h3>

              <ul className="space-y-[15px]">
                {column.links.map((link) => (
                  <li key={link}>
                    <a
                      href={`#${link.toLowerCase().replaceAll(" ", "-")}`}
                      className="text-[14px] text-[#454545] transition hover:text-violet-700"
                    >
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Copyright Section */}
        <div className="mt-[42px] flex flex-col gap-5 text-[14px] text-[#555555] md:flex-row md:items-center md:gap-0">
          <p className="shrink-0">
            © 2024 TryLity. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-8 md:ml-[175px]">
            <a href="#privacy" className="transition hover:text-violet-700">
              Privacy Policy
            </a>

            <a href="#terms" className="transition hover:text-violet-700">
              Terms of Use
            </a>

            <a href="#cookies" className="transition hover:text-violet-700">
              Cookie Policy
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
