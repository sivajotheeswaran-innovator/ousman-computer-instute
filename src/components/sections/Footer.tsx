import React from 'react';
import { Terminal, Phone, MapPin, Clock, ArrowUp, Star } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 bg-void border-t border-white/10 pt-16 pb-24 lg:pb-12 text-dim-slate font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        {/* Top Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Brand Col */}
          <div className="space-y-4 md:col-span-1">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 rounded-lg bg-circuit-teal/10 border border-circuit-teal/40 flex items-center justify-center text-circuit-teal">
                <Terminal className="w-5 h-5" />
              </div>
              <span className="font-display font-bold text-lg text-paper tracking-tight">
                OUSMAN INSTITUTE
              </span>
            </div>
            <p className="text-xs text-dim-slate leading-relaxed">
              Yanam's 4.9★ rated computer training center. Specializing in Tally Prime, MS Office, DCA diploma, and practical computer skills.
            </p>
            <div className="flex items-center gap-1.5 text-xs text-yellow-400 font-mono">
              <Star className="w-4 h-4 fill-yellow-400" />
              <span className="font-bold text-paper">4.9 / 5.0</span>
              <span className="text-dim-slate">(194 Google Reviews)</span>
            </div>
          </div>

          {/* Quick Navigation Links */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-sm text-paper tracking-wider">
              NAVIGATION
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => onNavigate('hero')} className="hover:text-circuit-teal transition-colors">
                  Home / Overview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('why-us')} className="hover:text-circuit-teal transition-colors">
                  Why Choose Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('courses')} className="hover:text-circuit-teal transition-colors">
                  Courses & Certification
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('portal')} className="hover:text-circuit-teal transition-colors">
                  Student Portal Preview
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('reviews')} className="hover:text-circuit-teal transition-colors">
                  Student Reviews (194+)
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('enroll')} className="hover:text-circuit-teal transition-colors">
                  Enroll & Location
                </button>
              </li>
            </ul>
          </div>

          {/* Courses Summary */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-sm text-paper tracking-wider">
              FEATURED COURSES
            </h4>
            <ul className="space-y-2 text-xs font-mono text-dim-slate">
              <li>Tally Prime with GST</li>
              <li>MS Office & Fundamentals</li>
              <li>DCA (Diploma Course)</li>
              <li>Web Design (HTML/CSS)</li>
              <li>Programming Basics</li>
              <li>Speed Typing Practice</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div className="space-y-3">
            <h4 className="font-display font-semibold text-sm text-paper tracking-wider">
              INSTITUTE INFO
            </h4>
            <div className="space-y-2.5 text-xs">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-circuit-teal shrink-0 mt-0.5" />
                <span>{INSTITUTE_DATA.address}</span>
              </p>
              <p className="flex items-center gap-2 font-mono">
                <Phone className="w-4 h-4 text-circuit-teal shrink-0" />
                <a href={`tel:${INSTITUTE_DATA.phone}`} className="text-paper hover:text-circuit-teal">
                  {INSTITUTE_DATA.phone}
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-circuit-teal shrink-0" />
                <span>{INSTITUTE_DATA.hours}</span>
              </p>
            </div>
          </div>

        </div>

        {/* Bottom Bar & Credit */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© {new Date().getFullYear()} Ousman Computer Institute, Yanam. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="font-mono text-circuit-teal">Live Demo Website</span>
            <button
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-surface-dark border border-white/10 text-paper hover:text-circuit-teal transition-colors flex items-center gap-1"
              aria-label="Back to top"
            >
              <span>Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
