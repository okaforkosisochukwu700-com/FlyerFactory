import React, { useState } from 'react';
import { 
  Palette, 
  HelpCircle, 
  BookOpen, 
  Settings, 
  Sparkles, 
  QrCode, 
  User, 
  Download, 
  Layout, 
  ChevronRight, 
  CheckCircle2, 
  Type, 
  Clock, 
  Layers
} from 'lucide-react';

interface UserManualProps {
  onGoToStudio: () => void;
  onGoToTemplates: () => void;
}

export function UserManual({ onGoToStudio, onGoToTemplates }: UserManualProps) {
  const [activeManualSection, setActiveManualSection] = useState<'overview' | 'layout' | 'speakers' | 'qr' | 'colors' | 'export'>('overview');

  const manualTabs = [
    { id: 'overview', label: '1. Overview', icon: BookOpen },
    { id: 'layout', label: '2. Preset Themes', icon: Layout },
    { id: 'speakers', label: '3. Preachers & Bio', icon: User },
    { id: 'qr', label: '4. QR Codes', icon: QrCode },
    { id: 'colors', label: '5. Custom Styling', icon: Palette },
    { id: 'export', label: '6. High-Res Export', icon: Download },
  ];

  return (
    <div className="bg-[#0b0f19] border border-white/10 p-6 md:p-8 space-y-8 animate-fade-in text-white">
      {/* Visual Header */}
      <div className="border-b border-white/10 pb-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="font-mono text-[9px] bg-sky-500/10 border border-sky-400/30 text-sky-400 font-bold px-2 py-0.5 uppercase tracking-widest">
              OFFICIAL HAND-OFF DOCUMENT
            </span>
            <span className="font-mono text-[9px] bg-white/5 border border-white/10 text-white/50 px-2 py-0.5 uppercase">
              V2.1 MANUAL
            </span>
          </div>
          <h2 className="text-3xl font-black tracking-tight uppercase italic text-transparent bg-clip-text bg-gradient-to-r from-white via-white to-sky-400">
            Chapel of the Holy Spirit
          </h2>
          <p className="text-sm text-sky-200/60 font-mono tracking-wider uppercase mt-1">
            Official Operator & Design Customization Playbook
          </p>
        </div>
        
        {/* Quick-nav CTAs */}
        <div className="flex items-center gap-3">
          <button
            onClick={onGoToTemplates}
            className="px-4 py-2 bg-transparent hover:bg-white/5 text-white border border-white/20 font-mono text-xs uppercase tracking-wider transition-colors cursor-pointer"
          >
            ← Back to Altar
          </button>
          <button
            onClick={onGoToStudio}
            className="px-5 py-2 bg-[#00FF41] hover:bg-[#00e038] text-black font-black font-mono text-xs uppercase tracking-widest transition-all shadow-[0_0_15px_rgba(0,255,65,0.2)] cursor-pointer"
          >
            Open Flyer Studio →
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        
        {/* Left Navigation Pillar */}
        <div className="lg:col-span-1 space-y-2">
          <div className="text-[10px] font-mono text-white/40 uppercase tracking-[0.2em] mb-3 px-1">
            Manual Navigation
          </div>
          <div className="flex flex-row lg:flex-col overflow-x-auto lg:overflow-x-visible pb-3 lg:pb-0 gap-1.5 scrollbar-thin">
            {manualTabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeManualSection === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveManualSection(tab.id as any)}
                  className={`flex items-center gap-3 w-full min-w-[160px] text-left px-4 py-3 font-mono text-xs uppercase tracking-wider transition-all cursor-pointer border ${
                    isActive
                      ? 'bg-sky-500/15 border-sky-400 text-sky-300 font-bold'
                      : 'bg-[#05070a]/40 border-white/5 hover:border-white/20 text-white/60 hover:text-white'
                  }`}
                >
                  <Icon className={`w-4 h-4 ${isActive ? 'text-sky-300' : 'text-white/40'}`} />
                  <span className="truncate">{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="hidden lg:block bg-white/5 border border-white/5 p-4 mt-6">
            <h4 className="text-[10px] font-mono text-[#00FF41] uppercase tracking-wider font-bold mb-1 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-[#00FF41] rounded-full animate-pulse"></span>
              Operator Hot-Tip
            </h4>
            <p className="text-[9.5px] text-white/50 leading-relaxed font-sans">
              To preview custom branding changes in real time, keep the <strong>Flyer Studio</strong> tab open alongside this script or toggle back and forth!
            </p>
          </div>
        </div>

        {/* Right Manual Content Deck */}
        <div className="lg:col-span-3 bg-[#05070a] border border-white/10 p-6 space-y-6">
          
          {activeManualSection === 'overview' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <BookOpen className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  1. App Architecture & Operational Flow
                </h3>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                This flyer software is customized specifically for the **Chapel of the Holy Spirit (COOU Uli Campus, Anambra State)**. Standard graphics workflows suffer from bandwidth limits, licensing fees, and general production blocks. This platform employs a dual-stream engine to instantly bypass these blocks:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 bg-white/5 border border-white/5 space-y-2">
                  <div className="text-xs font-mono text-emerald-400 uppercase font-bold flex items-center gap-2">
                    <span className="px-1.5 py-0.2 bg-emerald-950 text-emerald-300 text-[9px] font-bold">STREAM 1</span>
                    Procedural Backdrop
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    Uses local dynamic canvas render algorithms, combining real mathematical projections (like gothic lancets, scrolls, and neon rings) with deep multi-stop gradients.
                  </p>
                </div>
                <div className="p-4 bg-white/5 border border-white/5 space-y-2">
                  <div className="text-xs font-mono text-sky-400 uppercase font-bold flex items-center gap-2">
                    <span className="px-1.5 py-0.2 bg-sky-950 text-sky-300 text-[9px] font-bold">STREAM 2</span>
                    Dynamic Brand Overlays
                  </div>
                  <p className="text-xs text-white/60 leading-relaxed">
                    All theological text, scripture lines, calendar segments, pastor portrait cutouts, and dynamic QR modules are mapped directly inside the client browser. No quality degradation occurs on export.
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/80 uppercase font-bold tracking-widest">
                  Quick-Start Workflow Checklist:
                </h4>
                <ul className="space-y-2 text-xs text-white/60">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00FF41] flex-shrink-0 mt-0.5" />
                    <span>Select an inspirational foundation at the <strong>Template Altar</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00FF41] flex-shrink-0 mt-0.5" />
                    <span>Update headings, time parameters, and venue codes in the <strong>General Settings</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00FF41] flex-shrink-0 mt-0.5" />
                    <span>Choose / crop a custom preacher portrait, or utilize vector presets.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00FF41] flex-shrink-0 mt-0.5" />
                    <span>Configure registration links via the custom-colorable <strong>QR Code Section</strong>.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#00FF41] flex-shrink-0 mt-0.5" />
                    <span>Download PNG to share directly over WhatsApp, Telegram, or email.</span>
                  </li>
                </ul>
              </div>
            </div>
          )}

          {activeManualSection === 'layout' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Layout className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  2. Design Presets & Templates
                </h3>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                Rather than laying out raw canvas dimensions manually, operators choose foundational layouts, each calibrated for distinct sermon categories:
              </p>

              <div className="space-y-3">
                <div className="p-3 bg-white/5 border border-white/5 flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-[#FFD700] uppercase">🕌 Anambra Palms (Warm Dusk)</h4>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">A beautiful gradient pairing with coconut palm tree vector silhouettes, ideal for outdoor crusades and regional revivals.</p>
                  </div>
                  <span className="text-[8px] bg-[#FFD700]/10 text-[#FFD700] font-mono px-2 py-0.5 uppercase">REVIVAL</span>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-[#38bdf8] uppercase">✝ Holy Cross Sacred</h4>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">Deep navy blue with an illuminated high-contrast cross on an ethereal backdrop. Perfect for traditional, solemn Sunday liturgies.</p>
                  </div>
                  <span className="text-[8px] bg-sky-500/10 text-[#38bdf8] font-mono px-2 py-0.5 uppercase">SUNDAY WORSHIP</span>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-pink-400 uppercase">🏛 Cathedral Glass / Solomonic Scroll</h4>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">Intricate mathematical gothic vault shapes or ancient pillars, designed for deep midweek scripture expositions and bible colleges.</p>
                  </div>
                  <span className="text-[8px] bg-pink-500/10 text-pink-400 font-mono px-2 py-0.5 uppercase">BIBLE STUDY</span>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 flex justify-between items-start">
                  <div>
                    <h4 className="text-xs font-mono font-bold text-green-400 uppercase">🍱 Sacred Bento Grid</h4>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">Modern asymmetrical blocks grouping time, minister, date, and QR code cleanly in dedicated compartments for a modern audience.</p>
                  </div>
                  <span className="text-[8px] bg-green-500/10 text-green-400 font-mono px-2 py-0.5 uppercase">MODERN HYBRID</span>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'speakers' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <User className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  3. Preachers & Bio Customization
                </h3>
              </div>

              <div className="p-4 bg-sky-950/20 border border-sky-500/30 text-sky-200 text-xs leading-relaxed space-y-2">
                <strong className="block text-white uppercase text-xs">⭐ CRITICAL CLARITY REQUIREMENT:</strong>
                Do we need to write credentials under the preacher's name on the flyer?
                <p className="mt-1 font-sans text-sky-200/80">
                  <strong>No, this is completely optional!</strong> If the operator wants to design a minimalistic flyer without any sub-text under the speaker's name, they can easily do so.
                </p>
              </div>

              <h4 className="text-xs font-mono text-white/80 uppercase font-bold tracking-widest mt-4">
                How to operate the Preacher Control Center:
              </h4>

              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-mono text-xs font-bold text-sky-300">1</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white uppercase select-none">Fill in the Preacher Name</p>
                    <p className="text-[11px] text-white/50 leading-relaxed mt-0.5">
                      Input the main speaker tag (e.g., <em>Ven. Elochukwu Onyebuchi JP</em>).
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-mono text-xs font-bold text-sky-300">2</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-white uppercase select-none">Define Credentials / Subtitles (Optional)</p>
                    <p className="text-[11px] text-white/50 leading-relaxed mt-0.5">
                      Type specific descriptors inside the **Credential Line 1** and **Credential Line 2** boxes. This allows custom callouts (e.g., <em>"Founder, Apostolic Ministry"</em>).
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center font-mono text-xs font-bold text-sky-300">3</div>
                  <div className="flex-1">
                    <p className="text-xs font-bold text-[#00FF41] uppercase select-none">Clean Reset & Empty Control Buttons</p>
                    <p className="text-[11px] text-white/50 leading-relaxed mt-0.5">
                      Under the preacher form, we provided two direct operator action buttons:
                    </p>
                    <div className="flex gap-2.5 mt-2">
                      <span className="px-2 py-1 bg-white/5 border border-white/10 text-white/80 font-mono text-[9px] uppercase">
                        Use Category Defaults
                      </span>
                      <span className="px-2 py-1 bg-red-500/10 border border-red-500/20 text-red-300 font-mono text-[9px] uppercase">
                        Clear (Leave Blank)
                      </span>
                    </div>
                    <p className="text-[11px] text-white/40 leading-relaxed mt-1.5">
                      By clicking <strong>Clear (Leave Blank)</strong>, all credentials instantly vanish on the canvas, creating an elegant layout centered entirely on the preacher's name with zero extra noise.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'qr' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <QrCode className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  4. QR Code Customization & Alignment
                </h3>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                Provide scan paths to direct users to online streams, Google Forms registrations, or your WhatsApp portal.
              </p>

              <div className="space-y-4">
                <div className="p-3 bg-white/5 border border-white/5 space-y-1.5">
                  <h4 className="text-xs font-mono font-bold text-white uppercase">📍 QR POSITION SLIDER (Y-OFFSET):</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    Different design themes place elements differently. If you select a layout that overlaps with the QR code box, simply slide the **QR Code Y-Offset** bar right or left to float the QR code up or down in real time.
                  </p>
                </div>

                <div className="p-3 bg-white/5 border border-white/5 space-y-1.5">
                  <h4 className="text-xs font-mono font-bold text-sky-400 uppercase">🎨 PIXEL LEVEL COLOR PALETTE SYNC:</h4>
                  <p className="text-[11px] text-white/50 leading-relaxed">
                    By default, the QR Code renders in dark midnight slate. We have developed visual sync quick controls under the QR config block:
                  </p>
                  <ul className="list-disc pl-4 space-y-1 text-[11px] text-white/50">
                    <li>Choose a custom color with the digital spectrum picker.</li>
                    <li>Click <strong>GLOW</strong> to sync the QR pixels directly with the canvas's golden/neon layout overlay.</li>
                    <li>Click <strong>BG</strong> to match the primary dark backdrop state, blending it natively.</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'colors' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Palette className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  5. Procedural Color & Accent Pickers
                </h3>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                Gain fine-grained pixel autonomy over the design palette. Our dual spectrum selector adjusts both the foundation environment and structural geometry boundaries:
              </p>

              <div className="p-4 bg-white/5 border border-white/5 space-y-4">
                <div className="flex gap-4 items-center">
                  <span className="w-6 h-6 border border-white/20 bg-gradient-to-r from-[#0f172a] to-black"></span>
                  <div className="flex-1">
                    <strong className="text-xs text-white uppercase block select-none">1. Background Tone Selector</strong>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">
                      Customizes the dark base layer gradient. Input hex colors directly or utilize the color bucket selector.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4 items-center">
                  <span className="w-6 h-6 border border-white/20 bg-[#ebd471]"></span>
                  <div className="flex-1">
                    <strong className="text-xs text-white uppercase block select-none">2. Design Accent Highlight</strong>
                    <p className="text-[11px] text-white/50 mt-0.5 leading-relaxed">
                      Defines the frame strokes, theological crosses, sacred geometry boundaries, and primary typographic key highlights.
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <h4 className="text-xs font-mono text-white/80 uppercase font-bold tracking-widest">
                  Quick-Apply Theological Swatches:
                </h4>
                <p className="text-[11px] text-white/50 leading-relaxed">
                  Below the pickers, use pre-calibrated preset swatches:
                </p>
                <div className="grid grid-cols-2 lg:grid-cols-3 gap-2 text-[10px] font-mono text-white/40">
                  <div className="p-2 bg-white/5 border border-white/5">⛪ Midnight Liturgical (Navy + Gold)</div>
                  <div className="p-2 bg-white/5 border border-white/5">🔥 Holy Crimson (Wine + Amber)</div>
                  <div className="p-2 bg-white/5 border border-white/5">📜 Solomonic Parchment (Bronze + Tan)</div>
                  <div className="p-2 bg-white/5 border border-white/5">🛸 Cyber Glory (Carbon + Neon Glow)</div>
                  <div className="p-2 bg-white/5 border border-white/5">🍃 Living Garden (Emerald + Green)</div>
                  <div className="p-2 bg-white/5 border border-white/5">❄ Graceful Alabaster (Slate + Ice White)</div>
                </div>
              </div>
            </div>
          )}

          {activeManualSection === 'export' && (
            <div className="space-y-6 animate-fade-in">
              <div className="flex items-center gap-2 pb-3 border-b border-white/10">
                <Download className="w-5 h-5 text-sky-400" />
                <h3 className="text-lg font-bold uppercase tracking-wider text-white">
                  6. Downloader & Export Pipeline
                </h3>
              </div>

              <p className="text-sm text-white/70 leading-relaxed">
                When your adjustments are complete, download your work with raw high fidelity. We support both high-impact digital and physical formats:
              </p>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-3.5 bg-white/5 border border-white/5 space-y-1">
                  <span className="text-[10px] bg-emerald-950 text-emerald-400 font-mono px-2 py-0.5 uppercase tracking-wider font-bold">DIGITAL SHARING</span>
                  <h4 className="text-xs font-mono font-bold text-white uppercase mt-1">Lossless PNG Export</h4>
                  <p className="text-[11px] text-white/55 leading-relaxed">Generates a standard web-safe image file, perfect for WhatsApp statuses, campus broadcast channels, and website banners.</p>
                </div>
                <div className="p-3.5 bg-white/5 border border-white/5 space-y-1">
                  <span className="text-[10px] bg-sky-950 text-sky-400 font-mono px-2 py-0.5 uppercase tracking-wider font-bold">PHYSICAL PRINTING</span>
                  <h4 className="text-xs font-mono font-bold text-sky-300 uppercase mt-1">Vector PDF Export</h4>
                  <p className="text-[11px] text-white/55 leading-relaxed">Compiles the active high-fidelity workspace rendering directly into a structured document file, ready for high-resolution desk printing at local campus printing kiosks.</p>
                </div>
              </div>

              <div className="p-4 bg-yellow-500/10 border border-yellow-500/20 text-yellow-300 text-xs leading-relaxed space-y-1.5 font-sans">
                <strong>💡 PRO-OPERATOR DOWNLOADING ADVICE:</strong>
                <p className="text-yellow-200/80">
                  Ensure the main flyer canvas is fully rendered before clicking export. If you are uploading a manual custom preacher photograph, wait for the background cropping boundaries to load correctly inside the live stage projection, then click download!
                </p>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs font-mono text-white/80 uppercase font-bold tracking-widest">
                  Steps to export:
                </h4>
                <div className="space-y-2 text-xs text-white/55 font-mono">
                  <div className="flex justify-between p-2 bg-[#05070a] border border-white/5">
                    <span>1. Scroll to layout footer control stage</span>
                    <span className="text-[#00FF41]">✓ DONE</span>
                  </div>
                  <div className="flex justify-between p-2 bg-[#05070a] border border-white/5">
                    <span>2. Select 'Export PNG' or 'Print PDF' based on destiny channel</span>
                    <span className="text-sky-400">⚡ CLIENT-SIDE RAW BITMAP</span>
                  </div>
                  <div className="flex justify-between p-2 bg-[#05070a] border border-white/5">
                    <span>3. Locate high-res file in default Downloads system</span>
                    <span className="text-amber-400">📂 READY ON DEVICE</span>
                  </div>
                </div>
              </div>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
