import React from 'react';
import { Star, Quote, CheckCircle2, MapPin } from 'lucide-react';
import { INSTITUTE_DATA } from '../../data/institute';

export function Reviews() {
  return (
    <section id="reviews" className="py-20 px-4 sm:px-6 lg:px-8 relative z-10">
      <div className="max-w-7xl mx-auto space-y-12">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-yellow-400/10 border border-yellow-400/30 font-mono text-xs text-yellow-400">
            <Star className="w-3.5 h-3.5 fill-yellow-400" />
            <span>[SECTION_05 :: VERIFIED FEEDBACK]</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-bold text-paper">
            Here's What Those <span className="text-yellow-400">194 Reviews</span> Are Saying
          </h2>
          <p className="text-dim-slate font-sans text-base sm:text-lg">
            Real feedback from students, working professionals, and job seekers trained at Ousman Computer Institute, Yanam.
          </p>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {INSTITUTE_DATA.reviews.map((rev) => (
            <div
              key={rev.id}
              className="glass-card p-6 rounded-2xl space-y-4 relative overflow-hidden group hover:border-yellow-400/40"
            >
              {/* Quote mark decoration */}
              <Quote className="absolute top-4 right-4 w-10 h-10 text-white/5 group-hover:text-yellow-400/10 transition-colors pointer-events-none" />

              {/* Author Info & Star Rating Header */}
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div
                    style={{ backgroundColor: rev.avatarBg }}
                    className="w-11 h-11 rounded-full flex items-center justify-center font-display font-bold text-void text-base shadow-md"
                  >
                    {rev.author.charAt(0)}
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-base text-paper flex items-center gap-1.5">
                      <span>{rev.author}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-circuit-teal" />
                    </h4>
                    <p className="text-xs text-dim-slate font-mono flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-circuit-teal" />
                      <span>Yanam Student • {rev.date}</span>
                    </p>
                  </div>
                </div>

                {/* Stars Chip */}
                <div className="flex items-center space-x-1 bg-yellow-400/10 px-2.5 py-1 rounded-full border border-yellow-400/30">
                  {[...Array(rev.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                  ))}
                  <span className="font-mono text-xs font-bold text-yellow-400 ml-1">
                    5.0
                  </span>
                </div>
              </div>

              {/* Review Text */}
              <p className="text-sm sm:text-base text-paper/90 font-sans leading-relaxed italic">
                "{rev.comment}"
              </p>

              {/* Google Verified Review Footer */}
              <div className="pt-2 border-t border-white/5 flex items-center justify-between text-[11px] text-dim-slate font-mono">
                <span>Google Verified Review</span>
                <a
                  href={INSTITUTE_DATA.mapQueryUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-circuit-teal hover:underline"
                >
                  View on Google Maps →
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* View All Reviews Button Banner */}
        <div className="text-center pt-4">
          <a
            href={INSTITUTE_DATA.mapQueryUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-2 px-6 py-3 rounded-xl glass-panel text-paper hover:text-circuit-teal font-display font-semibold text-sm transition-all hover:border-circuit-teal/50"
          >
            <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
            <span>Read all 194+ reviews on Google Maps</span>
          </a>
        </div>

      </div>
    </section>
  );
}
