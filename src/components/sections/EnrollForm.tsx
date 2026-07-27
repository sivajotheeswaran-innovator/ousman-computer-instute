import React, { useState, useEffect } from 'react';
import { Send, MapPin, Phone, Clock, MessageSquare, CheckCircle2, Navigation } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';
import { buildWhatsAppLink } from '../../lib/whatsapp';

interface EnrollFormProps {
  selectedCourse?: string;
}

export function EnrollForm({ selectedCourse }: EnrollFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    course: selectedCourse || INSTITUTE_DATA.courses[0].name,
    batchTime: '7:00 AM - Morning Batch',
    notes: ''
  });

  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (selectedCourse) {
      setFormData(prev => ({ ...prev, course: selectedCourse }));
    }
  }, [selectedCourse]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    
    // Open WhatsApp in new tab
    const waUrl = buildWhatsAppLink({
      name: formData.name,
      phone: formData.phone,
      course: formData.course,
      batchTime: formData.batchTime,
      notes: formData.notes
    });

    window.open(waUrl, '_blank');
  };

  return (
    <section id="enroll" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-circuit-teal/10 border border-circuit-teal/30 font-mono text-xs text-circuit-teal">
            <span className="w-1.5 h-1.5 rounded-full bg-circuit-teal animate-ping" />
            <span>[SECTION_06 :: ADMISSIONS & LOCATION]</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-paper">
            Enroll or Visit Our <span className="text-circuit-teal">Yanam Lab</span>
          </h2>
          <p className="text-dim-slate font-sans text-base sm:text-lg">
            Submit your details below to reserve your desk or get instant course fee information via WhatsApp.
          </p>
        </div>

        {/* 2-Column Grid: Form Left, Map & Contact Info Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start max-w-6xl mx-auto">
          
          {/* Left: Interactive Form */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-8 rounded-3xl border border-circuit-teal/30 relative">
            <div className="space-y-6">
              
              <div className="space-y-1 border-b border-white/10 pb-4">
                <h3 className="font-display font-bold text-2xl text-paper flex items-center justify-between">
                  <span>Student Registration Form</span>
                  <span className="text-xs font-mono text-circuit-teal bg-circuit-teal/10 px-2.5 py-1 rounded border border-circuit-teal/30">
                    INSTANT ENROLLMENT
                  </span>
                </h3>
                <p className="text-xs text-dim-slate">
                  Fill in your details to connect directly with Ousman Sir on WhatsApp.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-paper/90 font-medium">
                    FULL NAME <span className="text-circuit-teal">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. K. Sai Kumar"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-void border border-white/15 text-paper placeholder-dim-slate text-sm focus:outline-none focus:border-circuit-teal focus:ring-1 focus:ring-circuit-teal transition-all"
                  />
                </div>

                {/* Phone Number */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-paper/90 font-medium">
                    PHONE NUMBER / WHATSAPP <span className="text-circuit-teal">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. 98765 43210"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-void border border-white/15 text-paper placeholder-dim-slate text-sm focus:outline-none focus:border-circuit-teal focus:ring-1 focus:ring-circuit-teal transition-all"
                  />
                </div>

                {/* Course Selection Dropdown */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-paper/90 font-medium">
                    COURSE INTERESTED IN <span className="text-circuit-teal">*</span>
                  </label>
                  <select
                    value={formData.course}
                    onChange={(e) => setFormData({ ...formData, course: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-void border border-white/15 text-paper text-sm focus:outline-none focus:border-circuit-teal focus:ring-1 focus:ring-circuit-teal transition-all"
                  >
                    {INSTITUTE_DATA.courses.map((c) => (
                      <option key={c.id} value={c.name} className="bg-void text-paper">
                        {c.name} ({c.duration})
                      </option>
                    ))}
                  </select>
                </div>

                {/* Preferred Batch Timing */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-paper/90 font-medium">
                    PREFERRED BATCH TIME <span className="text-circuit-teal">*</span>
                  </label>
                  <select
                    value={formData.batchTime}
                    onChange={(e) => setFormData({ ...formData, batchTime: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-void border border-white/15 text-paper text-sm focus:outline-none focus:border-circuit-teal focus:ring-1 focus:ring-circuit-teal transition-all"
                  >
                    <option value="6:00 AM - Early Morning" className="bg-void text-paper">6:00 AM – 7:30 AM (Early Morning)</option>
                    <option value="7:30 AM - Morning Batch" className="bg-void text-paper">7:30 AM – 9:00 AM (Morning)</option>
                    <option value="10:00 AM - College/Day Batch" className="bg-void text-paper">10:00 AM – 1:00 PM (Regular)</option>
                    <option value="4:00 PM - Evening Batch" className="bg-void text-paper">4:00 PM – 5:30 PM (Evening)</option>
                    <option value="6:00 PM - Night Batch" className="bg-void text-paper">6:00 PM – 8:00 PM (Post-Work)</option>
                  </select>
                </div>

                {/* Optional Message / Notes */}
                <div className="space-y-1.5">
                  <label className="block text-xs font-mono text-dim-slate font-medium">
                    ADDITIONAL QUESTIONS (OPTIONAL)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Ask about fee installment options, lab system availability, etc..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-void border border-white/15 text-paper placeholder-dim-slate text-sm focus:outline-none focus:border-circuit-teal focus:ring-1 focus:ring-circuit-teal transition-all"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  className="w-full py-4 px-6 rounded-xl bg-circuit-teal text-void font-display font-bold text-base hover:bg-circuit-teal/90 transition-all hover:shadow-[0_0_25px_rgba(61,214,196,0.5)] flex items-center justify-center space-x-2"
                >
                  <MessageSquare className="w-5 h-5" />
                  <span>Submit & Send via WhatsApp</span>
                  <Send className="w-4 h-4 ml-1" />
                </button>
              </form>

              {submitted && (
                <div className="p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs font-mono flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 shrink-0" />
                  <span>WhatsApp tab opened! If blocked, check popups or click WhatsApp link.</span>
                </div>
              )}

            </div>
          </div>

          {/* Right: Address & Google Map Embed */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Contact details box */}
            <div className="glass-card p-6 rounded-3xl space-y-4">
              <h4 className="font-display font-bold text-xl text-paper flex items-center gap-2">
                <MapPin className="w-5 h-5 text-circuit-teal" />
                <span>Visit Our Institute</span>
              </h4>

              <div className="space-y-3 text-sm text-dim-slate font-sans">
                <div className="flex items-start space-x-3">
                  <MapPin className="w-4 h-4 text-circuit-teal mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-paper block font-medium">Address:</strong>
                    <span>{INSTITUTE_DATA.address}</span>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Phone className="w-4 h-4 text-circuit-teal mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-paper block font-medium">Direct Call:</strong>
                    <a href={`tel:${INSTITUTE_DATA.phone}`} className="text-circuit-teal hover:underline font-mono">
                      {INSTITUTE_DATA.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start space-x-3">
                  <Clock className="w-4 h-4 text-circuit-teal mt-0.5 shrink-0" />
                  <div>
                    <strong className="text-paper block font-medium">Institute Timings:</strong>
                    <span>{INSTITUTE_DATA.hours}</span>
                  </div>
                </div>
              </div>

              <a
                href={INSTITUTE_DATA.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 px-4 rounded-xl bg-surface-dark border border-circuit-teal/30 text-circuit-teal hover:bg-circuit-teal/10 font-display font-semibold text-xs transition-all flex items-center justify-center space-x-2"
              >
                <Navigation className="w-4 h-4" />
                <span>Open Directions in Google Maps</span>
              </a>
            </div>

            {/* Google Maps iFrame Embed */}
            <div className="glass-card p-2 rounded-3xl h-64 overflow-hidden border border-white/10 relative">
              <iframe
                title="Ousman Computer Institute Location Map"
                src={INSTITUTE_DATA.embedMapUrl}
                width="100%"
                height="100%"
                style={{ border: 0, borderRadius: '1rem', filter: 'contrast(1.1) opacity(0.95)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
