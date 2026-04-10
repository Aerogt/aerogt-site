import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  const scrollToSection = (id: string) => {
    if (location.pathname !== '/') return;
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <Link to="/" className="flex items-center">
            <img
              src="/logo_fundo_branco.png"
              alt="AEROGT Logo"
              className="h-16 w-auto hover:opacity-80 transition-opacity"
            />
          </Link>

          <nav className="hidden md:flex items-center space-x-8">
            <Link
              to="/"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              HOME
            </Link>
            <Link
              to="/machining"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              PRECISION MACHINING
            </Link>
            <Link
              to="/tooling"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              AVIATION TOOLING
            </Link>
            <Link
              to="/gse"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              GSE
            </Link>
            <Link
              to="/maintenance"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              TOOLING REPAIRS
            </Link>
            <Link
              to="/ata100"
              className="text-gray-700 hover:text-[#E31E24] transition-colors text-sm font-medium tracking-wide"
            >
              ATA 100
            </Link>
            <a
              href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I'd%20like%20to%20request%20a%20quote"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#E31E24] hover:bg-[#C11A1F] text-white px-6 py-2.5 text-sm font-semibold tracking-wide transition-all hover:shadow-lg hover:shadow-red-500/30"
            >
              REQUEST QUOTE
            </a>
          </nav>

          <button
            className="md:hidden text-gray-700 hover:text-[#E31E24]"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {mobileMenuOpen && (
        <div className="md:hidden border-t border-gray-200 bg-white">
          <div className="px-4 py-4 space-y-3">
            <Link
              to="/"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              HOME
            </Link>
            <Link
              to="/machining"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              PRECISION MACHINING
            </Link>
            <Link
              to="/tooling"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              AVIATION TOOLING
            </Link>
            <Link
              to="/gse"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              GSE
            </Link>
            <Link
              to="/maintenance"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              TOOLING REPAIRS
            </Link>
            <Link
              to="/ata100"
              className="block w-full text-left text-gray-700 hover:text-[#E31E24] py-2 text-sm font-medium tracking-wide"
              onClick={() => setMobileMenuOpen(false)}
            >
              ATA 100
            </Link>
            <a
              href="https://wa.me/5531999891162?text=Hello%20AEROGT,%20I'd%20like%20to%20request%20a%20quote"
              target="_blank"
              rel="noopener noreferrer"
              className="block w-full bg-[#E31E24] hover:bg-[#C11A1F] text-white px-6 py-2.5 text-sm font-semibold tracking-wide text-center"
            >
              REQUEST QUOTE
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
