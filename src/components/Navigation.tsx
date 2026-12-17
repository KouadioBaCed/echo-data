import { ArrowRight, Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import ThemeToggle from './ThemeToggle';

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const scrollToSection = (id: string) => {
    // Si on est sur la page d'accueil, scroll direct
    if (location.pathname === '/') {
      const element = document.getElementById(id);
      element?.scrollIntoView({ behavior: 'smooth' });
    } else {
      // Sinon, naviguer vers la page d'accueil puis scroller
      navigate('/');
      setTimeout(() => {
        const element = document.getElementById(id);
        element?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
    setIsOpen(false);
  };

  return (
    <nav className="fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 rounded-2xl border border-brand-line/80 dark:border-white/10 bg-brand-card/75 dark:bg-deep/60 backdrop-blur-xl shadow-[0_10px_40px_-15px_rgba(8,13,28,0.6)]">
        <div className="flex justify-between items-center h-16 sm:h-[4.5rem]">
          <Link to="/" className="flex items-center group py-2">
            <img
              src="/logos/echodata-nav@2x.png"
              srcSet="/logos/echodata-nav@2x.png 2x, /logos/echodata-nav@3x.png 3x"
              width={217}
              height={44}
              alt="EchoData Logo"
              className="h-9 sm:h-11 w-auto select-none drop-shadow-[0_1px_1.5px_rgba(8,13,28,0.45)] dark:drop-shadow-none group-hover:opacity-90 transition-opacity duration-300"
            />
          </Link>

          <div className="hidden md:flex items-center space-x-2">
            <button
              onClick={() => scrollToSection('accueil')}
              className="text-brand-muted hover:text-brand-fg transition-all duration-300 px-4 py-2 rounded-lg hover:bg-brand-fg/5 font-semibold text-sm tracking-wide"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('formation')}
              className="text-brand-muted hover:text-brand-fg transition-all duration-300 px-4 py-2 rounded-lg hover:bg-brand-fg/5 font-semibold text-sm tracking-wide"
            >
              Formation
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="text-brand-muted hover:text-brand-fg transition-all duration-300 px-4 py-2 rounded-lg hover:bg-brand-fg/5 font-semibold text-sm tracking-wide"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="btn-brand px-5 py-2.5 text-sm ml-2 inline-flex items-center gap-1.5 shadow-[0_0_20px_rgba(0,229,255,0.35)]"
            >
              Contact
              <ArrowRight size={16} />
            </button>
            <ThemeToggle className="ml-2 border-transparent" />
          </div>

          <div className="md:hidden flex items-center gap-2">
          <ThemeToggle />
          <button
            className="md:hidden text-brand-light p-2 rounded-lg hover:bg-white/5" aria-label="Menu"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden max-w-6xl mx-auto mt-2 rounded-2xl bg-brand-card/95 dark:bg-deep/95 backdrop-blur-xl border border-brand-line dark:border-white/10 shadow-xl">
          <div className="px-4 py-4 space-y-3">
            <button
              onClick={() => scrollToSection('accueil')}
              className="block w-full text-left text-brand-light hover:text-brand-accent py-2 font-semibold"
            >
              Accueil
            </button>
            <button
              onClick={() => scrollToSection('formation')}
              className="block w-full text-left text-brand-light hover:text-brand-accent py-2 font-semibold"
            >
              Formation
            </button>
            <button
              onClick={() => scrollToSection('services')}
              className="block w-full text-left text-brand-light hover:text-brand-accent py-2 font-semibold"
            >
              Services
            </button>
            <button
              onClick={() => scrollToSection('contact')}
              className="block w-full text-left btn-brand px-6 py-2.5"
            >
              Contact
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
