import React, { useState } from 'react';
import { Play, Sparkles, BookOpen, Clock, ShieldCheck, ChevronLeft, ChevronRight, MessageSquareCode } from 'lucide-react';
import { PitchSlide } from '../types';

export const PitchSlideDeck: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [showPitchScript, setShowPitchScript] = useState<boolean>(true);

  const slides: PitchSlide[] = [
    {
      id: 'moat',
      title: 'The Technical Moat',
      subtitle: 'Hybrid Dual-Stream Media Architecture',
      bullets: [
        'Creative Stream: Context-aware Gemini 3.5 prompts with dynamic weight multipliers e.g. golden light rays:1.3.',
        'Locked Stream: Rigid, zero-prompt Montserrat/Pillow overlays for critical doctrine & study schedules.',
        'No Design Drift: Brand assets like the emerald Green Cross Logo cannot be mutated or changed by the AI.',
        'Optimal Delivery: Outputs pre-scaled to 1080x1350 for WhatsApp, perfect for sub-Saharan mobile networks.'
      ],
      graphicType: 'moat_venn',
      cyberAccent: true
    },
    {
      id: 'value_prop',
      title: 'Problem & Value Proposition',
      subtitle: 'Eliminating Church Administrative Burnout',
      bullets: [
        'The Crisis: COOU Uli campus designers spend 12+ hours weekly wrestling pixels and layouts instead of ministry.',
        'Our Solution: A hybrid engine reducing creation latency by over 90% (from 120 minutes down to 8 seconds).',
        'Judge Moat Highlight: Unlike simple text products, we blend "AI where creative" with "templates where critical".',
        'Direct Integration: Direct file exports in lossless PNG formats ready for instant sub-campus sharing.'
      ],
      graphicType: 'impact_bar',
      cyberAccent: false
    },
    {
      id: 'architecture',
      title: 'System Mechanics',
      subtitle: 'How FlyerFactory Powers Brand Consistency',
      bullets: [
        'Server-Side Intel: Express server routes authenticate securely using GoogleGenAI SDK.',
        'Thematic Inference: Gemini extracts core theological motifs to select suitable color codes and taglines.',
        'Canvas Canvas Layering: Client-side CSS and HTML5 rasterizers merge vector logos onto generated backgrounds.',
        '100% Deterministic: No hallucinated text overlays, ensuring flawless weekly parish messaging.'
      ],
      graphicType: 'process',
      cyberAccent: true
    }
  ];

  const pitchScripts = [
    {
      step: "1. THE HOOK (Slide 1)",
      text: "Judges, administrative church media is plagued by a frustrating paradox. Congregations demand fresh, inspiring art every Sunday to combat spiritual fatigue; yet parishes lack budgets for agency retainers. The result? Dedicated student designers at Chukwuemeka Odumegwu Ojukwu University spending 12 hours a week manually wrestling templates on sub-optimal mobile devices, leading to rapid burnout."
    },
    {
      step: "2. THE SOLUTION & TECHNICAL MOAT (Slide 2)",
      text: "Enter FlyerFactory—a dual-stream church media engine. We propose a strict technical moat: 'AI where creative, templates where critical'. For Sunday services, our engine contacts Gemini server-side to construct high-energy, custom backgrounds containing golden light rays (weighted dynamically at 1.3 to avoid clutter) and ambient orange glows. But for standard doctrines—like Bible Study Monday—we lock the templates in maroon. Only the date is overlaid in Montserrat SemiBold. No prompts. Zero margin for drift."
    },
    {
      step: "3. THE DEMO & IMPACT (Slide 3)",
      text: "With a single click, church coordinators can prompt a theme like 'Redeeming Love' or 'Anointing'. The system infers scripture context, formats a balanced layout, injects our verified Green Cross Logo, and generates CTA buttons in lossless, mobile-native PNG. What used to take two hours is completed beautifully in 8 seconds. This is how we scale church administrative efficiency by 90% while keeping brand compliance 100% bulletproof!"
    }
  ];

  return (
    <div className="bg-[#05070a] rounded-none border border-white/10 p-5 relative overflow-hidden">
      {/* Visual background accents */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-[#00FF41]/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-[#FFD700]/5 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-white/10 relative z-10">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-1.5 w-1.5 rounded-full bg-[#00FF41] animate-ping" />
            <span className="font-mono text-[9px] tracking-[0.25em] text-[#00FF41] font-bold uppercase">HACKATHON PRESENTATION SYSTEM</span>
          </div>
          <h2 className="text-xl font-mono uppercase tracking-widest text-white mt-1">FlyerFactory Judge Pitch</h2>
        </div>
        <div className="flex items-center gap-2 self-start md:self-auto">
          <button
            onClick={() => setShowPitchScript(!showPitchScript)}
            className={`flex items-center gap-2 px-4 py-2 rounded-none border text-xs font-mono uppercase tracking-wider transition-all ${
              showPitchScript
                ? 'bg-[#00FF41]/10 border-[#00FF41] text-[#00FF41]'
                : 'bg-black/40 border-white/10 text-white/60 hover:text-white hover:border-white/30'
            }`}
          >
            <MessageSquareCode className="w-4 h-4" />
            {showPitchScript ? 'Hide Speaker Notes' : 'Display Speaker Notes'}
          </button>
        </div>
      </div>

      {/* Slide Screen Viewer */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 py-6 relative z-10">
        {/* Bullet details */}
        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2.5 mb-3">
              <span className="font-mono text-[10px] font-bold text-[#00FF41] bg-[#00FF41]/10 px-2.5 py-0.5 rounded-none border border-[#00FF41]/30 uppercase tracking-wider">
                SLIDE {currentSlide + 1} OF {slides.length}
              </span>
              <span className="text-white/40 font-mono text-[9px] uppercase tracking-wider">• {slides[currentSlide].id}</span>
            </div>
            
            <h3 className="text-2xl font-mono uppercase tracking-widest text-white leading-tight">
              {slides[currentSlide].title}
            </h3>
            <p className="text-xs font-mono uppercase tracking-wider text-[#FFD700] mt-1.5">
              {slides[currentSlide].subtitle}
            </p>

            <ul className="mt-6 space-y-3.5">
              {slides[currentSlide].bullets.map((bullet, idx) => {
                const isStrong = bullet.startsWith('Creative') || bullet.startsWith('Locked') || bullet.startsWith('The Crisis') || bullet.startsWith('Our Solution') || bullet.startsWith('Server-Side') || bullet.startsWith('Thematic');
                return (
                  <li key={idx} className="flex items-start gap-3 text-white/70 text-xs font-sans leading-relaxed">
                    <span className="mt-1.5 flex-shrink-0 w-1.5 h-1.5 bg-[#00FF41]" />
                    <span>
                      {isStrong ? (
                        <>
                          <strong className="text-white font-bold">{bullet.split(':')[0]}:</strong>
                          {bullet.split(':')[1]}
                        </>
                      ) : (
                        bullet
                      )}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="flex items-center gap-4 mt-8 pt-5 border-t border-white/10">
            <div className="flex gap-1.5">
              <button
                disabled={currentSlide === 0}
                onClick={() => setCurrentSlide(prev => prev - 1)}
                className="p-2 rounded-none bg-black/40 border border-white/10 text-white/40 hover:text-white disabled:opacity-30 disabled:hover:text-white/40 transition-colors"
                title="Previous Slide"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                disabled={currentSlide === slides.length - 1}
                onClick={() => setCurrentSlide(prev => prev + 1)}
                className="p-2 rounded-none bg-black/40 border border-white/10 text-white/40 hover:text-white disabled:opacity-30 disabled:hover:text-white/40 transition-colors"
                title="Next Slide"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
            <div className="text-[10px] text-white/40 font-mono uppercase tracking-wider">
              Navigate slide presentation deck using control frames
            </div>
          </div>
        </div>

        {/* Visual Graphic Representation */}
        <div className="lg:col-span-5 h-[280px] bg-black/40 rounded-none border border-white/10 p-5 flex flex-col justify-between relative overflow-hidden">
          <div className="absolute top-2 left-2 font-mono text-[8px] text-white/30 uppercase tracking-[0.2em]">
            Slide Asset Sandbox
          </div>

          {slides[currentSlide].graphicType === 'moat_venn' && (
            <div className="flex-1 flex items-center justify-center relative scale-95 mt-2">
              <div className="relative w-64 h-36 flex items-center">
                {/* Creative Circle */}
                <div className="absolute left-4 w-28 h-28 rounded-full bg-[#FFD700]/5 border border-dashed border-[#FFD700]/40 flex flex-col items-center justify-center p-3 text-center">
                  <Sparkles className="w-4 h-4 text-[#FFD700] mb-1" />
                  <span className="font-mono text-[9px] text-white font-bold uppercase tracking-wider">CREATIVE AI</span>
                  <span className="text-[8px] text-white/40 mt-0.5">Stability</span>
                </div>
                {/* Locked Circle */}
                <div className="absolute right-4 w-28 h-28 rounded-full bg-rose-500/5 border border-dashed border-rose-500/40 flex flex-col items-center justify-center p-3 text-center">
                  <ShieldCheck className="w-4 h-4 text-rose-400 mb-1" />
                  <span className="font-mono text-[9px] text-white font-bold uppercase tracking-wider">LOCKED DOCS</span>
                  <span className="text-[8px] text-white/40 mt-0.5">Asset Overlay</span>
                </div>
                {/* Intersection glowing core */}
                <div className="absolute left-18 w-28 h-28 rounded-full bg-[#00FF41]/10 border border-[#00FF41] flex flex-col items-center justify-center pointer-events-none p-1 text-center shadow-lg shadow-[#00FF41]/5">
                  <span className="font-mono text-[9px] text-white font-bold tracking-tight uppercase">FLYERFACTORY</span>
                  <span className="font-bold text-[8px] text-[#00FF41] mt-0.5 uppercase tracking-widest">COMPLIANT</span>
                </div>
              </div>
            </div>
          )}

          {slides[currentSlide].graphicType === 'impact_bar' && (
            <div className="flex-1 flex flex-col justify-center gap-4 mt-4">
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-white/40">Manual Overhead (Before)</span>
                  <span className="text-rose-500 font-bold">120 Min</span>
                </div>
                <div className="h-4 w-full bg-black/50 border border-white/10 rounded-none overflow-hidden">
                  <div className="h-full bg-rose-900" style={{ width: '100%' }} />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-[10px] font-mono uppercase tracking-wider">
                  <span className="text-[#00FF41] font-semibold">FlyerFactory Latency</span>
                  <span className="text-[#00FF41] font-bold">8s (99.8% Faster)</span>
                </div>
                <div className="h-4 w-full bg-black/50 border border-white/10 rounded-none overflow-hidden">
                  <div className="h-full bg-[#00FF41]" style={{ width: '6.6%' }} />
                </div>
              </div>
            </div>
          )}

          {slides[currentSlide].graphicType === 'process' && (
            <div className="flex-1 flex items-center justify-between gap-2 mt-4 text-center">
              <div className="flex-1 p-2 bg-black/50 border border-white/10 rounded-none">
                <Sparkles className="w-4 h-4 text-[#FFD700] mx-auto mb-1.5" />
                <div className="font-mono text-[8px] text-white font-bold uppercase tracking-wider">1. AI MOTIF</div>
                <div className="text-[7.5px] text-white/45 mt-1 uppercase">Weights set</div>
              </div>
              <div className="text-white/20 font-mono text-xs font-bold">→</div>
              <div className="flex-1 p-2 bg-black/50 border border-white/10 rounded-none">
                <ShieldCheck className="w-4 h-4 text-[#00FF41] mx-auto mb-1.5" />
                <div className="font-mono text-[8px] text-white font-bold uppercase tracking-wider">2. DOCTRINE</div>
                <div className="text-[7.5px] text-white/45 mt-1 uppercase">Green Cross</div>
              </div>
              <div className="text-white/20 font-mono text-xs font-bold">→</div>
              <div className="flex-1 p-2 bg-black/50 border border-white/10 rounded-none">
                <Clock className="w-4 h-4 text-[#00FF41] mx-auto mb-1.5" />
                <div className="font-mono text-[8px] text-white font-bold uppercase tracking-wider">3. DELIVERY</div>
                <div className="text-[7.5px] text-white/45 mt-1 uppercase">HD Landscape</div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between border-t border-white/10 pt-3 text-[9px] font-mono text-white/40 uppercase tracking-widest">
            <span>Visual: Slide_{slides[currentSlide].id}.png</span>
            <span className="text-[#FFD700] font-bold">STRICT COMPLIANCE</span>
          </div>
        </div>
      </div>

      {/* Speaking Presentation Script with interactive Play highlights */}
      {showPitchScript && (
        <div className="mt-4 p-4 rounded-none bg-white/5 border border-white/10 relative">
          <div className="flex items-center gap-2 mb-3 pb-2 border-b border-white/10">
            <span className="p-1 bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/30 rounded-none">
              <BookOpen className="w-4 h-4" />
            </span>
            <h4 className="text-xs font-mono uppercase tracking-[0.2em] text-white/80">Speaker Notes Companion</h4>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-3">
            {pitchScripts.map((desc, index) => {
              const belongsToCurrentSlide = (index === currentSlide);
              return (
                <div
                  key={index}
                  className={`p-3 rounded-none border text-xs leading-relaxed transition-all cursor-pointer ${
                    belongsToCurrentSlide
                      ? 'bg-black/50 border-[#00FF41] text-white shadow-md'
                      : 'bg-[#05070a]/40 border-white/10 text-white/40 hover:bg-black/40 hover:text-white/80'
                  }`}
                  onClick={() => setCurrentSlide(index)}
                >
                  <div className={`font-mono text-[9px] font-bold mb-1.5 tracking-widest uppercase ${belongsToCurrentSlide ? 'text-[#00FF41]' : 'text-white/30'}`}>
                    {desc.step} {belongsToCurrentSlide && '• ACTIVE STEP'}
                  </div>
                  <p className="font-sans leading-relaxed text-[11px]">"{desc.text}"</p>
                </div>
              );
            })}
          </div>
          <div className="text-[9px] font-mono uppercase tracking-wider text-white/30 mt-4 text-center">
            🎤 Host Note: Pace delivery within 3 minutes; highlight technical moat for maximum judge scores.
          </div>
        </div>
      )}
    </div>
  );
};
