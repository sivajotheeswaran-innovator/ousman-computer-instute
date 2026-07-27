import React, { useState, useEffect } from 'react';
import { Phone, MessageSquare, Terminal, Star, Clock, Menu, X } from 'lucide-react';
import { INSTITUTE_DATA } from '../data/institute';
import { buildWhatsAppLink } from '../lib/whatsapp';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
}

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Why Us', id: 'why-us' },
    { name: 'Courses', id: 'courses' },
    { name: 'Student Portal', id: 'portal' },
    { name: 'Reviews', id: 'reviews' },
    { name: 'Enroll & Location', id: 'enroll' },
  ];

  const handleLinkClick = (id: string) => {
    onNavigate(id);
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-void/90 backdrop-blur-md border-b border-circuit-teal/20 py-3 shadow-lg shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <div 
          onClick={() => handleLinkClick('hero')} 
          className="flex items-center space-x-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-circuit-teal/20 to-signal-violet/20 border border-circuit-teal/40 flex items-center justify-center group-hover:border-circuit-teal transition-all duration-300 group-hover:shadow-[0_0_15px_rgba(61,214,196,0.4)]">
            <Terminal className="w-5 h-5 text-circuit-teal" />
          </div>
          <div>
            <div className="font-display font-bold text-lg text-paper group-hover:text-circuit-teal transition-colors tracking-tight flex items-center gap-1.5">
              <span>OUSMAN</span>
              <span className="text-xs px-1.5 py-0.5 rounded bg-circuit-teal/10 text-circuit-teal font-mono font-medium border border-circuit-teal/30">
                INSTITUTE
              </span>
            </div>
            <p className="text-[11px] text-dim-slate font-mono flex items-center gap-1">
              <span>Yanam, Puducherry</span>
              <span className="w-1 h-1 rounded-full bg-circuit-teal animate-ping inline-block" />
            </p>
          </div>
        </div>

        {/* Desktop Nav Links */}
        <nav className="hidden md:flex items-center space-x-6">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="text-sm text-paper/80 hover:text-circuit-teal font-medium transition-colors hover:translate-y-[-1px] font-sans"
            >
              {link.name}
            </button>
          ))}
        </nav>

        {/* Right CTA Actions */}
        <div className="hidden lg:flex items-center space-x-3">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-surface-dark border border-white/10 text-xs font-mono text-paper/90">
            <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
            <span className="font-bold text-white">4.9</span>
            <span className="text-dim-slate">(194 reviews)</span>
          </div>

          <a
            href={`tel:${INSTITUTE_DATA.phone}`}
            className="flex items-center space-x-2 px-4 py-2 rounded-lg bg-circuit-teal text-void font-display font-semibold text-sm hover:bg-circuit-teal/90 transition-all hover:shadow-[0_0_20px_rgba(61,214,196,0.5)]"
          >
            <Phone className="w-4 h-4 fill-current" />
            <span>Call {INSTITUTE_DATA.phone}</span>
          </a>
        </div>

        {/* Mobile Hamburger Button */}
        <div className="md:hidden flex items-center space-x-2">
          <a
            href={`tel:${INSTITUTE_DATA.phone}`}
            className="p-2 rounded-lg bg-circuit-teal text-void font-bold"
            aria-label="Call Now"
          >
            <Phone className="w-4 h-4 fill-current" />
          </a>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg border border-white/10 text-paper hover:bg-white/5"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-panel border-b border-circuit-teal/30 px-4 pt-3 pb-6 mt-3 space-y-3 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className="block w-full text-left px-3 py-2 rounded-lg text-base text-paper hover:bg-circuit-teal/10 hover:text-circuit-teal font-medium"
            >
              {link.name}
            </button>
          ))}
          <div className="pt-2 border-t border-white/10 space-y-2">
            <a
              href={`tel:${INSTITUTE_DATA.phone}`}
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg bg-circuit-teal text-void font-bold"
            >
              <Phone className="w-4 h-4 fill-current" />
              <span>Call Now ({INSTITUTE_DATA.phone})</span>
            </a>
            <a
              href={buildWhatsAppLink({ name: '', phone: '', course: '', batchTime: '' })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center space-x-2 py-2.5 rounded-lg border border-circuit-teal/40 text-circuit-teal font-medium"
            >
              <MessageSquare className="w-4 h-4" />
              <span>WhatsApp Inquiry</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
