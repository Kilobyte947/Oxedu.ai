const navLinks = [
  { label: "Dashboard", href: "#" },
  { label: "Features", href: "#programs" },
  { label: "Pricing", href: "#pricing" },
];

const Navbar = () => {
  return (
    <nav className="sticky top-10 z-50 py-3 border-b border-neutral-700/80 bg-black/60 backdrop-blur-lg">
      <div className="container mx-auto flex items-center justify-between relative px-4 py-4 text-sm">
        <div className="flex items-center shrink-0 gap-3">
          <span className="text-xl font-bold tracking-tight text-white">
            Oxedu
          </span>
        </div>

        <div className="items-center gap-10">
          <ul className="hidden items-center gap-8 text-neutral-300 md:flex ml-14 space-x-12">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="transition hover:text-white hover:underline hover:underline-offset-4"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <button className="rounded-full border border-white px-5 py-2 font-medium text-white transition hover:border-purple-300 hover:text-white">
            Sign up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
