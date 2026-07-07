import { useState, useEffect, MouseEvent } from 'react';
import { Menu, X, Feather, Download, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data';

export default function Header() {
  const [activeSection, setActiveSection] = useState('home');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'skills', label: 'Skills' },
    { id: 'services', label: 'Services' },
    { id: 'portfolio', label: 'Portfolio' },
    { id: 'experience', label: 'Experience & Education' },
    { id: 'contact', label: 'Contact' }
  ];

  useEffect(() => {
    const handleScroll = () => {
      // Background shift on scroll
      setIsScrolled(window.scrollY > 20);

      // Active section calculation
      const scrollPosition = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      const offset = 80; // height of navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = el.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      id="main-nav-header"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/70 backdrop-blur-md border-b border-slate-200/60 py-4 shadow-sm shadow-slate-100'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo / Name */}
        <a
          href="#home"
          id="nav-logo"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="flex items-center gap-2 group"
        >
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-tr from-brand-blue to-brand-cyan text-white shadow-lg shadow-brand-cyan/20 group-hover:rotate-12 transition-transform duration-300">
            <Feather className="h-5 w-5" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base sm:text-lg tracking-wide text-slate-800 group-hover:text-brand-blue transition-colors duration-300 leading-tight">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-[10px] font-medium text-slate-500 tracking-wider">
              Creative Graphic Designer
            </span>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav id="desktop-nav" className="hidden md:flex items-center gap-8">
          <ul className="flex items-center gap-6">
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  onClick={(e) => handleLinkClick(e, link.id)}
                  className={`text-sm font-medium transition-colors duration-200 relative py-2 ${
                    activeSection === link.id
                      ? 'text-brand-blue font-semibold'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {link.label}
                  {activeSection === link.id && (
                    <span className="absolute bottom-0 left-0 w-full h-[2px] bg-gradient-to-r from-brand-blue to-brand-cyan rounded-full" />
                  )}
                </a>
              </li>
            ))}
          </ul>

          <div className="h-5 w-px bg-slate-200" />

          <a
            href="#contact"
            onClick={(e) => handleLinkClick(e, 'contact')}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-slate-700 px-5 py-2.5 rounded-full border border-slate-200 hover:border-brand-blue/30 bg-slate-50 hover:bg-brand-blue/5 transition-all duration-300 shadow-sm"
          >
            <Mail className="h-3 w-3 text-brand-blue" />
            Hire Me
          </a>
        </nav>

        {/* Mobile Menu Button */}
        <button
          id="mobile-menu-toggle"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-white/80 text-slate-600 hover:text-slate-900 transition-colors shadow-sm"
          aria-label="Toggle menu"
        >
          {isMobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div
          id="mobile-nav-overlay"
          className="fixed inset-x-0 top-[73px] bottom-0 bg-white/95 backdrop-blur-lg z-40 md:hidden flex flex-col justify-between px-6 py-12 border-t border-slate-200 shadow-xl"
        >
          <nav className="flex flex-col gap-6">
            <ul className="flex flex-col gap-5">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => handleLinkClick(e, link.id)}
                    className={`block text-2xl font-display font-medium py-2 transition-all duration-300 ${
                      activeSection === link.id
                        ? 'text-brand-blue pl-2 border-l-2 border-brand-blue font-semibold'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-col gap-4">
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, 'contact')}
              className="flex items-center justify-center gap-2 w-full py-4 rounded-xl bg-gradient-to-r from-brand-blue to-brand-cyan text-white font-semibold shadow-lg shadow-brand-cyan/15 hover:shadow-brand-cyan/25 transition-all"
            >
              <Mail className="h-4 w-4" />
              Hire Me Now
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
