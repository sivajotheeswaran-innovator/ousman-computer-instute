import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { INSTITUTE_DATA } from '../data/institute';
import { buildWhatsAppLink } from '../lib/whatsapp';

export function MobileCtaBar() {
  return (
    <div className="sm:hidden fixed bottom-0 left-0 right-0 z-50 glass-panel border-t border-circuit-teal/30 p-3 flex items-center justify-between gap-3 shadow-[0_-10px_25px_rgba(0,0,0,0.5)]">
      {/* Call Button */}
      <a
        href={`tel:${INSTITUTE_DATA.phone}`}
        className="flex-1 py-3 px-4 rounded-xl bg-circuit-teal text-void font-display font-bold text-sm flex items-center justify-center space-x-2 shadow-[0_0_15px_rgba(61,214,196,0.4)]"
      >
        <Phone className="w-4 h-4 fill-current" />
        <span>Call Now</span>
      </a>

      {/* WhatsApp Button */}
      <a
        href={buildWhatsAppLink({
          name: '',
          phone: '',
          course: '',
          batchTime: '',
          notes: 'Hi Sir! Inquiry regarding computer courses at Ousman Computer Institute.'
        })}
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 py-3 px-4 rounded-xl glass-card border border-circuit-teal/40 text-circuit-teal font-display font-semibold text-sm flex items-center justify-center space-x-2"
      >
        <MessageSquare className="w-4 h-4" />
        <span>WhatsApp</span>
      </a>
    </div>
  );
}
