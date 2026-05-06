import { useState, useEffect } from 'react';
import { cn } from '@/lib/utils';
import { useTheme } from '@/hooks/useTheme';
import { Moon, Sun, Terminal, Menu, X } from 'lucide-react';

const navItems = [
  { label: 'Work', href: '#work' },
  { label: 'Stack', href: '#stack' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isDark, toggle } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 100);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav
        className={cn(
          'fixed top-0 left-0 right-0 z-[60] will-change-transform will-change-opacity transition-opacity transition-transform duration-200 ease-out opacity-100 translate-y-0',
          isScrolled ? 'py-3 liquid-glass' : 'py-6'
        )}
        style={{ transform: 'translateZ(0)' }}
      >
        <div className="max-w-6xl mx-auto px-6 md:px-12 flex justify-between items-center">
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2 group glass-ripple rounded-2xl p-1.5 -m-1.5"
          >
            <div className="w-9 h-9 rounded-xl bg-primary flex items-center justify-center transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg group-hover:shadow-primary/30">
              <Terminal className="w-5 h-5 text-primary-foreground" />
            </div>
            <span className="font-display font-semibold text-lg hidden sm:block">dev<span className="text-primary">.</span></span>
          </button>

          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-2">
            <ul className="flex items-center gap-1">
              {navItems.map((item) => (
                <li key={item.label}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className="glass-nav-link text-caption font-medium transition-colors"
                  >
                    {item.label}
                  </button>
                </li>
              ))}
            </ul>

            <button
              onClick={toggle}
              className="p-2.5 rounded-xl liquid-glass-button transition-all duration-300 group"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="w-4 h-4 text-accent transition-transform duration-300 group-hover:rotate-45" />
              ) : (
                <Moon className="w-4 h-4 transition-transform duration-300 group-hover:-rotate-12" />
              )}
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center gap-3 md:hidden">
            <button
              onClick={toggle}
              className="p-2.5 rounded-xl liquid-glass-button"
              aria-label="Toggle theme"
            >
              {isDark ? <Sun className="w-4 h-4 text-accent" /> : <Moon className="w-4 h-4" />}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2.5 rounded-xl liquid-glass-button"
            >
              {isMobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu */}
      <div
        className={cn(
          'fixed inset-0 z-40 md:hidden transition-all duration-500',
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        )}
      >
        <div className="absolute inset-0 liquid-glass" onClick={() => setIsMobileMenuOpen(false)} />
        <div className="absolute inset-x-0 top-20 p-6">
          <ul className="flex flex-col gap-4">
            {navItems.map((item, i) => (
              <li 
                key={item.label}
                className={cn(
                  'transition-all duration-500',
                  isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                )}
                style={{ transitionDelay: `${i * 100}ms` }}
              >
                <button
                  onClick={() => scrollToSection(item.href)}
                  className="text-2xl font-display font-semibold hover:text-primary transition-colors px-4 py-2 rounded-2xl glass-hover"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </>
  );
}
