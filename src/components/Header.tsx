import { useState } from "react";
import { Menu, X } from "lucide-react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { href: "#inicio", label: "Inicio" },
    { href: "#para-quien", label: "¿Para quién?" },
    { href: "#por-que", label: "¿Por qué elegirnos?" },
    { href: "#metodologia", label: "Metodología" },
    { href: "#planes", label: "Planes" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(195_80%_94%/0.95)] backdrop-blur-sm border-b border-[hsl(189_50%_70%)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a href="#inicio" className="block">
            <img
              src="/logo.webp"
              alt="Academia M.O."
              className="h-20 w-auto object-contain"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[hsl(240_92%_19%/0.8)] hover:text-[hsl(199_100%_36%)] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/51994237337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium bg-[hsl(199_100%_36%)] hover:bg-[hsl(189_100%_42%)] text-white transition-colors"
            >
              Contáctanos
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[hsl(240_92%_19%)]"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMenuOpen(false)}
                className="text-[hsl(240_92%_19%/0.8)] hover:text-[hsl(199_100%_36%)] transition-colors font-medium text-left"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/51994237337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium bg-[hsl(199_100%_36%)] hover:bg-[hsl(189_100%_42%)] text-white transition-colors w-full"
            >
              Contáctanos
            </a>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;
