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
    <header className="fixed top-0 left-0 right-0 z-50 bg-[hsl(210_40%_98%/0.95)] backdrop-blur-sm border-b border-[hsl(212_26%_83%)]">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <a
            href="#inicio"
            className="text-2xl font-bold text-[hsl(200_98%_39%)]"
          >
            Academia M.O.
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-[hsl(222_47%_11%/0.8)] hover:text-[hsl(200_98%_39%)] transition-colors font-medium"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/51994237337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium bg-[hsl(200_98%_39%)] hover:bg-[hsl(200_98%_39%/0.9)] text-[hsl(204_100%_97%)] transition-colors"
            >
              Contáctanos
            </a>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden text-[hsl(222_47%_11%)]"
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
                className="text-[hsl(222_47%_11%/0.8)] hover:text-[hsl(200_98%_39%)] transition-colors font-medium text-left"
              >
                {link.label}
              </a>
            ))}
            <a
              href="https://wa.me/51994237337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-4 py-2 rounded-md font-medium bg-[hsl(200_98%_39%)] hover:bg-[hsl(200_98%_39%/0.9)] text-[hsl(204_100%_97%)] transition-colors w-full"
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
