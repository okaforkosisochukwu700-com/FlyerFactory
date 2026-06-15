import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Sparkles, 
  Download, 
  RotateCw, 
  ShieldAlert, 
  Check, 
  Layers, 
  Lock, 
  Layout, 
  ExternalLink,
  Sliders,
  Tv,
  Presentation,
  Calendar,
  Clock,
  MapPin,
  Clipboard,
  Lightbulb,
  UserCheck,
  X,
  Share2,
  Send,
  Bell,
  UserPlus,
  Award,
  Palette,
  FileText
} from 'lucide-react';
import { FlyerData, FlyerType } from './types';
import { FlyerCanvas } from './components/FlyerCanvas';
import { PitchSlideDeck } from './components/PitchSlideDeck';
import { TemplateGallery } from './components/TemplateGallery';
import { UserManual } from './components/UserManual';
import { jsPDF } from 'jspdf';

export default function App() {
  const [activeTab, setActiveTab] = useState<'templates' | 'studio' | 'presentation' | 'manual'>('templates');
  const [flyerType, setFlyerType] = useState<FlyerType>('sunday');
  const [loading, setLoading] = useState<boolean>(false);
  const [copiedPrompt, setCopiedPrompt] = useState<string | null>(null);
  const [apiKeyStatus, setApiKeyStatus] = useState<{ alive: boolean; hasKey: boolean } | null>(null);

  // Interactive Simulation States
  const [activeModal, setActiveModal] = useState<'rsvp' | 'invite' | 'reminder' | 'guide' | 'share_pack' | null>(null);
  const [rsvpName, setRsvpName] = useState<string>("");
  const [rsvpList, setRsvpList] = useState<string[]>(["Bro. Chinedu", "Sis. Chioma", "Bro. Onyeka"]);
  const [rsvpConfirmed, setRsvpConfirmed] = useState<boolean>(false);
  const [copiedStatus, setCopiedStatus] = useState<string | null>(null);
  const [reminderConfig, setReminderConfig] = useState<{ type: 'email' | 'push'; value: string }>({ type: 'email', value: '' });
  const [reminderSet, setReminderSet] = useState<boolean>(false);

  const handleCopyText = (text: string, label: string) => {
    navigator.clipboard.writeText(text);
    setCopiedStatus(label);
    setTimeout(() => setCopiedStatus(null), 2000);
  };

  const handlePrimaryCTA = () => {
    if (flyerType === 'sunday') {
      setActiveModal('rsvp');
    } else if (flyerType === 'revival') {
      setActiveModal('reminder');
    } else if (flyerType === 'bible_study') {
      setActiveModal('guide');
    }
  };

  const handleSecondaryCTA = () => {
    if (flyerType === 'sunday' || flyerType === 'revival') {
      setActiveModal('invite');
    } else if (flyerType === 'bible_study') {
      const bibleText = "2 Timothy 2:15 - Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth.";
      navigator.clipboard.writeText(bibleText);
      setCopiedStatus('bible_verse');
      setTimeout(() => setCopiedStatus(null), 2000);
    }
  };

  const downloadStudyGuide = () => {
    const studyContent = `BIBLE STUDY STUDY DIGEST - CHAPEL OF THE HOLY SPIRIT, ANAMBRA STATE\n` +
      `======================================================\n` +
      `THEME: ${flyerData.theme}\n` +
      `SCRIPTURE: ${flyerData.scripture}\n` +
      `MINISTER: ${flyerData.minister}\n` +
      `DATE: ${flyerData.dateText}\n` +
      `VENUE: ${flyerData.venueCode}\n\n` +
      `SCRIPTURE TEXT (2 Timothy 2:15):\n` +
      `"Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth."\n\n` +
      `STUDY OUTLINE & REFERENCE POINTS:\n` +
      `1. THE WORKMAN'S FOCUS\n` +
      `   - Study and diligent dedication to studying God's holy word.\n` +
      `   - Living a life of intentional holiness that requires zero shame before God.\n\n` +
      `2. RIGHT DIVISION OF TRUTH\n` +
      `   - Navigating original manuscripts (Greek & Hebrew context) with high discipline.\n` +
      `   - Preserving apostolic truths without diluting the sermon message.\n\n` +
      `3. CHAPEL COVENANT WALK (ANAMBRA STATE)\n` +
      `   - Balancing academic rigor with aggressive church participation.\n` +
      `   - Spreading the true Word across all departments on the Uli campus.\n\n` +
      `© 2026 FlyerFactory Covenant Digest. All rights reserved.`;

    const blob = new Blob([studyContent], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `Chapel_Holy_Spirit_Study_Guide_${flyerData.theme.replace(/\s+/g, '_')}.txt`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
  };

  const generateICSFile = () => {
    const icsContent = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//FlyerFactory//NONSGML Church Event//EN",
      "BEGIN:VEVENT",
      `SUMMARY:Chapel of the Holy Spirit - ${flyerData.theme}`,
      `DESCRIPTION:${flyerData.tagline} featuring ${flyerData.minister}`,
      `LOCATION:${flyerData.venueCode}`,
      "DTSTART:20260621T083000Z",
      "DTEND:20260621T113000Z",
      "END:VEVENT",
      "END:VCALENDAR"
    ].join("\r\n");

    const blob = new Blob([icsContent], { type: 'text/calendar' });
    const url = URL.createObjectURL(blob);
    const downloadLink = document.createElement('a');
    downloadLink.href = url;
    downloadLink.download = `Chapel_Holy_Spirit_Reminder.ics`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
    URL.revokeObjectURL(url);
    setReminderSet(true);
  };

  // Initial State configured for Sunday and Revival
  const [flyerData, setFlyerData] = useState<FlyerData>({
    theme: "Persist to Prevail",
    scripture: "Hebrews 10:39",
    minister: "Chapel of the Holy Spirit Ministers Group",
    tagline: "Arise and walk into covenant speed. COOU Uli campus chapel service.",
    dateText: "Sunday, June 21, 2026",
    timeText: "08:00 AM",
    venueCode: "Chapel of the Holy Spirit, COOU Uli Campus, Anambra State",
    ctaPrimary: "Join Us",
    ctaSecondary: "Invite Someone",
    bgColor1: "#0f172a", // Navy
    bgColor2: "#ebd471", // Gold
    raysCount: 14,
    bokehDensity: 24,
    spotlightIntensity: 0.6,
    raysWeight: 1.3,
    noTextWeight: 1.3,
    includeLogo: true,
    subBrand: 'primary',
    showCutout: false,
    cutoutScale: 1.0,
    cutoutPositionX: 0,
    cutoutPositionY: 0,
    ministerPhotoUrl: "",
    ministerPhotoPreset: "vector_classic",
    // Integrated QR Code Defaults
    showQrCode: true,
    qrCodeUrl: "https://coou.edu.ng/chapel-registration",
    qrCodeSize: 120,
    qrCodePosition: "bottom_right",
    qrCodeXOffset: 0,
    qrCodeYOffset: 0,
  });

  // Custom AI prompt topic searched server-side
  const [aiTopic, setAiTopic] = useState<string>("Abundance and Restoration");
  const [customPromptGuidance, setCustomPromptGuidance] = useState<string>("");
  const [fontTesterText, setFontTesterText] = useState<string>("Chapel of the Holy Spirit Uli");

  const [taglineSuggestions, setTaglineSuggestions] = useState<string[]>([]);
  const [fetchingTaglines, setFetchingTaglines] = useState<boolean>(false);

  const handleSuggestTagline = async () => {
    setFetchingTaglines(true);
    try {
      const response = await fetch('/api/suggest-tagline', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          theme: flyerData.theme || aiTopic,
          type: flyerType
        }),
      });
      const data = await response.json();
      if (data.success && data.suggestions) {
        setTaglineSuggestions(data.suggestions);
      }
    } catch (err) {
      console.error("Failed to fetch tagline suggestions:", err);
    } finally {
      setFetchingTaglines(false);
    }
  };

  // Check backend server health and Gemini API key presence
  useEffect(() => {
    fetch('/api/health')
      .then(res => res.json())
      .then(data => {
        setApiKeyStatus({ alive: true, hasKey: data.hasGeminiKey });
      })
      .catch(() => {
        setApiKeyStatus({ alive: false, hasKey: false });
      });
  }, []);

  // Update dates and details template states on stream selection
  const handleFlyerTypeChange = (type: FlyerType) => {
    setFlyerType(type);
    
    if (type === 'sunday') {
      setFlyerData(prev => ({
        ...prev,
        theme: "Persist to Prevail",
        scripture: "Hebrews 10:39",
        minister: "Chapel of the Holy Spirit Ministers Group",
        tagline: "We are not of them that draw back unto perdition, but of them that believe.",
        dateText: "Sunday, June 21, 2026",
        timeText: "08:30 AM",
        venueCode: "Chapel of the Holy Spirit, COOU Uli Campus, Anambra State",
        ctaPrimary: "Join Us",
        ctaSecondary: "Invite Someone",
        bgColor1: "#0f172a",
        bgColor2: "#ebd471",
        raysCount: 14,
        bokehDensity: 24,
        spotlightIntensity: 0.6,
        showCutout: false,
      }));
    } else if (type === 'revival') {
      setFlyerData(prev => ({
        ...prev,
        theme: "Divine Encounter",
        scripture: "Isaiah 40:31",
        minister: "Ven. Elochukwu Onyebuchi JP",
        tagline: "Fresh gold revival fire breaking administrative limits on campus.",
        dateText: "Wednesday, June 17, 2026",
        timeText: "04:30 PM",
        venueCode: "Chapel of the Holy Spirit, COOU Uli, Anambra State",
        ctaPrimary: "Set Reminder",
        ctaSecondary: "Share Flyer",
        bgColor1: "#111827", // Dark Gray
        bgColor2: "#f59e0b", // Amber
        raysCount: 18,
        bokehDensity: 32,
        spotlightIntensity: 0.8,
        showCutout: true, // Auto show cutout avatar placeholder on revival
      }));
    } else if (type === 'bible_study') {
      // UNLOCKED STREAM CONFIG
      setFlyerData(prev => ({
        ...prev,
        theme: "Digging Deep Guide",
        scripture: "2 Timothy 2:15",
        minister: "Chapel Theological Guild",
        tagline: "Unlocking dynamic dimensions of truth. COOU Uli campus study focus.",
        dateText: "Monday, June 15, 2026",
        timeText: "05:00 PM",
        venueCode: "Chapel of the Holy Spirit, COOU Uli Campus, Anambra State",
        ctaPrimary: "Download Guide",
        ctaSecondary: "Copy Bible Verses",
        bgColor1: "#4c0519", // crimson red
        bgColor2: "#ebd471",
        showCutout: false,
      }));
    }
  };

  const handleMinisterPhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const base64 = event.target?.result as string;
      setFlyerData(prev => ({
        ...prev,
        ministerPhotoUrl: base64,
        ministerPhotoPreset: 'custom_upload',
        showCutout: true
      }));
    };
    reader.readAsDataURL(file);
  };

  // Check if a given string looks like a professional or clerical title
  const containsPreacherTitle = (val: string): boolean => {
    if (!val) return false;
    const lowercase = val.toLowerCase();
    const titles = [
      'pastor', 'evang', 'evangelist', 'apostle', 'prophet', 'bishop', 
      'rev', 'reverend', 'minister', 'bro', 'brother', 'sis', 'sister', 
      'dr', 'doc', 'elder', 'deacon', 'deaconess', 'teacher', 'ven', 'venerable'
    ];
    return titles.some(title => new RegExp('\\b' + title + '\\b').test(lowercase));
  };

  // Contacts the server-side Gemini 3.5 API to brainstorm sermon titles and visuals
  const handleAIGeneration = async () => {
    setLoading(true);
    try {
      const response = await fetch('/api/generate-flyer-data', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sType: flyerType,
          topic: aiTopic,
          customPrompt: customPromptGuidance
        })
      });

      const res = await response.json();
      if (res.success && res.data) {
        setFlyerData(prev => ({
          ...prev,
          theme: res.data.theme,
          scripture: res.data.scripture,
          minister: res.data.minister,
          tagline: res.data.tagline,
          ctaPrimary: res.data.cta_primary,
          ctaSecondary: res.data.cta_secondary,
          bgColor1: res.data.bgColor1,
          bgColor2: res.data.bgColor2,
          raysCount: res.data.raysCount,
          bokehDensity: res.data.bokehDensity,
          spotlightIntensity: res.data.spotlightIntensity
        }));
      }
    } catch (err) {
      console.error("Failed to generate content:", err);
    } finally {
      setLoading(false);
    }
  };

  // Prompts Stability AI backgrounds from client (Display text only with copy button)
  const prompts = {
    sunday: `Modern church flyer background, golden light rays bursting from center, luxurious deep navy to gold gradient, subtle bokeh particles, clean negative space center and bottom for text overlay, high contrast, photorealistic lighting, 8k, professional church media design, WhatsApp optimized, vertical layout, no text, no logo, no people. Negative prompt: blurry, low-res, text, words, letters, watermark, logo, pastor photo, cluttered, busy`,
    revival: `Modern church revival flyer background, dynamic golden light rays with energy, warm amber and orange glow, spotlight effect from top, empty space right side for minister photo cutout, empty space bottom for text overlay, motion blur elements, high contrast, dramatic lighting, 8k, professional church media, WhatsApp optimized, vertical layout, no text, no logo, no people. Negative prompt: blurry, low-res, text, words, letters, watermark, logo, cluttered, dark`,
    bible_study: `Modern bible study group flyer background, deep crimson and dark burgundy red theme with soft glowing candle light, rich theological background elements, warm gold particles, clean layout design, vertical 8k christian media design, no text, no logo, no people. Negative prompt: blurry, low-res, text, words, letters, watermark, logo`
  };

  const copyToClipboard = (text: string, type: 'sunday' | 'revival' | 'bible_study') => {
    navigator.clipboard.writeText(text);
    setCopiedPrompt(type);
    setTimeout(() => setCopiedPrompt(null), 2000);
  };

  // Trigger real-time HTML5 Canvas render PNG export
  const downloadHighResFlyer = () => {
    const canvas = document.getElementById('flyer-rendering-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    const dataUrl = canvas.toDataURL('image/png');
    const downloadLink = document.createElement('a');
    downloadLink.href = dataUrl;
    // Format download name cleanly
    downloadLink.download = `FlyerFactory_${flyerType}_COOU_${flyerData.theme.replace(/\s+/g, '_')}.png`;
    document.body.appendChild(downloadLink);
    downloadLink.click();
    document.body.removeChild(downloadLink);
  };

  // Trigger real-time HTML5 Canvas render PDF export for high-quality printing
  const downloadHighResPDF = () => {
    const canvas = document.getElementById('flyer-rendering-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    try {
      const imgWidth = canvas.width;
      const imgHeight = canvas.height;

      // Initialize PDF with dynamic pixel dimensions to fit perfectly without margins
      const pdf = new jsPDF({
        orientation: imgWidth > imgHeight ? 'landscape' : 'portrait',
        unit: 'px',
        format: [imgWidth, imgHeight]
      });

      const dataUrl = canvas.toDataURL('image/png');
      pdf.addImage(dataUrl, 'PNG', 0, 0, imgWidth, imgHeight, undefined, 'FAST');
      
      const filename = `FlyerFactory_${flyerType}_COOU_${flyerData.theme.replace(/\s+/g, '_')}.pdf`;
      pdf.save(filename);
    } catch (error) {
      console.error("PDF export failed:", error);
    }
  };

  const getCompiledTextDetails = () => {
    const signature = flyerData.customSignature !== undefined 
      ? flyerData.customSignature 
      : "Rendered via FlyerFactory.ai — Chapel of the Holy Spirit Church Media Suite, Anambra State";

    const list = [
      `🔥 CHAPEL OF THE HOLY SPIRIT • COOU CAMPUS, ANAMBRA STATE 🔥`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📖 EVENT TYPE: ${flyerType === 'sunday' ? 'SUNDAY SPECIAL OUTREACH' : flyerType === 'revival' ? 'MID-WEEK IMPACT REVIVAL' : 'GLORIOUS MONDAY BIBLE STUDY'}`,
      `🎙️ SERMON/STUDY THEME: ${flyerData.theme.toUpperCase()}`,
      `📖 SCRIPTURE REFERENCE: ${flyerData.scripture}`,
      `🗣️ LED BY / SPEAKER: ${flyerData.minister}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `📅 DATE SCHEDULED: ${flyerData.dateText.toUpperCase()}`,
      `⏰ SERVICE TIME: ${flyerData.timeText}`,
      `📍 CALL CAMPUS LOCATION: ${flyerData.venueCode.toUpperCase()}`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `"${flyerData.tagline}"`,
      `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━`,
      `🔗 CTA ACTIONS: ${flyerData.ctaPrimary.toUpperCase()} | ${flyerData.ctaSecondary.toUpperCase()}`
    ];

    if (signature.trim()) {
      list.push(`\n${signature.trim()}`);
    }

    return list.join('\n');
  };

  const shareUnifiedPack = async () => {
    const canvas = document.getElementById('flyer-rendering-canvas') as HTMLCanvasElement | null;
    if (!canvas) return;

    const textPayload = getCompiledTextDetails();

    // 1. Double Copy + Download Action
    downloadHighResFlyer();
    await navigator.clipboard.writeText(textPayload);
    setCopiedStatus('media_bundle');
    setTimeout(() => setCopiedStatus(null), 3000);

    // 2. Try native mobile share if browser supports it
    try {
      const blob = await new Promise<Blob | null>(resolve => canvas.toBlob(resolve, 'image/png'));
      if (blob) {
        const file = new File([blob], `Chapel_Holy_Spirit_${flyerType}_Flyer.png`, { type: 'image/png' });
        if (navigator.canShare && navigator.canShare({ files: [file] })) {
          await navigator.share({
            files: [file],
            text: textPayload,
            title: `Chapel of the Holy Spirit - ${flyerData.theme}`
          });
          return;
        }
      }
    } catch (e) {
      console.warn("Native file share bypassed, falling back to instant double-action copies", e);
    }

    // 3. Open WhatsApp link as ultimate fallback trigger
    setTimeout(() => {
      const whatsappUrl = `https://api.whatsapp.com/send?text=${encodeURIComponent(textPayload)}`;
      window.open(whatsappUrl, '_blank');
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#05070a] text-white flex flex-col font-sans selection:bg-[#00FF41] selection:text-black">
      
      {/* 1. EDITORIAL APP TOP BAR */}
      <header className="border-b border-white/10 bg-[#05070a]/80 backdrop-blur-md px-6 py-5 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-6">
          
          {/* Editorial Logo Brand Frame */}
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#00FF41] rounded-full flex items-center justify-center">
              <svg className="w-6 h-6 text-black" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2L2 12l10 10 10-10L12 2z"/></svg>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-bold tracking-tighter uppercase italic leading-none text-white">
                  FlyerFactory<span className="text-[#00FF41]">.ai</span>
                </h1>
                <span className="font-mono text-[9px] bg-white/10 border border-white/20 text-white/80 font-bold px-2 py-0.5 uppercase tracking-widest">
                  COOU Uli Campus
                </span>
              </div>
              <p className="text-[10px] text-white/50 uppercase tracking-[0.15em] mt-1">
                The Technical Moat: Dual-Engine Hybrid (Stable Diffusion XL + Client-Side Dynamic Overlays)
              </p>
            </div>
          </div>

          {/* Editorial Mode Selectors */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setActiveTab('templates')}
              className={`px-5 py-2 font-black text-xs tracking-widest uppercase transition-colors ${
                activeTab === 'templates'
                  ? 'bg-[#00FF41] text-black font-bold'
                  : 'bg-transparent text-[#00FF41] border border-[#00FF41]/30 hover:border-[#00FF41]'
              }`}
            >
              Template Altar
            </button>
            <button
              onClick={() => setActiveTab('studio')}
              className={`px-5 py-2 font-black text-xs tracking-widest uppercase transition-colors ${
                activeTab === 'studio'
                  ? 'bg-white text-black font-bold'
                  : 'bg-transparent text-white border border-white/20 hover:border-white'
              }`}
            >
              Flyer Studio
            </button>
            <button
              onClick={() => setActiveTab('presentation')}
              className={`px-5 py-2 font-black text-xs tracking-widest uppercase transition-all ${
                activeTab === 'presentation'
                  ? 'bg-[#FFD700] text-black font-bold'
                  : 'bg-transparent text-white border border-white/20 hover:border-white'
              }`}
            >
              Pitch Deck
            </button>
            <button
              onClick={() => setActiveTab('manual')}
              className={`px-5 py-2 font-black text-xs tracking-widest uppercase transition-all ${
                activeTab === 'manual'
                  ? 'bg-sky-500 text-black font-bold shadow-[0_0_12px_rgba(14,165,233,0.3)]'
                  : 'bg-transparent text-sky-400 border border-sky-400/25 hover:border-sky-400'
              }`}
            >
              Operator Manual
            </button>
          </div>

          {/* Engine Connection Status Badge */}
          <div className="hidden lg:flex flex-col items-end">
            <span className="text-[10px] text-white/50 uppercase tracking-[0.2em]">Engine Status</span>
            <span className={`text-sm font-mono ${apiKeyStatus?.hasKey ? 'text-[#00FF41]' : 'text-[#FFD700]'}`}>
              {apiKeyStatus?.hasKey ? 'STABILITY_AI_CONNECTED' : 'LOCAL_SIMULATOR_ACTIVE'}
            </span>
          </div>

        </div>
      </header>

      {/* 2. BODY CONTENT */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-6 lg:p-8">
        
        {activeTab === 'presentation' ? (
          /* Presentation Pitch Deck Tab View */
          <div className="space-y-6">
            <div className="bg-white/5 border border-white/10 rounded-none p-6 relative">
              <div className="absolute top-4 right-4 font-mono text-[9px] text-[#00FF41] uppercase tracking-[0.2em] font-bold">DEMO PLAYBOOK_</div>
              <h2 className="text-xl font-bold tracking-tighter text-white mb-2 uppercase italic">Hackathon Demo Playbook</h2>
              <p className="text-white/80 text-sm leading-relaxed max-w-4xl">
                COOU Uli lies in Anambra State, Nigeria, where internet bandwidth can be expensive for campus flyers.
                FlyerFactory solves layout overhead with our dual-stream system: 
                <strong className="text-[#00FF41]"> AI backgrounds</strong> that are dynamically prompted with lighting weights, 
                and <strong className="text-[#FFD700]">100% brand-locked overlays</strong> rendered programmatically on the client canvas, bypassing manual design bottlenecks entirely.
              </p>
            </div>
            <PitchSlideDeck />
          </div>
        ) : activeTab === 'manual' ? (
          /* Beautiful Dedicated User/Operator Manual Page */
          <UserManual 
            onGoToStudio={() => setActiveTab('studio')}
            onGoToTemplates={() => setActiveTab('templates')}
          />
        ) : activeTab === 'templates' ? (
          /* Beautiful Dedicated Templates Playground */
          <TemplateGallery
            onSelectTemplate={(templateData, type) => {
              setFlyerData(templateData);
              setFlyerType(type);
              setActiveTab('studio');
            }}
            currentFlyerData={flyerData}
          />
        ) : (
          /* Main Studio Workspace Tab View */
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEFT CONTROL PANEL (Cols 5) */}
            <div className="lg:col-span-5 space-y-6">
              
              {/* Stream Switcher Widget */}
              <div className="bg-white/5 border border-white/10 rounded-none p-5 relative overflow-hidden">
                <div className="absolute top-2 right-3 font-mono text-[8px] tracking-widest text-[#00FF41]">SYSTEM_MAPPING</div>
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/50 mb-3 flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#00FF41]" />
                  Select Stream & Template Mode
                </h3>
                
                <div className="grid grid-cols-3 gap-2">
                  <button
                    onClick={() => handleFlyerTypeChange('sunday')}
                    className={`flex flex-col items-center justify-center p-3 rounded-none border text-center transition-all ${
                      flyerType === 'sunday'
                        ? 'bg-[#FFD700]/10 border-[#FFD700] text-[#FFD700]'
                        : 'bg-black/40 border-white/10 text-white/50 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <Sparkles className="w-5 h-5 mb-1.5" />
                    <span className="font-sans text-xs font-bold uppercase tracking-wider">Sunday</span>
                    <span className="font-mono text-[8px] opacity-70 mt-1">Creative AI</span>
                  </button>

                  <button
                    onClick={() => handleFlyerTypeChange('revival')}
                    className={`flex flex-col items-center justify-center p-3 rounded-none border text-center transition-all ${
                      flyerType === 'revival'
                        ? 'bg-orange-500/10 border-orange-500 text-orange-400'
                        : 'bg-black/40 border-white/10 text-white/50 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <Sliders className="w-5 h-5 mb-1.5" />
                    <span className="font-sans text-xs font-bold uppercase tracking-wider">Wed Rev</span>
                    <span className="font-mono text-[8px] opacity-70 mt-1">Creative AI</span>
                  </button>

                  <button
                    onClick={() => handleFlyerTypeChange('bible_study')}
                    className={`flex flex-col items-center justify-center p-3 rounded-none border text-center transition-all ${
                      flyerType === 'bible_study'
                        ? 'bg-rose-950/20 border-[#00FF41] text-[#00FF41]'
                        : 'bg-black/40 border-white/10 text-white/50 hover:text-white hover:border-white/30'
                    }`}
                  >
                    <Sparkles className="w-5 h-5 mb-1.5 text-rose-400" />
                    <span className="font-sans text-xs font-bold uppercase tracking-wider">Mon Bible</span>
                    <span className="font-mono text-[8px] text-[#00FF41] font-bold mt-1">Unlocked</span>
                  </button>
                </div>

                {/* Subtext describing stream choice */}
                <div className="mt-3.5 p-3.5 bg-black/50 border border-white/10 text-xs text-white/80">
                  {flyerType === 'bible_study' ? (
                    <p className="flex items-start gap-2 text-[#00FF41] font-mono text-[11px] leading-relaxed">
                      <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5 text-[#00FF41]" />
                      <span>
                        <strong className="text-white uppercase tracking-wider">Study Stream Unlocked:</strong> Monday Bible Study utilizes our creative stream! AI background prompts, topics, scriptures, and overlays are now fully customizable.
                      </span>
                    </p>
                  ) : (
                    <p className="flex items-start gap-2 text-[#00FF41] font-mono text-[11px] leading-relaxed">
                      <Sparkles className="w-4 h-4 flex-shrink-0 mt-0.5" />
                      <span>
                        <strong className="text-white uppercase tracking-wider">Creative mode active:</strong> Dynamic SDXL backgrounds overlaid with custom Montserrat typography and stamp logo stamp dynamically.
                      </span>
                    </p>
                  )}
                </div>
              </div>

              {/* Server-Side Gemini Content Generator Panel */}
              <div className="bg-white/5 border border-white/10 rounded-none p-5 relative">
                <div className="absolute top-2 right-3 font-mono text-[8px] tracking-widest text-[#00FF41]">COOU_GEN_3.5</div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/50 flex items-center gap-1.5">
                    <Lightbulb className="w-4 h-4 text-[#FFD700]" />
                    Sermon AI Theme Planner
                  </h3>
                  <span className="text-[10px] uppercase font-mono font-bold text-[#00FF41]">POWERED BY GEMINI</span>
                </div>

                <div className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-mono font-bold text-zinc-400 mb-1.5">
                      THEOLOGICAL THEME KEYWORD (INPUT)
                    </label>
                    <input
                      type="text"
                      value={aiTopic}
                      onChange={(e) => setAiTopic(e.target.value)}
                      placeholder="e.g. Divine Favor, Grace, Covenant Speed"
                      className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 flex items-center justify-between uppercase tracking-[0.15em]">
                      <span>SPECIAL WORKSPACE INSTRUCTIONS</span>
                      <span className="text-[9px] text-white/40 font-normal">Optional</span>
                    </label>
                    <input
                      type="text"
                      value={customPromptGuidance}
                      onChange={(e) => setCustomPromptGuidance(e.target.value)}
                      placeholder="e.g. Include Ven. Elochukwu name, make it highly dramatic"
                      className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />
                  </div>

                  <button
                    onClick={handleAIGeneration}
                    disabled={loading}
                    className="w-full flex items-center justify-center gap-2 py-2.5 px-4 rounded-none text-black font-black bg-[#FFD700] hover:bg-[#00FF41] text-xs uppercase tracking-widest disabled:opacity-40 hover:scale-[1.01] transition-all"
                  >
                    {loading ? (
                      <>
                        <RotateCw className="w-4 h-4 animate-spin text-black" />
                        Generating Church Copy...
                      </>
                    ) : (
                      <>
                        <Sparkles className="w-4 h-4 text-black font-extrabold" />
                        Brainstorm Sermon Ideas via AI
                      </>
                    )}
                  </button>

                  <p className="text-[10px] font-mono text-white/50 text-center leading-relaxed">
                    Uses server-side Gemini 3.5 to suggest matching sermon titles, scriptures, taglines, and backgrounds instantly!
                  </p>
                </div>
              </div>

              {/* TEXT OVERLAY & COORDINATES ADJUSTERS */}
              <div className="bg-white/5 border border-white/10 rounded-none p-5 space-y-4">
                <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/50 pb-2 border-b border-white/10">
                  Custom Overlay Brand Parameters
                </h3>

                <div className="space-y-4">
                  {/* Theme Input */}
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                      SERMON TOPIC / THEME TITLE
                    </label>
                    <input
                      type="text"
                      value={flyerData.theme}
                      onChange={(e) => setFlyerData({ ...flyerData, theme: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />
                  </div>

                  {/* Scripture Input */}
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                      CITATIONAL SCRIPTURE Citations
                    </label>
                    <input
                      type="text"
                      value={flyerData.scripture}
                      onChange={(e) => setFlyerData({ ...flyerData, scripture: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />
                  </div>

                  {/* Tagline citation */}
                  <div>
                    <div className="flex items-center justify-between mb-1.5">
                      <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.15em]">
                        TAGLINE COPY (SUBTITLE DESCRIPTION)
                      </label>
                      <button
                        type="button"
                        onClick={handleSuggestTagline}
                        disabled={fetchingTaglines}
                        className="px-2 py-0.5 bg-[#00FF41]/10 hover:bg-[#00FF41]/20 active:bg-[#00FF41]/30 border border-[#00FF41]/30 text-[#00FF41] font-mono text-[9px] uppercase font-bold cursor-pointer transition-all flex items-center gap-1 disabled:opacity-50"
                      >
                        <Sparkles className={`w-2.5 h-2.5 ${fetchingTaglines ? 'animate-spin' : ''}`} />
                        {fetchingTaglines ? 'Suggesting...' : '✨ AI Suggest'}
                      </button>
                    </div>
                    <textarea
                      rows={2}
                      value={flyerData.tagline}
                      onChange={(e) => setFlyerData({ ...flyerData, tagline: e.target.value })}
                      className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                      placeholder="Enter a brief church tagline or subtitle description..."
                    />

                    {/* Render suggested taglines if any exist */}
                    {taglineSuggestions.length > 0 && (
                      <div className="mt-1.5 p-2 bg-black/40 border border-white/10 space-y-1.5">
                        <div className="text-[8px] font-mono font-bold text-[#FFD700] uppercase tracking-wider flex items-center justify-between">
                          <span>💡 Suggested Catchphrases (Click to Use):</span>
                          <button 
                            type="button" 
                            onClick={() => setTaglineSuggestions([])} 
                            className="text-white/40 hover:text-white/80 text-[8px] uppercase underline cursor-pointer"
                          >
                            Clear
                          </button>
                        </div>
                        <div className="space-y-1">
                          {taglineSuggestions.map((suggestion, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                setFlyerData({ ...flyerData, tagline: suggestion });
                                setTaglineSuggestions([]); // auto-dismiss after selection
                              }}
                              className="w-full text-left p-1 text-[10px] font-sans text-white/85 hover:bg-[#00FF41]/10 hover:text-white hover:border-[#00FF41]/30 border border-white/5 transition-all cursor-pointer block leading-tight rounded-none"
                            >
                              "{suggestion}"
                            </button>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Minister Name */}
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                      PREACHER / HOST / MINISTER NAME
                    </label>
                    <input
                      type="text"
                      value={flyerData.minister}
                      onChange={(e) => {
                        const nextName = e.target.value;
                        const previouslyPredicted = flyerData.smartPhotoPredicted;
                        
                        // If title matches and they haven't had the warning before, auto-toggle cutout to true
                        let showCutVal = flyerData.showCutout;
                        let predictedVal = previouslyPredicted;
                        
                        if (containsPreacherTitle(nextName) && !previouslyPredicted) {
                          showCutVal = true;
                          predictedVal = true;
                        }
                        
                        setFlyerData({ 
                          ...flyerData, 
                          minister: nextName,
                          showCutout: showCutVal,
                          smartPhotoPredicted: predictedVal
                        });
                      }}
                      className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />

                    {/* Customizable Preacher Subtitles/Credentials */}
                    <div className="mt-3.5 pt-3 border-t border-white/5 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="block text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.15em]">
                          Preacher Credentials / Sub-text
                        </label>
                        <span className="text-[8px] text-[#FFD700] font-mono leading-none">Optional</span>
                      </div>
                      <p className="text-[9px] text-white/45 leading-normal font-sans">
                        Customize what is written under the preacher's name on the flyer. Leave empty to display <strong>nothing</strong> under the name!
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                        <div>
                          <label className="block text-[8px] font-mono text-white/40 uppercase tracking-wider mb-1">
                            Credential Line 1
                          </label>
                          <input
                            type="text"
                            value={flyerData.ministerSubtitle ?? ""}
                            onChange={(e) => setFlyerData({ ...flyerData, ministerSubtitle: e.target.value })}
                            placeholder={flyerType === 'bible_study' ? "Insightful Teacher & Theological Scholar" : flyerType === 'sunday' ? "Lead Pastor & Devoted Apostolic Shepherd" : "Anointed Envoy & Vessel of Honor"}
                            className="w-full px-2.5 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                          />
                        </div>

                        {flyerData.showCutout && (
                          <div>
                            <label className="block text-[8px] font-mono text-white/40 uppercase tracking-wider mb-1">
                              Credential Line 2 (Cutout only)
                            </label>
                            <input
                              type="text"
                              value={flyerData.ministerSubtitle2 ?? ""}
                              onChange={(e) => setFlyerData({ ...flyerData, ministerSubtitle2: e.target.value })}
                              placeholder={flyerType === 'bible_study' ? "Unlocking divine scripture with deep clarity" : flyerType === 'sunday' ? "Gathering modern students into glorious presence" : "Empowered for Great Deliverance & Speed"}
                              className="w-full px-2.5 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                            />
                          </div>
                        )}
                      </div>

                      {/* Button to quickly reset to standard defaults or clear fully */}
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, ministerSubtitle: undefined, ministerSubtitle2: undefined })}
                          className="px-2 py-0.5 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 font-mono text-[9px] uppercase transition cursor-pointer"
                        >
                          Use Category Defaults
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, ministerSubtitle: "", ministerSubtitle2: "" })}
                          className="px-2 py-0.5 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 font-mono text-[9px] uppercase transition cursor-pointer"
                        >
                          Clear (Leave Blank)
                        </button>
                      </div>
                    </div>

                    {/* Predictive AI Picture Suggestion Row */}
                    {containsPreacherTitle(flyerData.minister) && (
                      <div className="mt-2.5 p-2.5 bg-[#00FF41]/10 border border-[#00FF41]/20 rounded-none flex items-center justify-between gap-3 animate-fade-in">
                        <div>
                          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#00FF41] uppercase tracking-wider font-bold">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41] animate-ping" />
                            🪄 Preacher Title Detected
                          </div>
                          <div className="text-[9px] font-sans text-white/70 mt-0.5 leading-relaxed">
                            Should we include a portrait of the guest preacher on the flyer card?
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, showCutout: !flyerData.showCutout })}
                          className={`flex-shrink-0 px-2 py-1 text-[10px] font-mono font-bold uppercase transition rounded-none ${flyerData.showCutout ? 'bg-[#ff0055] text-white hover:bg-[#d60044]' : 'bg-[#00FF41] text-[#05070a] hover:bg-[#00d035]'}`}
                        >
                          {flyerData.showCutout ? "Turn Off" : "Turn On"}
                        </button>
                      </div>
                    )}

                    {/* Interactive Minister Portrait Customizer panel */}
                    {flyerData.showCutout && (
                      <div className="mt-3 p-3 bg-white/[0.02] border border-white/15 rounded-none space-y-3">
                        <div className="text-[9px] font-mono text-[#00FF41] uppercase tracking-[0.1em] font-bold">
                          ⚡ Portrait Photo & Altar customization
                        </div>
                        
                        {/* Selector for pre-loaded styles */}
                        <div>
                          <label className="block text-[8px] font-mono text-white/50 mb-1 uppercase">
                            Visual Preset Style
                          </label>
                          <select
                            value={flyerData.ministerPhotoPreset || 'vector_classic'}
                            onChange={(e) => setFlyerData({ ...flyerData, ministerPhotoPreset: e.target.value as any })}
                            className="w-full px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                          >
                            <option value="vector_classic">👤 Classic Wireframe Silhouette (Default)</option>
                            <option value="vector_bishop">🏛️ Prestige Liturgical Robes & Gold Cross</option>
                            <option value="vector_youth">🎙️ Dynamic Youth Presenter with Headset</option>
                            <option value="vector_female">👩 Modern Female Speaker Silhouette</option>
                            {flyerData.ministerPhotoUrl && (
                              <option value="custom_upload">📸 Custom Portrait Image File</option>
                            )}
                          </select>
                        </div>

                        {/* Drag and Drop File Direct Binary Uploader */}
                        <div className="space-y-2">
                          <label className="block text-[8px] font-mono text-white/50 uppercase">
                            Upload Minister Photo
                          </label>
                          
                          <div className="flex items-center gap-3">
                            {/* Hidden native input */}
                            <label className="flex-1 cursor-pointer flex flex-col items-center justify-center p-3 border border-dashed border-white/20 bg-black/40 hover:bg-black/60 hover:border-[#00FF41]/50 transition-colors">
                              <input
                                type="file"
                                accept="image/*"
                                onChange={handleMinisterPhotoUpload}
                                className="hidden"
                              />
                              <div className="flex items-center gap-1.5 text-white/80 text-[10px] font-mono">
                                📎 <span className="underline">Choose Image file</span>
                              </div>
                              <span className="text-[8px] text-white/40 font-sans mt-0.5">JPEG, PNG, WebP allowed</span>
                            </label>

                            {/* Mini Thumbnail view if photo is uploaded */}
                            {flyerData.ministerPhotoUrl && (
                              <div className="flex flex-col items-center gap-1 flex-shrink-0">
                                <div className="w-12 h-12 rounded-full overflow-hidden border border-white/20 bg-slate-900 relative">
                                  <img 
                                    src={flyerData.ministerPhotoUrl} 
                                    alt="Minister Thumb"
                                    className="w-full h-full object-cover"
                                    referrerPolicy="no-referrer"
                                  />
                                </div>
                                <button
                                  type="button"
                                  onClick={() => setFlyerData(prev => ({
                                    ...prev,
                                    ministerPhotoUrl: "",
                                    ministerPhotoPreset: "vector_classic"
                                  }))}
                                  className="text-[8px] font-mono text-red-400 hover:underline uppercase"
                                >
                                  Delete
                                </button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Schedulers (Dates / Times / Venues) */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                        EVENT START DATE TEXT
                      </label>
                      <input
                        type="text"
                        value={flyerData.dateText}
                        onChange={(e) => setFlyerData({ ...flyerData, dateText: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                        EVENT TIME STAMP
                      </label>
                      <input
                        type="text"
                        value={flyerData.timeText}
                        onChange={(e) => setFlyerData({ ...flyerData, timeText: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                      />
                    </div>
                  </div>

                  {/* Venue location code */}
                  <div>
                    <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                      COORD VENUE SITE (COOU ULI CAMPUS)
                    </label>
                    <input
                      type="text"
                      value={flyerData.venueCode}
                      onChange={(e) => setFlyerData({ ...flyerData, venueCode: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-none bg-[#05070a] border border-white/20 text-white text-sm focus:outline-none focus:border-[#00FF41]"
                    />
                  </div>

                  {/* CTA Inputs */}
                  <div className="grid grid-cols-2 gap-3.5">
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                        CTA PRIMARY TEXT
                      </label>
                      <input
                        type="text"
                        value={flyerData.ctaPrimary}
                        onChange={(e) => setFlyerData({ ...flyerData, ctaPrimary: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-[0.15em]">
                        CTA SECONDARY TEXT
                      </label>
                      <input
                        type="text"
                        value={flyerData.ctaSecondary}
                        onChange={(e) => setFlyerData({ ...flyerData, ctaSecondary: e.target.value })}
                        className="w-full px-3.5 py-2 rounded-none bg-[#05070a] border border-white/20 text-white text-xs focus:outline-none focus:border-[#00FF41]"
                      />
                    </div>
                  </div>

                  {/* TOGGLES BRAND COMPLIANCE */}
                  <div className="pt-3 border-t border-white/10 space-y-2.5">
                    <label className="block text-[10px] font-mono font-bold text-[#00FF41] uppercase tracking-[0.15em]">
                      COOU CAMPUS ALIGNED ENFORCEMENTS
                    </label>

                    {/* Logo Lock */}
                    <label className="flex items-center gap-3 cursor-pointer text-xs font-sans text-white/80">
                      <input
                        type="checkbox"
                        checked={flyerData.includeLogo}
                        onChange={(e) => setFlyerData({ ...flyerData, includeLogo: e.target.checked })}
                        className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0"
                      />
                      <span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
                        Overlay Green Cross Logo Stamp
                      </span>
                    </label>

                    {/* Cutout Lock */}
                    <label className="flex items-center gap-3 cursor-pointer text-xs font-sans text-white/80">
                      <input
                        type="checkbox"
                        checked={flyerData.showCutout}
                        onChange={(e) => setFlyerData({ ...flyerData, showCutout: e.target.checked })}
                        className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0"
                      />
                      <span className="flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider">
                        Include Minister Silhouette Cutout
                      </span>
                    </label>
                  </div>

                  {/* PREMIUM EYE-CANDY FLYER DESIGNS */}
                  <div className="pt-3 border-t border-white/10 space-y-4">
                    <label className="block text-[10px] font-mono font-bold text-[#FFD700] uppercase tracking-[0.15em] flex items-center gap-1.5">
                      <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#FFD700] animate-pulse" />
                      ★ Premium Flyer Design Customizer (3 Categories)
                    </label>

                    {/* THEME PICKER */}
                    <div className="p-3 bg-white/5 border border-[#fbbf24]/30 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="block text-[10px] font-mono font-bold text-[#ebf8fa] uppercase tracking-wider flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-[#fbbf24] animate-pulse" />
                          ★ 1-Click Design Theme Picker
                        </label>
                        <span className="text-[8px] bg-[#fbbf24]/10 text-[#fbbf24] px-1.5 py-0.5 font-mono font-bold uppercase">
                          PRESETS
                        </span>
                      </div>
                      <p className="text-[9px] text-white/55 leading-normal font-sans">
                        Instantly transform layouts, font combinations, textured overlays, and procedural lighting on the live canvas with styled presets:
                      </p>

                      <div className="grid grid-cols-2 gap-2 pt-1">
                        {[
                          {
                            title: "Anambra Palms",
                            desc: "Warm dusk sunset palms",
                            type: "revival",
                            badge: "🌅 SUNSET",
                            data: {
                              backgroundPreset: "anambra_sunset",
                              designStyle: "centered",
                              fontPairing: "futuristic",
                              bgColor1: "#1a0c2e",
                              bgColor2: "#ebd471",
                              textureStyle: "diagonal_retro_stripes",
                              spotlightIntensity: 0.8
                            }
                          },
                          {
                            title: "Holy Cross Sacred",
                            desc: "Midnight woodbeam cross",
                            type: "sunday",
                            badge: "✝ LITURGICAL",
                            data: {
                              backgroundPreset: "cross_spotlight",
                              designStyle: "centered",
                              fontPairing: "editorial",
                              bgColor1: "#020617",
                              bgColor2: "#fbbf24",
                              textureStyle: "cosmic_smoke_haze",
                              spotlightIntensity: 0.7
                            }
                          },
                          {
                            title: "Cathedral Glass",
                            desc: "Stained gothic lancets",
                            type: "sunday",
                            badge: "🏛 GOTHIC",
                            data: {
                              backgroundPreset: "cathedral_glass",
                              designStyle: "gothic_cathedral",
                              fontPairing: "majestic",
                              bgColor1: "#022c22",
                              bgColor2: "#ebd471",
                              textureStyle: "none",
                              spotlightIntensity: 0.6
                            }
                          },
                          {
                            title: "Solomonic Scroll",
                            desc: "Burnt papyrus columns",
                            type: "bible_study",
                            badge: "📜 COVENANT",
                            data: {
                              backgroundPreset: "ancient_scroll_burn",
                              designStyle: "vintage_column",
                              fontPairing: "retro_vintage",
                              bgColor1: "#bf8040",
                              bgColor2: "#4e2e14",
                              textureStyle: "none",
                              spotlightIntensity: 0.4
                            }
                          },
                          {
                            title: "Cyberpunk Pulpit",
                            desc: "Digital code neon grid",
                            type: "revival",
                            badge: "⚡ SYSTEM",
                            data: {
                              backgroundPreset: "cyberpunk_neon",
                              designStyle: "cyber_neon",
                              fontPairing: "futuristic",
                              bgColor1: "#08020f",
                              bgColor2: "#00FF41",
                              textureStyle: "cyber_lines",
                              spotlightIntensity: 0.9
                            }
                          },
                          {
                            title: "Sacred Bento",
                            desc: "Modular gold compartments",
                            type: "sunday",
                            badge: "🍱 GEOMETRIC",
                            data: {
                              backgroundPreset: "cross_spotlight",
                              designStyle: "sacred_bento",
                              fontPairing: "majestic",
                              bgColor1: "#0a0a16",
                              bgColor2: "#ebd471",
                              textureStyle: "diagonal_retro_stripes",
                              spotlightIntensity: 0.65
                            }
                          },
                          {
                            title: "Left-Ruler Mag",
                            desc: "Asymmetrical side ruler",
                            type: "bible_study",
                            badge: "📊 RECENT",
                            data: {
                              backgroundPreset: "anambra_sunset",
                              designStyle: "magazine_spread",
                              fontPairing: "editorial",
                              bgColor1: "#0b1329",
                              bgColor2: "#f59e0b",
                              textureStyle: "diagonal_retro_stripes",
                              spotlightIntensity: 0.75
                            }
                          },
                          {
                            title: "Altarpiece Triptych",
                            desc: "Three panels partition",
                            type: "sunday",
                            badge: "🏛 REVEREND",
                            data: {
                              backgroundPreset: "cathedral_glass",
                              designStyle: "triptych_three",
                              fontPairing: "gothic_royal",
                              bgColor1: "#0b1510",
                              bgColor2: "#ebd471",
                              textureStyle: "none",
                              spotlightIntensity: 0.6
                            }
                          }
                        ].map((recipe, index) => {
                          const isActive =
                            flyerType === recipe.type &&
                            flyerData.backgroundPreset === recipe.data.backgroundPreset &&
                            flyerData.designStyle === recipe.data.designStyle &&
                            flyerData.fontPairing === recipe.data.fontPairing;

                          return (
                            <button
                              key={index}
                              type="button"
                              onClick={() => {
                                setFlyerType(recipe.type as any);
                                setFlyerData(prev => ({
                                  ...prev,
                                  ...recipe.data
                                }));
                              }}
                              className={`p-1.5 border text-left rounded-none transition-all group flex flex-col justify-between h-20 cursor-pointer ${
                                isActive
                                  ? 'bg-[#fbbf24]/10 border-[#fbbf24] text-white'
                                  : 'bg-black/45 border-white/10 hover:border-white/20 text-white/70 hover:text-white'
                              }`}
                            >
                              <div className="w-full flex items-center justify-between">
                                <span className="font-mono text-[7px] text-white/40 tracking-wider">
                                  {recipe.badge}
                                </span>
                                
                                {/* Swatch Preview Indicator */}
                                <div className="flex items-center gap-[1px]">
                                  <span 
                                    className="w-1.5 h-1.5 rounded-full inline-block border border-white/10" 
                                    style={{ backgroundColor: recipe.data.bgColor1 }} 
                                  />
                                  <span 
                                    className="w-1.5 h-1.5 rounded-full inline-block border border-white/10 -ml-[2px]" 
                                    style={{ backgroundColor: recipe.data.bgColor2 }} 
                                  />
                                </div>
                              </div>

                              <div className="font-mono text-[9.5px] font-bold group-hover:text-[#fbbf24] leading-tight truncate mt-1">
                                {recipe.title}
                              </div>

                              <div className="text-[8px] text-white/35 font-sans leading-none truncate mt-0.5">
                                {recipe.desc}
                              </div>

                              {/* Layout info footer badge */}
                              <div className="w-full flex items-center justify-between border-t border-white/5 pt-1 mt-1 text-[6.5px] font-mono text-white/40">
                                <span className="uppercase truncate max-w-[50px]">
                                  {recipe.data.designStyle.replace('_', ' ')}
                                </span>
                                <span className="truncate max-w-[50px]">
                                  {recipe.data.fontPairing}
                                </span>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* CATEGORY (1) BY PURPOSE */}
                    <div className="p-3 bg-white/5 border border-[#FFD700]/30 space-y-2">
                      <label className="block text-[10px] font-mono font-bold text-[#FFD700] uppercase tracking-wider flex items-center justify-between">
                        <span>1. Categorized by Purpose</span>
                        <span className="text-[8px] bg-[#FFD700]/10 text-[#FFD700] px-1.5 py-0.5 font-sans font-bold">Category ①</span>
                      </label>
                      <select
                        value={flyerType}
                        onChange={(e) => handleFlyerTypeChange(e.target.value as any)}
                        className="w-full px-3 py-1.5 rounded-none bg-black border border-[#FFD700]/40 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="sunday">⛪ SUNDAY WORSHIP (Special Outreach Service)</option>
                        <option value="revival">🔥 MID-WEEK HEAVENLY IMPACT (Revival Encounter)</option>
                        <option value="bible_study">📚 MON COUNCIL STUDY (Monday Bible Digest)</option>
                      </select>
                      <div className="text-[9px] font-mono text-white/40 leading-normal">
                        Changes target event theme copy, scriptural outlines, and initial canvas parameters.
                      </div>
                    </div>

                    {/* FLYER VARIATIONS & ASPECT RATIOS */}
                    <div className="p-3 bg-white/5 border border-[#00FF41]/30 space-y-3">
                      <label className="block text-[10px] font-mono font-bold text-[#00FF41] uppercase tracking-wider flex items-center justify-between">
                        <span>★ Aspect Ratio & Format Variations</span>
                        <span className="text-[8px] bg-[#00FF41]/10 text-[#00FF41] px-1.5 py-0.5 font-sans font-bold">Variations</span>
                      </label>
                      <p className="text-[9px] text-white/50 leading-normal font-sans">
                        Select a canvas canvas orientation format optimized for local communication and printing channels:
                      </p>

                      <div className="grid grid-cols-3 gap-1">
                        {[
                          { key: 'portrait', label: '📱 Portrait (4:5)', desc: 'Standard Feed' },
                          { key: 'square', label: '🟩 Square (1:1)', desc: 'Group Profile' },
                          { key: 'stories', label: '🎬 Story (9:16)', desc: 'WhatsApp Status' },
                        ].map((ratio) => (
                          <button
                            key={ratio.key}
                            type="button"
                            onClick={() => setFlyerData({ ...flyerData, aspectRatio: ratio.key as any })}
                            className={`p-1.5 border text-left rounded-none cursor-pointer transition-all ${
                              (flyerData.aspectRatio || 'portrait') === ratio.key
                                ? 'bg-[#00FF41]/10 border-[#00FF41] text-white'
                                : 'bg-black/45 border-white/10 text-white/50 hover:border-white/25 hover:text-white/80'
                            }`}
                          >
                            <div className="font-mono text-[9px] font-bold truncate">
                              {ratio.label}
                            </div>
                            <div className="text-[8px] text-white/35 mt-0.5 font-sans leading-tight">
                              {ratio.desc}
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-white/5 flex items-center justify-between gap-2">
                        <div className="space-y-0.5">
                          <span className="block text-[9px] font-mono font-bold text-[#FFD700] uppercase">
                            Shuffle Creative Looks
                          </span>
                          <span className="block text-[8px] font-sans text-white/45 leading-tight">
                            Instantly combine layout and palettes!
                          </span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            const palettes = [
                              { bg1: "#0a0f1d", bg2: "#ebd471" }, // Gold
                              { bg1: "#4c0519", bg2: "#fef08a" }, // Maroon
                              { bg1: "#1e1b4b", bg2: "#38bdf8" }, // Cyan
                              { bg1: "#064e3b", bg2: "#34d399" }, // Emerald
                              { bg1: "#111827", bg2: "#f59e0b" }, // Amber
                              { bg1: "#2e1065", bg2: "#e9d5ff" }, // Purple Reign
                              { bg1: "#580514", bg2: "#fd8a05" }, // Fiery Revival
                              { bg1: "#0b1528", bg2: "#ebd471" }, // Starlight Ocean
                              { bg1: "#022c22", bg2: "#4ade80" }, // Forest Oasis
                              { bg1: "#0f172a", bg2: "#2dd4bf" }, // Charcoal Teal
                            ];
                            const designStyles: Array<NonNullable<FlyerData['designStyle']>> = [
                              'centered', 'editorial', 'brutalist', 'minimalist', 'gothic_cathedral', 'vintage_column', 'cyber_neon', 'asymmetric_split', 'magazine_spread', 'sacred_bento', 'triptych_three'
                            ];
                            const fontPairings: Array<NonNullable<FlyerData['fontPairing']>> = [
                              'geometric', 'majestic', 'futuristic', 'editorial', 'gothic_royal', 'retro_vintage', 'ultra_bold_black', 'ancient_serif'
                            ];
                            const borderStyles: Array<NonNullable<FlyerData['borderStyle']>> = [
                              'none', 'regal', 'royal_double', 'brutalist'
                            ];
                            const glowStyles: Array<NonNullable<FlyerData['glowStyle']>> = [
                              'sunburst', 'borealis', 'asymmetric', 'subtle'
                            ];
                            const textureStyles: Array<NonNullable<FlyerData['textureStyle']>> = [
                              'none', 'dust_scratches', 'cyber_lines', 'matrix_dots', 'sacred_grids', 'diagonal_retro_stripes', 'gothic_quad_foils', 'cosmic_smoke_haze', 'halftone_newsprint'
                            ];

                            const randomPalette = palettes[Math.floor(Math.random() * palettes.length)];
                            const randomDStyle = designStyles[Math.floor(Math.random() * designStyles.length)];
                            const randomFPair = fontPairings[Math.floor(Math.random() * fontPairings.length)];
                            const randomBStyle = borderStyles[Math.floor(Math.random() * borderStyles.length)];
                            const randomGStyle = glowStyles[Math.floor(Math.random() * glowStyles.length)];
                            const randomTexture = textureStyles[Math.floor(Math.random() * textureStyles.length)];

                            setFlyerData(prev => ({
                              ...prev,
                              bgColor1: randomPalette.bg1,
                              bgColor2: randomPalette.bg2,
                              designStyle: randomDStyle,
                              fontPairing: randomFPair,
                              borderStyle: randomBStyle,
                              glowStyle: randomGStyle,
                              textureStyle: randomTexture,
                              raysCount: Math.floor(Math.random() * 16) + 8,
                              bokehDensity: Math.floor(Math.random() * 40) + 15,
                              starsDecoration: Math.random() > 0.4
                            }));
                          }}
                          className="flex items-center gap-1.5 px-3 py-1.5 bg-[#00FF41]/10 hover:bg-[#00FF41]/20 active:bg-[#00FF41]/30 border border-[#00FF41]/40 text-[#00FF41] font-mono text-[9px] uppercase font-bold cursor-pointer transition-all"
                        >
                          <RotateCw className="w-3 h-3 text-[#00FF41]" />
                          Shuffle Look
                        </button>
                      </div>
                    </div>

                    {/* CATEGORY (2) BY LAYOUT */}
                    <div className="p-3 bg-white/5 border border-white/10 space-y-2">
                      <label className="block text-[10px] font-mono font-bold text-[#00FF41] uppercase tracking-wider flex items-center justify-between">
                        <span>2. Categorized by Layout Style</span>
                        <span className="text-[8px] bg-[#00FF41]/10 text-[#00FF41] px-1.5 py-0.5 font-sans font-bold">Category ②</span>
                      </label>
                      <select
                        value={flyerData.designStyle || 'centered'}
                        onChange={(e) => setFlyerData({ ...flyerData, designStyle: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-black border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="centered">Centered Majestic (Classic Royal)</option>
                        <option value="editorial">Modern Editorial (Asymmetric Splendour)</option>
                        <option value="gothic_cathedral">Liturgical Cathedral (Gothic Lancets)</option>
                        <option value="vintage_column">Old News Bulletin (Aged Columns & Scroll Borders)</option>
                        <option value="cyber_neon">Cyberpunk Console (Neon Wireframe Grids)</option>
                        <option value="asymmetric_split">Split Magazine (Contemporary Dual Panel)</option>
                        <option value="magazine_spread">Magazine Left Scroll: Side Ruler & Overlaid '01' Serial</option>
                        <option value="sacred_bento">Sacred Bento Grid: 4 Golden-Bordered Segment Modules</option>
                        <option value="triptych_three">Liturgical Triptych: Three-Panel Altarpiece Dividers</option>
                        <option value="brutalist">Brutalist Poster (Thick Outlines & Flat Shadows)</option>
                        <option value="minimalist">Divine Minimalist (Luxurious Space)</option>
                      </select>
                      <div className="text-[9px] font-mono text-white/40 leading-normal">
                        Re-organizes coordinates, alignments, divider rules, and positioning on the canvas.
                      </div>
                    </div>

                    {/* CATEGORY (3) BY VISUAL STYLE */}
                    <div className="p-3 bg-white/5 border border-white/10 space-y-2">
                      <label className="block text-[10px] font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center justify-between">
                        <span>3. Categorized by Visual Style (Background Design)</span>
                        <span className="text-[8px] bg-sky-950/40 text-sky-300 px-1.5 py-0.5 font-sans font-bold">Category ③</span>
                      </label>
                      <select
                        value={flyerData.backgroundPreset || 'custom'}
                        onChange={(e) => setFlyerData({ ...flyerData, backgroundPreset: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-black border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="custom">Standard Radiant Glow & Spotlights</option>
                        <option value="cathedral_glass">Stained Glass: Elegant Cathedral Stained Glass</option>
                        <option value="cyberpunk_neon">Cyber Neon: Synthwave Grid & Neon Wireframe Grids</option>
                        <option value="vintage_parchment">Old Parchment: Historic Parchment & Warm Vignette</option>
                        <option value="heavenly_clouds">Divine Sky: Volumetric Clouds & Sky Blue</option>
                        <option value="crimson_surge">Pentecostal Fire: Flame Gradients & Crimson Surge</option>
                        <option value="sacred_geometry">Sacred Geometry: Golden Orbits & Geometric Vectors</option>
                        <option value="royal_gilt_sunrise">Royal Blue: Gilt Gold Sunrise (Dawn Splendour)</option>
                        <option value="midnight_stardust">Cosmic Spark: Midnight Stardust (Cascading Glitter)</option>
                        <option value="fluid_aurora_mist">Aurora Velvet: Swirling Mist (Ethereal Waves)</option>
                        <option value="ancient_scroll_burn">Solomonic Scroll: Burnt Antique Scroll Borders</option>
                        <option value="brutalist_half_tone">Retro Halftone: Modernist Dots & Distorted Patterns</option>
                        <option value="anambra_sunset">🌅 Anambra Palms: Golden Dusk & Coconut Fronds Silhouette</option>
                        <option value="cross_spotlight">✝ Holy Cross Silhouette: Glowing Central Sacred Wood Beam</option>
                      </select>
                      <div className="text-[9px] font-mono text-white/40 leading-normal">
                        Renders completely distinct backdrop graphics and procedural vector patterns to transform the background element, not just colours!
                      </div>
                    </div>

                    {/* Textured Overlay */}
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 tracking-wider">
                        Textured Overlay Surface
                      </label>
                      <select
                        value={flyerData.textureStyle || 'none'}
                        onChange={(e) => setFlyerData({ ...flyerData, textureStyle: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="none">No Texture (Deep Clean Glass)</option>
                        <option value="dust_scratches">Retro Dust & Scratched Film</option>
                        <option value="cyber_lines">Futuristic Cyber Scanlines</option>
                        <option value="matrix_dots">Digital Dot Matrix Grid</option>
                        <option value="sacred_grids">Apostolic Isometric Grids</option>
                        <option value="diagonal_retro_stripes">Fine Diagonal Retro Stripes</option>
                        <option value="gothic_quad_foils">Liturgical Gothic Quad-Foils</option>
                        <option value="cosmic_smoke_haze">Swirling Cosmic Nebula Haze</option>
                        <option value="halftone_newsprint">Vintage Halftone Newsprint Dots</option>
                      </select>
                    </div>

                    {/* INTERACTIVE TOGGLES */}
                    <div className="pt-2.5 border-t border-white/10 space-y-2.5">
                      <label className="block text-[10px] font-mono font-bold text-[#FFD700] uppercase tracking-[0.15em]">
                        🔔 Interactive Layout Toggles
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.starsDecoration || false}
                          onChange={(e) => setFlyerData({ ...flyerData, starsDecoration: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Draw 4-Point Gold Sparkles
                        </span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.showScriptureBlock !== false}
                          onChange={(e) => setFlyerData({ ...flyerData, showScriptureBlock: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Show scripture box overlay
                        </span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.showMinisterSection !== false}
                          onChange={(e) => setFlyerData({ ...flyerData, showMinisterSection: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Show profile section
                        </span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.showScheduleBox !== false}
                          onChange={(e) => setFlyerData({ ...flyerData, showScheduleBox: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Show schedule date banner
                        </span>
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.showCTABtnGroup !== false}
                          onChange={(e) => setFlyerData({ ...flyerData, showCTABtnGroup: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Show bottom action buttons
                        </span>
                      </label>
                    </div>

                    {/* SIZES AND COORDINATES SLIDERS */}
                    <div className="pt-2.5 border-t border-white/10 space-y-2.5">
                      <label className="block text-[10px] font-mono font-bold text-[#FFD700] uppercase tracking-[0.15em]">
                        📏 Sizing & Spacing Sliders
                      </label>

                      {/* Theme Font Size */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-0.5">
                          <span>Theme Font Size</span>
                          <span className="text-[#FFD700] font-bold">{(flyerData.titleSize || (flyerType === 'bible_study' ? 80 : 85))}px</span>
                        </div>
                        <input
                          type="range"
                          min="45"
                          max="135"
                          step="5"
                          value={flyerData.titleSize || (flyerType === 'bible_study' ? 80 : 85)}
                          onChange={(e) => setFlyerData({ ...flyerData, titleSize: parseInt(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Theme Y Offset */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-0.5">
                          <span>Title Y-Offset</span>
                          <span className="text-[#00FF41] font-bold">{flyerData.titleYOffset || 0}px</span>
                        </div>
                        <input
                          type="range"
                          min="-120"
                          max="120"
                          step="5"
                          value={flyerData.titleYOffset || 0}
                          onChange={(e) => setFlyerData({ ...flyerData, titleYOffset: parseInt(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Tagline Y Offset */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-0.5">
                          <span>Tagline Y-Offset</span>
                          <span className="text-[#00FF41] font-bold">{flyerData.taglineYOffset || 0}px</span>
                        </div>
                        <input
                          type="range"
                          min="-120"
                          max="120"
                          step="5"
                          value={flyerData.taglineYOffset || 0}
                          onChange={(e) => setFlyerData({ ...flyerData, taglineYOffset: parseInt(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>
                    </div>

                    {/* QR Code configuration section */}
                    <div className="pt-2.5 border-t border-white/10 space-y-2.5">
                      <label className="block text-[10px] font-mono font-bold text-[#FFD700] uppercase tracking-[0.15em]">
                        🔗 QR Code Integration
                      </label>

                      <label className="flex items-center gap-2.5 cursor-pointer text-xs font-sans text-white/80">
                        <input
                          type="checkbox"
                          checked={flyerData.showQrCode !== false}
                          onChange={(e) => setFlyerData({ ...flyerData, showQrCode: e.target.checked })}
                          className="w-4 h-4 rounded-none text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                        />
                        <span className="font-mono text-[10px] uppercase tracking-wider">
                          Embed Scanning QR Code
                        </span>
                      </label>

                      {flyerData.showQrCode && (
                        <div className="space-y-3 pl-2.5 border-l border-white/10">
                          {/* QR Destination Link */}
                          <div>
                            <label className="block text-[8px] font-mono text-white/40 uppercase tracking-widest mb-1">
                              Dest URL / Registration Link
                            </label>
                            <input
                              type="text"
                              value={flyerData.qrCodeUrl || ""}
                              onChange={(e) => setFlyerData({ ...flyerData, qrCodeUrl: e.target.value })}
                              placeholder="https://example.com"
                              className="w-full px-2 py-1 bg-[#05070a] border border-white/25 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                            />
                          </div>

                          {/* QR Position Preset */}
                          <div>
                            <label className="block text-[8px] font-mono text-white/40 uppercase tracking-widest mb-1">
                              Canvas Placement
                            </label>
                            <select
                              value={flyerData.qrCodePosition || "bottom_right"}
                              onChange={(e) => setFlyerData({ ...flyerData, qrCodePosition: e.target.value as any })}
                              className="w-full px-2 py-1 bg-[#05070a] border border-white/25 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                            >
                              <option value="bottom_right">Bottom Right Corner</option>
                              <option value="bottom_left">Bottom Left Corner</option>
                              <option value="center_bottom">Centered Bottom</option>
                              <option value="top_right">Top Right Corner</option>
                            </select>
                          </div>

                          {/* QR Dimension Size */}
                          <div>
                            <div className="flex justify-between text-[11px] font-mono text-white/60 mb-0.5">
                              <span>QR Image Scale</span>
                              <span className="text-[#FFD700]">{flyerData.qrCodeSize || 120}px</span>
                            </div>
                            <input
                              type="range"
                              min="70"
                              max="190"
                              step="5"
                              value={flyerData.qrCodeSize || 120}
                              onChange={(e) => setFlyerData({ ...flyerData, qrCodeSize: parseInt(e.target.value) })}
                              className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                            />
                          </div>

                          {/* QR X offset */}
                          <div>
                            <div className="flex justify-between text-[11px] font-mono text-white/60 mb-0.5">
                              <span>Placement Fine Tune X</span>
                              <span className="text-[#00FF41]">{flyerData.qrCodeXOffset || 0}px</span>
                            </div>
                            <input
                              type="range"
                              min="-150"
                              max="150"
                              step="5"
                              value={flyerData.qrCodeXOffset || 0}
                              onChange={(e) => setFlyerData({ ...flyerData, qrCodeXOffset: parseInt(e.target.value) })}
                              className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                            />
                          </div>

                          {/* QR Y offset */}
                          <div>
                            <div className="flex justify-between text-[11px] font-mono text-white/60 mb-0.5">
                              <span>Placement Fine Tune Y</span>
                              <span className="text-[#00FF41]">{flyerData.qrCodeYOffset || 0}px</span>
                            </div>
                            <input
                              type="range"
                              min="-150"
                              max="150"
                              step="5"
                              value={flyerData.qrCodeYOffset || 0}
                              onChange={(e) => setFlyerData({ ...flyerData, qrCodeYOffset: parseInt(e.target.value) })}
                              className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                            />
                          </div>

                          {/* QR Color Selector */}
                          <div className="pt-2 border-t border-white/5">
                            <label className="block text-[8px] font-mono text-white/40 uppercase tracking-widest mb-1.5 flex items-center justify-between">
                              <span>QR Code Color</span>
                              <span className="text-[9px] text-[#00FF41] font-mono font-bold">{flyerData.qrCodeColor || "#0a0f1d"}</span>
                            </label>
                            <div className="flex items-center gap-2">
                              <input
                                type="color"
                                value={flyerData.qrCodeColor || "#0a0f1d"}
                                onChange={(e) => setFlyerData({ ...flyerData, qrCodeColor: e.target.value })}
                                className="w-8 h-8 rounded-none border border-white/20 bg-transparent cursor-pointer p-0"
                              />
                              <input
                                type="text"
                                value={flyerData.qrCodeColor || "#0a0f1d"}
                                onChange={(e) => setFlyerData({ ...flyerData, qrCodeColor: e.target.value })}
                                placeholder="#0a0f1d"
                                className="flex-1 px-2 py-1 bg-[#05070a] border border-white/25 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                              />
                              <button
                                type="button"
                                onClick={() => setFlyerData({ ...flyerData, qrCodeColor: flyerData.bgColor2 || "#ebd471" })}
                                className="px-1.5 py-1 bg-white/5 border border-white/10 text-white/70 hover:border-white/30 hover:text-white font-mono text-[9px] transition-all cursor-pointer uppercase font-bold"
                              >
                                Glow
                              </button>
                              <button
                                type="button"
                                onClick={() => setFlyerData({ ...flyerData, qrCodeColor: flyerData.bgColor1 || "#0f172a" })}
                                className="px-1.5 py-1 bg-white/5 border border-white/10 text-white/70 hover:border-white/30 hover:text-white font-mono text-[9px] transition-all cursor-pointer uppercase font-bold"
                              >
                                Bg
                              </button>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Font Pairings */}
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[9px] font-mono font-bold text-white/50 uppercase tracking-wider">
                          High-Impact Typography Pair
                        </label>
                        <span className="text-[8px] text-[#00FF41] font-mono font-bold">Visual Font Gallery</span>
                      </div>
                      <select
                        value={flyerData.fontPairing || 'geometric'}
                        onChange={(e) => setFlyerData({ ...flyerData, fontPairing: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41] mb-2"
                      >
                        <option value="geometric">Montserrat & Inter (Standard Geometric)</option>
                        <option value="majestic">Cinzel & Inter (Majestic Liturgical Scripture)</option>
                        <option value="gothic_royal">Cinzel Decorative & Cinzel (Royal Gothic Cathedral)</option>
                        <option value="editorial">Playfair Display & Inter (Serene Serif Editorial)</option>
                        <option value="futuristic">Space Grotesk & JetBrains Mono (Futuristic Cyber)</option>
                        <option value="retro_vintage">Special Elite & Special Elite (Antique Typewriter Vintage)</option>
                        <option value="ultra_bold_black">Archivo Black & Inter (Heavy Modern Display)</option>
                        <option value="ancient_serif">Lora & Lora (Scholar's Ancient Septuagint Scroll)</option>
                      </select>

                      {/* Visual Grid Font Specimen Preview */}
                      <div className="grid grid-cols-2 gap-1.5 p-2 bg-white/5 border border-white/10">
                        {[
                          {
                            key: 'geometric',
                            title: 'Standard Geometric',
                            headingStyle: { fontFamily: '"Montserrat", sans-serif', fontWeight: '800' },
                            bodyText: 'Montserrat & Inter'
                          },
                          {
                            key: 'majestic',
                            title: 'Majestic Liturgical',
                            headingStyle: { fontFamily: '"Cinzel", serif', fontWeight: '800' },
                            bodyText: 'Cinzel & Inter'
                          },
                          {
                            key: 'gothic_royal',
                            title: 'Royal Gothic',
                            headingStyle: { fontFamily: '"Cinzel Decorative", serif', fontWeight: '750' },
                            bodyText: 'Cinzel Decorative & Cinzel'
                          },
                          {
                            key: 'editorial',
                            title: 'Serene Editorial',
                            headingStyle: { fontFamily: '"Playfair Display", serif', fontStyle: 'italic', fontWeight: '800' },
                            bodyText: 'Playfair Display & Inter'
                          },
                          {
                            key: 'futuristic',
                            title: 'Futuristic Cyber',
                            headingStyle: { fontFamily: '"Space Grotesk", sans-serif', fontWeight: '700' },
                            bodyText: 'Space Grotesk & JetBrains'
                          },
                          {
                            key: 'retro_vintage',
                            title: 'Antique Typewriter',
                            headingStyle: { fontFamily: '"Special Elite", "Courier New", monospace' },
                            bodyText: 'Special Elite Core'
                          },
                          {
                            key: 'ultra_bold_black',
                            title: 'Heavy Modern',
                            headingStyle: { fontFamily: '"Archivo Black", sans-serif', fontWeight: '900' },
                            bodyText: 'Archivo Black & Inter'
                          },
                          {
                            key: 'ancient_serif',
                            title: 'Ancient Scroll',
                            headingStyle: { fontFamily: '"Lora", serif', fontStyle: 'italic', fontWeight: '700' },
                            bodyText: 'Lora Academic'
                          }
                        ].map((item) => {
                          const isActive = (flyerData.fontPairing || 'geometric') === item.key;
                          const displayTopic = flyerData.theme || "DIVINE SPECS";
                          return (
                            <button
                              key={item.key}
                              type="button"
                              onClick={() => setFlyerData({ ...flyerData, fontPairing: item.key as any })}
                              className={`p-2 border text-left flex flex-col justify-between transition-all cursor-pointer h-16 ${
                                isActive
                                  ? 'bg-[#00FF41]/10 border-[#00FF41] text-white'
                                  : 'bg-black/55 border-white/10 text-white/60 hover:border-white/30 hover:text-white'
                              }`}
                            >
                              <div className="text-[8px] font-mono uppercase text-white/40 tracking-wider">
                                {item.title}
                              </div>
                              <div 
                                style={item.headingStyle}
                                className="text-[11px] leading-tight truncate text-[#FFD700] uppercase my-0.5 tracking-tight"
                              >
                                {displayTopic}
                              </div>
                              <div className="text-[7.5px] font-mono text-white/50 leading-none truncate">
                                {item.bodyText}
                              </div>
                            </button>
                          );
                        })}
                      </div>

                      {/* HIGH-FIDELITY ACTIVE FONT VIEW SPECIMEN TESTER */}
                      <div className="mt-3 p-3 bg-black/40 border border-[#00FF41]/20 rounded-none space-y-2.5">
                        <div className="flex items-center justify-between text-[10px] font-mono font-bold text-[#00FF41] uppercase tracking-wider">
                          <span>✒️ Active Type Specimen Tester</span>
                          <span className="text-[8px] bg-[#00FF41]/10 text-[#00FF41] px-1 py-0.5 uppercase">FONT VIEW</span>
                        </div>
                        
                        <p className="text-[9px] text-white/50 leading-relaxed font-sans">
                          Inspect typeface glyphs, letter spacing, and custom phrasing in the active family combination:
                        </p>

                        <div>
                          <label className="block text-[8px] font-mono text-white/40 uppercase mb-1">
                            Type custom preview text to test:
                          </label>
                          <input
                            type="text"
                            value={fontTesterText}
                            onChange={(e) => setFontTesterText(e.target.value)}
                            placeholder="Type dummy text..."
                            className="w-full px-2 py-1 bg-black/60 border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                          />
                        </div>

                        {/* Interactive live test specs */}
                        <div className="border-t border-white/10 pt-2 space-y-2">
                          {/* Heading specimen */}
                          <div>
                            <div className="flex justify-between text-[7.5px] font-mono text-white/40 mb-1">
                              <span>HEADING SPECIMEN ({
                                (flyerData.fontPairing === 'geometric' && 'Montserrat') ||
                                (flyerData.fontPairing === 'majestic' && 'Cinzel') ||
                                (flyerData.fontPairing === 'gothic_royal' && 'Cinzel Decorative') ||
                                (flyerData.fontPairing === 'editorial' && 'Playfair Display') ||
                                (flyerData.fontPairing === 'futuristic' && 'Space Grotesk') ||
                                (flyerData.fontPairing === 'retro_vintage' && 'Special Elite') ||
                                (flyerData.fontPairing === 'ultra_bold_black' && 'Archivo Black') ||
                                (flyerData.fontPairing === 'ancient_serif' && 'Lora italic') || 'Montserrat'
                              })</span>
                              <span className="text-white/30 text-[7px]">UPPERCASE GLYPHS</span>
                            </div>
                            <div 
                              style={{ 
                                fontFamily: 
                                  flyerData.fontPairing === 'majestic' ? 'Cinzel, serif' :
                                  flyerData.fontPairing === 'gothic_royal' ? '"Cinzel Decorative", serif' :
                                  flyerData.fontPairing === 'editorial' ? '"Playfair Display", serif' :
                                  flyerData.fontPairing === 'futuristic' ? '"Space Grotesk", sans-serif' :
                                  flyerData.fontPairing === 'retro_vintage' ? '"Special Elite", monospace' :
                                  flyerData.fontPairing === 'ultra_bold_black' ? '"Archivo Black", sans-serif' :
                                  flyerData.fontPairing === 'ancient_serif' ? 'Lora, serif' : '"Montserrat", sans-serif',
                                fontWeight: flyerData.fontPairing === 'retro_vintage' ? 'normal' : '850',
                                fontStyle: flyerData.fontPairing === 'ancient_serif' ? 'italic' : 'normal'
                              }}
                              className="text-base text-white truncate leading-tight uppercase text-glow"
                            >
                              {fontTesterText || "ABCDEFGHIJKLM"}
                            </div>
                            <div 
                              style={{ 
                                fontFamily: 
                                  flyerData.fontPairing === 'majestic' ? 'Cinzel, serif' :
                                  flyerData.fontPairing === 'gothic_royal' ? '"Cinzel Decorative", serif' :
                                  flyerData.fontPairing === 'editorial' ? '"Playfair Display", serif' :
                                  flyerData.fontPairing === 'futuristic' ? '"Space Grotesk", sans-serif' :
                                  flyerData.fontPairing === 'retro_vintage' ? '"Special Elite", monospace' :
                                  flyerData.fontPairing === 'ultra_bold_black' ? '"Archivo Black", sans-serif' :
                                  flyerData.fontPairing === 'ancient_serif' ? 'Lora, serif' : '"Montserrat", sans-serif',
                                fontWeight: flyerData.fontPairing === 'retro_vintage' ? 'normal' : '700',
                                fontStyle: flyerData.fontPairing === 'ancient_serif' ? 'italic' : 'normal'
                              }}
                              className="text-[9px] text-[#FFD700] tracking-widest uppercase truncate leading-none mt-1"
                            >
                              ABCDEFGHIJKLMNOPQRSTUVWXYZ
                            </div>
                          </div>

                          {/* Body specimen */}
                          <div className="border-t border-white/5 pt-2">
                            <div className="flex justify-between text-[7.5px] font-mono text-white/40 mb-1">
                              <span>BODY CAPABILITY ({
                                (flyerData.fontPairing === 'retro_vintage' && 'Special Elite') ||
                                (flyerData.fontPairing === 'futuristic' && 'JetBrains Mono') ||
                                (flyerData.fontPairing === 'gothic_royal' && 'Cinzel') ||
                                (flyerData.fontPairing === 'ancient_serif' && 'Lora') || 'Inter'
                              })</span>
                              <span className="text-white/30 text-[7px]">LOWERCASE & NUMERICS</span>
                            </div>
                            <div 
                              style={{ 
                                fontFamily: 
                                  flyerData.fontPairing === 'futuristic' ? '"JetBrains Mono", monospace' :
                                  flyerData.fontPairing === 'retro_vintage' ? '"Special Elite", monospace' :
                                  flyerData.fontPairing === 'gothic_royal' ? 'Cinzel, serif' :
                                  flyerData.fontPairing === 'ancient_serif' ? 'Lora, serif' : 'Inter, sans-serif'
                              }}
                              className="text-xs text-white/80 leading-normal"
                            >
                              {fontTesterText ? fontTesterText.toLowerCase() : "the quick brown fox jumps over the lazy dog"}
                            </div>
                            <div 
                              style={{ 
                                fontFamily: 
                                  flyerData.fontPairing === 'futuristic' ? '"JetBrains Mono", monospace' :
                                  flyerData.fontPairing === 'retro_vintage' ? '"Special Elite", monospace' :
                                  flyerData.fontPairing === 'gothic_royal' ? 'Cinzel, serif' :
                                  flyerData.fontPairing === 'ancient_serif' ? 'Lora, serif' : 'Inter, sans-serif'
                              }}
                              className="text-[9px] text-white/50 tracking-wider mt-1 truncate"
                            >
                              abcdefghijklmnopqrstuvwxyz 0123456789
                            </div>
                          </div>

                          {/* Aesthetic descriptor */}
                          <div className="border-t border-white/5 pt-1 text-[8px] font-mono text-[#00FF41]/80 leading-snug">
                            <span className="text-white/40">THEOLOGICAL VIBE: </span>
                            {flyerData.fontPairing === 'majestic' && "Aura of liturgical scripture and ancient majesty."}
                            {flyerData.fontPairing === 'gothic_royal' && "Gothic high-church altarpiece peaks & medieval splendor."}
                            {flyerData.fontPairing === 'editorial' && "Modernist editorial print layout with serene serif spaces."}
                            {flyerData.fontPairing === 'futuristic' && "Cybernetic technical layout with monospace scripture telemetry."}
                            {flyerData.fontPairing === 'retro_vintage' && "Aged typewriter ink from historic parish archives."}
                            {flyerData.fontPairing === 'ultra_bold_black' && "Heavy display weight for bold modern youth campaigns."}
                            {flyerData.fontPairing === 'ancient_serif' && "Ancient scholar's Septuagint scroll with soft serif italics."}
                            {(flyerData.fontPairing === 'geometric' || !flyerData.fontPairing) && "Modern clean geometric layout with crisp, reliable lines."}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Border Frames */}
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 uppercase tracking-wider">
                        Border Frame Accent
                      </label>
                      <select
                        value={flyerData.borderStyle || 'regal'}
                        onChange={(e) => setFlyerData({ ...flyerData, borderStyle: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="regal">Regal Thin Frame (Golden Corners)</option>
                        <option value="royal_double">Imperial Double Frame (Golden Stars)</option>
                        <option value="brutalist">Modernist Post Frame (Heavy Solid Lines)</option>
                        <option value="none">Borderless Floating Canvas</option>
                      </select>
                    </div>

                    {/* Glow Overlays */}
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 uppercase tracking-wider">
                        Spotlight Glow Style
                      </label>
                      <select
                        value={flyerData.glowStyle || 'sunburst'}
                        onChange={(e) => setFlyerData({ ...flyerData, glowStyle: e.target.value as any })}
                        className="w-full px-3 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      >
                        <option value="sunburst">Central Sunburst (Majestic Halo)</option>
                        <option value="borealis">Borealis Curtains (Twin Lights)</option>
                        <option value="asymmetric">Asymmetric Splicer (Sweeping Flare)</option>
                        <option value="subtle">Subtle Focus Glow (Dim Negative Space)</option>
                      </select>
                    </div>

                    {/* Brand-Compliant Logo & Sub-Brand Badges Editor */}
                    <div className="p-3 bg-white/5 border border-white/10 space-y-3.5">
                      <label className="block text-[10px] font-mono font-bold text-[#fbbf24] uppercase tracking-wider flex items-center gap-1.5">
                        <Award className="w-3.5 h-3.5 text-[#fbbf24]" />
                        ★ Logo & Sub-Brand Badge Editor
                      </label>
                      <p className="text-[10px] text-white/50 leading-relaxed font-sans">
                        Toggle between the Chapel primary brand mark and various campus sub-brand badges. Renders custom layouts, text headers, and vector decorations:
                      </p>
                      
                      <div className="space-y-2">
                        <label className="block text-[9px] font-mono font-bold text-white/40 uppercase tracking-wider">
                          Active Sub-Brand Mark
                        </label>
                        <select
                          value={flyerData.subBrand || 'primary'}
                          onChange={(e) => setFlyerData({ ...flyerData, subBrand: e.target.value as any })}
                          className="w-full px-2.5 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-[#fbbf24] text-xs font-mono focus:outline-none focus:border-[#fbbf24]"
                        >
                          <option value="primary">⛪ Chapel Primary: Chapel of the Holy Spirit (COOU Uli)</option>
                          <option value="uli">⭐ Uli Campus: COOU First Canonical Church</option>
                          <option value="agulu">🧪 Agulu Campus: COOU Health Sciences Parapet</option>
                          <option value="igbariam">🌾 Igbariam Campus: COOU Agricultural & Arts Chapel</option>
                          <option value="youth">🔥 Youth Force: Chapel Youth Fellowship (Impact)</option>
                          <option value="choir">🎵 Choir Ministers: Chapel Voice of Holy Wisdom</option>
                          <option value="ecumenical">🤝 Council Spirit: COOU Ecumenical Council Support</option>
                        </select>
                      </div>

                      <div className="grid grid-cols-2 gap-1.5 pt-1">
                        {[
                          { key: 'primary', label: 'Primary Mark', icon: '⛪', desc: 'Central chapel identity' },
                          { key: 'uli', label: 'Uli Campus', icon: '⭐', desc: 'Stars of canonical roots' },
                          { key: 'agulu', label: 'Agulu Wing', icon: '🧪', desc: 'Medical wing shield look' },
                          { key: 'igbariam', label: 'Igbariam Wing', icon: '🌾', desc: 'Laurel/agriculture crest' },
                          { key: 'youth', label: 'Youth Force', icon: '🔥', desc: 'Pentecostal fire flare' },
                          { key: 'choir', label: 'Chapel Choir', icon: '🎵', desc: 'Symmetrical musical note' },
                        ].map((item) => (
                          <button
                            key={item.key}
                            type="button"
                            onClick={() => setFlyerData({ ...flyerData, subBrand: item.key as any })}
                            className={`p-1.5 border text-left rounded-none cursor-pointer transition-all ${
                              (flyerData.subBrand || 'primary') === item.key
                                ? 'bg-[#fbbf24]/10 border-[#fbbf24] text-white'
                                : 'bg-black/40 border-white/10 text-white/55 hover:border-white/20 hover:text-white/80'
                            }`}
                          >
                            <div className="flex items-center gap-1.5 font-mono text-[9px] font-bold">
                              <span>{item.icon}</span>
                              <span className="truncate">{item.label}</span>
                            </div>
                            <div className="text-[8px] text-white/35 mt-0.5 font-sans leading-tight truncate">
                              {item.desc}
                            </div>
                          </button>
                        ))}
                      </div>

                      <div className="pt-2 border-t border-white/5">
                        <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 uppercase tracking-wider">
                          Stamp Outer Border Geometry
                        </label>
                        <select
                          value={flyerData.badgeStyle || 'classic'}
                          onChange={(e) => setFlyerData({ ...flyerData, badgeStyle: e.target.value as any })}
                          className="w-full px-2.5 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                        >
                          <option value="classic">Standard Solid Rings Stamp</option>
                          <option value="shield">Glorious Liturgical Shield Crest</option>
                          <option value="dotted">Dotted Halo Technological Circle</option>
                          <option value="none">No Stamp Frame Enclosure</option>
                        </select>
                      </div>
                    </div>

                    {/* Custom Color Pickers */}
                    <div className="p-3 bg-white/5 border border-white/10 space-y-3">
                      <div className="flex items-center justify-between">
                        <label className="block text-[10px] font-mono font-bold text-sky-400 uppercase tracking-wider flex items-center gap-1.5">
                          <Palette className="w-3.5 h-3.5 text-sky-400" />
                          ★ Custom Design Color Pickers
                        </label>
                        <span className="text-[8px] bg-sky-950/45 text-sky-300 px-1.5 py-0.5 font-mono font-bold">CUSTOM</span>
                      </div>
                      <p className="text-[9px] text-white/55 leading-normal font-sans">
                        Customize the backdrop gradient starting tone and primary layout accent color to perfectly align with your target theological theme:
                      </p>

                      <div className="grid grid-cols-2 gap-3 pt-1">
                        {/* Background Color Picker */}
                        <div className="space-y-1.5">
                          <label className="block text-[8px] font-mono text-white/40 uppercase tracking-wider flex justify-between">
                            <span>Background Tone</span>
                            <span className="text-white/60">{flyerData.bgColor1 || "#0f172a"}</span>
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={flyerData.bgColor1 || "#0f172a"}
                              onChange={(e) => setFlyerData({ ...flyerData, bgColor1: e.target.value })}
                              className="w-7 h-7 rounded-none border border-white/20 bg-transparent cursor-pointer p-0"
                            />
                            <input
                              type="text"
                              value={flyerData.bgColor1 || "#0f172a"}
                              onChange={(e) => setFlyerData({ ...flyerData, bgColor1: e.target.value })}
                              placeholder="#0f172a"
                              className="flex-1 min-w-0 px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[10.5px] font-mono focus:outline-none focus:border-[#00FF41]"
                            />
                          </div>
                        </div>

                        {/* Design Accent Picker */}
                        <div className="space-y-1.5">
                          <label className="block text-[8px] font-mono text-white/40 uppercase tracking-wider flex justify-between">
                            <span>Design Accent</span>
                            <span className="text-white/60">{flyerData.bgColor2 || "#ebd471"}</span>
                          </label>
                          <div className="flex items-center gap-1.5">
                            <input
                              type="color"
                              value={flyerData.bgColor2 || "#ebd471"}
                              onChange={(e) => setFlyerData({ ...flyerData, bgColor2: e.target.value })}
                              className="w-7 h-7 rounded-none border border-white/20 bg-transparent cursor-pointer p-0"
                            />
                            <input
                              type="text"
                              value={flyerData.bgColor2 || "#ebd471"}
                              onChange={(e) => setFlyerData({ ...flyerData, bgColor2: e.target.value })}
                              placeholder="#ebd471"
                              className="flex-1 min-w-0 px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[10.5px] font-mono focus:outline-none focus:border-[#00FF41]"
                            />
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Quick Preset Colors Palette */}
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-white/50 mb-1.5 uppercase tracking-wider flex items-center justify-between">
                        <span>Quick Preset Color Schemes</span>
                        <span className="text-[8px] text-emerald-400 font-bold font-mono">10 Palettes</span>
                      </label>
                      <div className="grid grid-cols-5 gap-1 pt-0.5">
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#0a0f1d", bgColor2: "#ebd471" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#0a0f1d] border border-white/10 hover:border-[#00FF41] text-[#ebd471] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Midnight Gold"
                        >
                          Gold
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#580514", bgColor2: "#fd8a05" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#580514] border border-white/10 hover:border-[#00FF41] text-[#fd8a05] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Fiery Revival (Flame)"
                        >
                          Flame
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#1e1b4b", bgColor2: "#38bdf8" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#1e1b4b] border border-white/10 hover:border-[#00FF41] text-[#38bdf8] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Indigo Cyber"
                        >
                          Cyan
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#064e3b", bgColor2: "#34d399" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#064e3b] border border-white/10 hover:border-[#00FF41] text-[#34d399] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Emerald Faith"
                        >
                          Emerald
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#2e1065", bgColor2: "#e9d5ff" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#2e1065] border border-white/10 hover:border-[#00FF41] text-[#e9d5ff] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Sovereign Purple (Violet)"
                        >
                          Violet
                        </button>

                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#4c0519", bgColor2: "#fef08a" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#4c0519] border border-white/10 hover:border-[#00FF41] text-[#fef08a] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Crimson Glory"
                        >
                          Maroon
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#111827", bgColor2: "#f59e0b" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#111827] border border-white/10 hover:border-[#00FF41] text-[#f59e0b] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Amber Dust"
                        >
                          Amber
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#0b1528", bgColor2: "#ebd471" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#0b1528] border border-white/10 hover:border-[#00FF41] text-[#ebd471] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Starlight Ocean"
                        >
                          Ocean
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#022c22", bgColor2: "#4ade80" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#022c22] border border-white/10 hover:border-[#00FF41] text-[#4ade80] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Forest Oasis"
                        >
                          Forest
                        </button>
                        <button
                          type="button"
                          onClick={() => setFlyerData({ ...flyerData, bgColor1: "#0f172a", bgColor2: "#e2e8f0" })}
                          className="px-1 py-1 text-[8.5px] font-mono bg-[#0f172a] border border-white/10 hover:border-[#00FF41] text-[#e2e8f0] text-center cursor-pointer transition-all active:scale-95 leading-tight"
                          title="Premium Slate"
                        >
                          Slate
                        </button>
                      </div>
                    </div>

                    {/* Invitation Text Footer Promo Link Option */}
                    <div className="pt-2">
                      <label className="block text-[9px] font-mono font-bold text-[#FFD700] mb-1 uppercase tracking-wider flex items-center justify-between">
                        <span>Invitation Footer Signature</span>
                        <span className="text-[8px] text-white/30 lowercase">(leave empty to disable)</span>
                      </label>
                      <input
                        type="text"
                        value={flyerData.customSignature !== undefined ? flyerData.customSignature : "Rendered via FlyerFactory.ai — Chapel of the Holy Spirit Church Media Suite, Anambra State"}
                        onChange={(e) => setFlyerData({ ...flyerData, customSignature: e.target.value })}
                        placeholder="e.g. Chapel of the Holy Spirit, COOU Uli"
                        className="w-full px-2.5 py-1.5 rounded-none bg-[#05070a] border border-white/20 text-[#00FF41] text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                      />
                    </div>
                  </div>

                  {/* ADVANCED AI SLIDERS WEIGHT (For Sundays / Revival / Bible Study backgrounds) */}
                  {true && (
                    <div className="pt-3 border-t border-white/10 space-y-3">
                      <h4 className="text-[10px] font-mono font-bold text-white/50 uppercase tracking-[0.15em]">
                        Stability AI Prompt Tuners
                      </h4>

                      {/* Golden rays */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                          <span>Golden Rays Weight</span>
                          <span className="text-[#FFD700] font-bold">:{flyerData.raysWeight.toFixed(2)}</span>
                        </div>
                        <input
                          type="range"
                          min="0.5"
                          max="2.0"
                          step="0.1"
                          value={flyerData.raysWeight}
                          onChange={(e) => setFlyerData({ ...flyerData, raysWeight: parseFloat(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Number of rays */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                          <span>Canvas Rays Count</span>
                          <span className="text-white font-bold">{flyerData.raysCount} beams</span>
                        </div>
                        <input
                          type="range"
                          min="8"
                          max="24"
                          value={flyerData.raysCount}
                          onChange={(e) => setFlyerData({ ...flyerData, raysCount: parseInt(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>

                      {/* Bokeh density */}
                      <div>
                        <div className="flex justify-between text-xs font-mono text-white/60 mb-1">
                          <span>Bokeh Density</span>
                          <span className="text-white font-bold">{flyerData.bokehDensity} particles</span>
                        </div>
                        <input
                          type="range"
                          min="10"
                          max="30"
                          value={flyerData.bokehDensity}
                          onChange={(e) => setFlyerData({ ...flyerData, bokehDensity: parseInt(e.target.value) })}
                          className="w-full accent-[#00FF41] bg-[#05070a] h-1 appearance-none cursor-pointer"
                        />
                      </div>
                    </div>
                  )}

                </div>
              </div>

            </div>

            {/* RIGHT WORKSPACE PREVIEW FRAME (Cols 7) */}
            <div className="lg:col-span-7 space-y-6 lg:sticky lg:top-24">
              
              {/* Core Render Showcase card */}
              <div className="bg-white/5 border border-white/10 rounded-none p-5 relative overflow-hidden space-y-4">
                
                {/* Visual Header */}
                <div className="flex items-center justify-between pb-3 border-b border-white/10">
                  <div className="space-y-0.5">
                    <h3 className="font-mono text-xs uppercase tracking-[0.25em] text-white/50">
                      WhatsApp Portrait Screen Mock
                    </h3>
                    <p className="text-white/45 text-[10px] font-mono uppercase">
                      Aspect fit: 1080x1350 (COOU CAMPUS SPEC)
                    </p>
                  </div>
                  
                  {/* Quick Action buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        // Make micro-adjustments to rays and bokehs representing AI background regenerations
                        setFlyerData(prev => ({
                          ...prev,
                          raysCount: Math.floor(Math.random() * (22 - 10 + 1)) + 10,
                          bokehDensity: Math.floor(Math.random() * (30 - 12 + 1)) + 12,
                          spotlightIntensity: parseFloat((Math.random() * (0.9 - 0.4) + 0.4).toFixed(2))
                        }));
                      }}
                      className="p-2 bg-[#05070a] border border-white/20 hover:border-[#00FF41] hover:text-[#00FF41] text-white/60 rounded-none transition-all"
                      title="Regenerate Seed and Background"
                    >
                      <RotateCw className="w-4.5 h-4.5" />
                    </button>
                    
                    <button
                      onClick={downloadHighResFlyer}
                      className="flex items-center gap-1.5 px-3 py-2 bg-[#00FF41] text-black hover:bg-[#FFD700] rounded-none font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
                      title="Download Lossless PNG Vector and Backdrop"
                    >
                      <Download className="w-4 h-4 text-black" />
                      Export PNG
                    </button>

                    <button
                      onClick={downloadHighResPDF}
                      className="flex items-center gap-1.5 px-3 py-2 bg-sky-500 text-black hover:bg-sky-400 rounded-none font-black text-xs uppercase tracking-wider transition-all cursor-pointer"
                      title="Export high-resolution PDF for professional parish printing"
                    >
                      <FileText className="w-4 h-4 text-black" />
                      Print PDF
                    </button>
                  </div>
                </div>

                {/* THE FLYER CANVAS WRAPPER */}
                <div className="w-full max-w-md mx-auto relative">
                  <FlyerCanvas type={flyerType} data={flyerData} />
                </div>

                {/* UNIFIED SENDER BUNDLER ACCELERATOR */}
                <button
                  onClick={() => setActiveModal('share_pack')}
                  className="w-full py-3.5 px-4 bg-gradient-to-r from-[#00FF41] via-[#FFD700] to-[#E11D48] text-black font-black text-xs uppercase tracking-[0.18em] flex items-center justify-center gap-2 rounded-none hover:opacity-90 active:translate-y-px transition-all cursor-pointer shadow-lg"
                  title="Export flyer image and formatted announcement details simultaneously"
                >
                  <Send className="w-4.5 h-4.5 text-black" />
                  Send Flyer & Everything Together
                </button>

                {/* INTERACTIVE DEMO CTA SIMULATOR (Activates simulated features for flyer buttons!) */}
                <div className="bg-[#05070a]/60 border border-white/10 p-4 rounded-none space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[#00FF41] font-bold">
                      Interactive Live Event Action Simulator
                    </span>
                    <span className="text-[8px] px-2 py-0.5 bg-[#00FF41]/10 text-[#00FF41] font-mono border border-[#00FF41]/20">
                      LIVE CONSOLE
                    </span>
                  </div>
                  
                  <p className="text-[11px] font-mono text-white/60 leading-relaxed">
                    Test the Call-To-Action (CTA) buttons designated on the generated flyer artwork:
                  </p>

                  <div className="grid grid-cols-2 gap-3 pb-1">
                    <button
                      onClick={handlePrimaryCTA}
                      className="py-2.5 px-4 bg-[#00FF41] hover:bg-[#FFD700] text-black font-black text-xs uppercase tracking-widest transition-all cursor-pointer flex items-center justify-center gap-1.5 active:translate-y-px"
                      title={`Trigger Primary Action: ${flyerData.ctaPrimary}`}
                    >
                      <span className="text-xs">♥</span>
                      <span className="truncate">{flyerData.ctaPrimary.toUpperCase() || 'JOIN US'}</span>
                    </button>
                    
                    <button
                      onClick={handleSecondaryCTA}
                      className="py-2.5 px-4 bg-transparent border border-white/20 hover:border-[#00FF41] hover:text-[#00FF41] text-white font-mono text-xs uppercase tracking-wider transition-all cursor-pointer flex items-center justify-center gap-1.5 active:translate-y-px"
                      title={`Trigger Secondary Action: ${flyerData.ctaSecondary}`}
                    >
                      <span>{copiedStatus === 'bible_verse' ? '✓' : '↗'}</span>
                      <span className="truncate">
                        {copiedStatus === 'bible_verse' ? 'COPIED!' : (flyerData.ctaSecondary.toUpperCase() || 'SHARE')}
                      </span>
                    </button>
                  </div>

                  <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-wide">
                    {flyerType === 'bible_study' 
                      ? "Mon Study creative stream triggers registered attendees seat reservations and study guide compiler."
                      : "Sunday and Revival creative streams configure RSVPs, Calendar additions, and instant WhatsApp Campaigns."}
                  </p>
                </div>

                <div className="text-center font-mono text-[9px] uppercase tracking-wider text-white/40">
                  Exported PNG yields actual 1080x1350 canvas rasterization at highest pixel capacity.
                </div>
              </div>

              {/* COPY-PROMPTS SANITATION PANEL (Exposes prompts for Sundays/Wednesday/Monday) */}
              {true && (
                <div className="bg-white/5 border border-white/10 rounded-none p-5 space-y-3.5">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10">
                    <span className="font-mono text-xs uppercase tracking-[0.2em] text-white/80">
                      FlyerFactory Stability AI Backdrop Prompt
                    </span>
                    <span className="text-[9px] bg-[#FFD700]/10 border border-[#FFD700]/30 text-[#FFD700] px-2 py-0.5 rounded-none font-mono uppercase tracking-wider">
                      Creative Stream
                    </span>
                  </div>

                  <p className="text-white/60 font-mono text-[11px] leading-relaxed">
                    Here is the precise visual formulation fed into Stability AI for the backgrounds. Weights prevent unwanted text overlays:
                  </p>

                  <div className="p-3.5 rounded-none bg-black/50 text-xs font-mono text-white/75 select-all border border-white/10 leading-relaxed max-h-32 overflow-y-auto">
                    {flyerType === 'sunday' ? prompts.sunday : flyerType === 'revival' ? prompts.revival : prompts.bible_study}
                  </div>

                  <button
                    onClick={() => copyToClipboard(
                      flyerType === 'sunday' ? prompts.sunday : flyerType === 'revival' ? prompts.revival : prompts.bible_study,
                      flyerType as 'sunday' | 'revival' | 'bible_study'
                    )}
                    className="w-full py-2 bg-black/45 hover:bg-black/85 border border-white/20 hover:border-[#00FF41] text-white/80 hover:text-white rounded-none flex items-center justify-center gap-2 text-[10px] font-mono uppercase tracking-wider transition-all"
                  >
                    {copiedPrompt === flyerType ? (
                      <>
                        <Check className="w-4 h-4 text-[#00FF41]" />
                        Prompt Block Copied!
                      </>
                    ) : (
                      <>
                        <Clipboard className="w-4 h-4" />
                        Copy text-free stability prompt to clipboard
                      </>
                    )}
                  </button>
                </div>
              )}

            </div>

          </div>
        )}

      </main>

      {/* 3. APP FOOTER */}
      <footer className="border-t border-white/10 bg-[#05070a]/90 mt-16 px-6 py-10 text-center text-white/50 font-mono text-[10px] uppercase tracking-widest relative">
        <div className="max-w-7xl mx-auto space-y-2">
          <p>
            Chapel of the Holy Spirit (COOU) Uli campus
          </p>
          <p className="text-white/30 normal-case font-normal text-[11px] tracking-wide">
            Design Philosophy: "AI where creative, templates where it's critical" — © 2026 FlyerFactory Hybrid Media Engine. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ================= INTERACTIVE POPUP MODALS SIMULATOR ================= */}
      {activeModal && (
        <div className="fixed inset-0 bg-black/8 w-full h-full bg-opacity-80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-[#05070a] border border-white/15 w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-none p-6 relative space-y-5 shadow-2xl">
            
            {/* Modal Exit Button */}
            <button
              onClick={() => {
                setActiveModal(null);
                setRsvpConfirmed(false);
                setReminderSet(false);
              }}
              className="absolute top-4 right-4 p-1 bg-white/5 border border-white/10 hover:border-[#00FF41] hover:text-[#00FF41] text-white/70 transition-all cursor-pointer"
              title="Close modal window"
            >
              <X className="w-4 h-4" />
            </button>

            {/* --- 1. RSVP / JOIN US MODAL --- */}
            {activeModal === 'rsvp' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <UserPlus className="w-5 h-5 text-[#00FF41]" />
                  <h3 className="text-base font-mono uppercase tracking-[0.2em] text-white">
                    Chapel RSVP Registration
                  </h3>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  You are RSVP-ing for the Chapel of the Holy Spirit Service: 
                  <strong className="text-white block mt-1 uppercase font-mono text-sm tracking-wide">
                    {flyerData.theme}
                  </strong>
                </p>

                <div className="space-y-3 p-4 bg-white/5 border border-white/10">
                  <div>
                    <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 tracking-widest uppercase">
                      STUDENT REGISTERED NAME
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={rsvpName}
                        onChange={(e) => setRsvpName(e.target.value)}
                        placeholder="e.g. Brother Emmanuel Chinedu"
                        className="flex-1 px-3 py-2 bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                      />
                      <button
                        onClick={() => {
                          if (rsvpName.trim()) {
                            setRsvpList(prev => [...prev, rsvpName.trim()]);
                            setRsvpName("");
                            setRsvpConfirmed(true);
                          }
                        }}
                        className="px-4 py-2 bg-[#00FF41] hover:bg-[#FFD700] text-black font-black text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                      >
                        Confirm Seat
                      </button>
                    </div>
                  </div>

                  {rsvpConfirmed && (
                    <div className="p-2.5 bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] font-mono text-[10px] uppercase text-center tracking-wider animate-pulse">
                      ★ SEAT SECURED! Thank you for joining us! ★
                    </div>
                  )}
                </div>

                {/* RSVP Seats list */}
                <div className="space-y-2">
                  <div className="flex justify-between items-center text-[10px] font-mono uppercase text-white/50 tracking-wider">
                    <span>Registered Attendees ({rsvpList.length})</span>
                    <span className="text-[#00FF41]">Capacity: Uncapped</span>
                  </div>
                  <div className="h-28 overflow-y-auto bg-black/60 border border-white/10 p-2.5 space-y-1.5 font-mono text-xs">
                    {rsvpList.map((name, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-white/80">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00FF41]" />
                        <span>{name}</span>
                        <span className="text-[9px] text-white/30 ml-auto uppercase">CHAPEL_CHURCH</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="text-[10px] font-mono text-white/40 leading-relaxed uppercase tracking-wide">
                  📌 Location details: {flyerData.venueCode} • Begins at {flyerData.timeText} on {flyerData.dateText}.
                </div>
              </div>
            )}

            {/* --- 2. SHARE CAMPAIGN / INVITATION GENERATOR --- */}
            {activeModal === 'invite' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <Share2 className="w-5 h-5 text-[#00FF41]" />
                  <h3 className="text-base font-mono uppercase tracking-[0.2em] text-white">
                    WhatsApp Campaign Generator
                  </h3>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The FlyerFactory media suite automatically bundles the sermon asset overlay schema into a copyable WhatsApp Invitation Template:
                </p>

                <div className="p-3.5 bg-black/50 border border-white/10 font-mono text-xs text-white/95 text-left select-all whitespace-pre-wrap max-h-48 overflow-y-auto leading-relaxed">
{`🔥 CHAPEL OF THE HOLY SPIRIT CHURCH INVITE 🔥

Hey friend! I'm inviting you special to our upcoming church service at Chapel of the Holy Spirit on Uli campus, Anambra State!

🎙️ Theme: ${flyerData.theme.toUpperCase()}
📖 Scripture text: ${flyerData.scripture}
🎙️ Ministration by: ${flyerData.minister}

📍 Venue: ${flyerData.venueCode}
🕒 Schedule: ${flyerData.dateText} at ${flyerData.timeText}
✨ Call-To-Action: ${flyerData.ctaPrimary} / ${flyerData.ctaSecondary}

"Arise and walk into covenant speed." Come as you are, leave transformed!`}
                </div>

                <div className="grid grid-cols-2 gap-3.5 pt-2">
                  <button
                    onClick={() => {
                      const template = `🔥 CHAPEL OF THE HOLY SPIRIT CHURCH INVITE 🔥\n\nHey friend! I'm inviting you special to our upcoming church service at Chapel of the Holy Spirit on Uli campus, Anambra State!\n\n🎙️ Theme: ${flyerData.theme.toUpperCase()}\n📖 Scripture: ${flyerData.scripture}\n🎙️ Minister: ${flyerData.minister}\n📍 Venue: ${flyerData.venueCode}\n🕒 Schedule: ${flyerData.dateText} at ${flyerData.timeText}\n\n"Arise and walk into covenant speed." Come as you are, leave transformed!`;
                      handleCopyText(template, 'whatsapp_invite');
                    }}
                    className="py-2.5 px-4 bg-[#00FF41] hover:bg-[#FFD700] text-black font-black text-xs font-mono uppercase tracking-widest transition-all cursor-pointer text-center"
                  >
                    {copiedStatus === 'whatsapp_invite' ? '✓ COP_BLOCK_OK' : 'Copy Message Block'}
                  </button>
                  
                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                      `🔥 CHAPEL OF THE HOLY SPIRIT CHURCH INVITE 🔥\n\nHey friend! I'm inviting you special to our upcoming church service at Chapel of the Holy Spirit on Uli campus, Anambra State!\n\n🎙️ Theme: ${flyerData.theme.toUpperCase()}\n📖 Scripture: ${flyerData.scripture}\n🎙️ Minister: ${flyerData.minister}\n📍 Venue: ${flyerData.venueCode}\n🕒 Schedule: ${flyerData.dateText} at ${flyerData.timeText}\n\n"Arise and walk into covenant speed." Come as you are, leave transformed!`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-4 bg-transparent border border-white/20 hover:border-[#00FF41] hover:text-[#00FF41] text-white font-mono text-xs uppercase tracking-wider transition-all text-center flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <span>↗</span> Share via Web WhatsApp
                  </a>
                </div>

                <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-wide">
                  Share text format features native emoji tags optimized for sub-Saharan campus networks.
                </p>
              </div>
            )}

            {/* --- 3. SET REMINDER MODAL --- */}
            {activeModal === 'reminder' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <Bell className="w-5 h-5 text-[#FFD700]" />
                  <h3 className="text-base font-mono uppercase tracking-[0.2em] text-white">
                    Campus Worship Alarm Controls
                  </h3>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  Set up a dynamic system alert so you never miss the upcoming Revival encounter: 
                  <strong className="text-[#FFD700] uppercase block mt-1 font-mono text-sm tracking-wider w-full truncate">
                    {flyerData.theme}
                  </strong>
                </p>

                <div className="space-y-3.5 p-4 bg-white/5 border border-white/10">
                  <div className="flex gap-4">
                    <label className="flex items-center gap-2 text-xs font-mono cursor-pointer text-white/80">
                      <input
                        type="radio"
                        checked={reminderConfig.type === 'email'}
                        onChange={() => setReminderConfig({ ...reminderConfig, type: 'email' })}
                        className="accent-[#00FF41]"
                      />
                      Email Notification
                    </label>
                    <label className="flex items-center gap-2 text-xs font-mono cursor-pointer text-white/80">
                      <input
                        type="radio"
                        checked={reminderConfig.type === 'push'}
                        onChange={() => setReminderConfig({ ...reminderConfig, type: 'push' })}
                        className="accent-[#00FF41]"
                      />
                      Calendar File (.ICS)
                    </label>
                  </div>

                  {reminderConfig.type === 'email' ? (
                    <div>
                      <label className="block text-[9px] font-mono font-bold text-white/50 mb-1 tracking-widest uppercase">
                        STABILITY_SYSTEM ALERT EMAIL ADDRESS
                      </label>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={reminderConfig.value}
                          onChange={(e) => setReminderConfig({ ...reminderConfig, value: e.target.value })}
                          placeholder="student-exco@coou.edu.ng"
                          className="flex-1 px-3 py-2 bg-[#05070a] border border-white/20 text-white text-xs font-mono focus:outline-none focus:border-[#00FF41]"
                        />
                        <button
                          onClick={() => {
                            if (reminderConfig.value.trim()) {
                              setReminderSet(true);
                            }
                          }}
                          className="px-4 py-2 bg-[#FFD700] hover:bg-[#00FF41] text-black font-black text-xs font-mono uppercase tracking-wider transition-all cursor-pointer"
                        >
                          Approve Alert
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="space-y-2 text-center pt-1.5">
                      <button
                        onClick={generateICSFile}
                        className="w-full py-2.5 px-4 bg-[#FFD700] hover:bg-[#00FF41] text-black font-bold text-xs font-mono uppercase tracking-widest transition-all cursor-pointer"
                      >
                        Generate and download Calendar (.ICS) File
                      </button>
                      <p className="text-[9px] font-mono text-white/40 uppercase tracking-widest">
                        Perfect for Apple Calendar, Google Calendar, and Android alarms.
                      </p>
                    </div>
                  )}

                  {reminderSet && (
                    <div className="p-2.5 bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] font-mono text-[10px] uppercase text-center tracking-wider">
                      {reminderConfig.type === 'email' 
                        ? `✔ ALERT SET! Email confirmation registered for: ${reminderConfig.value}`
                        : "✔ CALENDAR REMINDER DOWNLOADED SUCCESSFULLY!"}
                    </div>
                  )}
                </div>

                <div className="text-[10px] font-mono text-white/40 leading-relaxed uppercase tracking-wide">
                  📌 Date: {flyerData.dateText} • Hour: {flyerData.timeText} • Campus Site: {flyerData.venueCode}
                </div>
              </div>
            )}

            {/* --- 4. SECT STUDY GUIDE DOWNLOAD MODAL --- */}
            {activeModal === 'guide' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <Layers className="w-5 h-5 text-rose-400" />
                  <h3 className="text-base font-mono uppercase tracking-[0.2em] text-white">
                    Monday Bible Study Materials Outline
                  </h3>
                </div>

                <div className="p-4 bg-rose-950/20 border border-rose-900/40 space-y-2">
                  <span className="font-mono text-[10px] font-bold text-[#FFD700] block tracking-wide uppercase">
                    THEOLOGICAL DIRECTIVES (STRICT INTEL)
                  </span>
                  <p className="text-xs text-white/80 leading-relaxed font-sans font-medium">
                    "2 Timothy 2:15 - Study to shew thyself approved unto God, a workman that needeth not to be ashamed, rightly dividing the word of truth."
                  </p>
                </div>

                <div className="space-y-2">
                  <span className="text-[10px] font-mono uppercase text-white/50 tracking-wider">Historical Course Outlines</span>
                  <div className="bg-black/60 border border-white/10 p-4 space-y-3 font-mono text-left max-h-48 overflow-y-auto">
                    <div>
                      <h4 className="text-[11px] font-bold text-[#00FF41] uppercase tracking-wider">I. Workman Dedication Framework</h4>
                      <p className="text-[11px] text-white/60 leading-relaxed mt-0.5">
                        Deep dive into scholarly practices to prepare uncompromised student ministers on the Uli campus. Eliminating doctrinal bias.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-[#00FF41] uppercase tracking-wider">II. Doctrinal Integrity and Contextual Translation</h4>
                      <p className="text-[11px] text-white/60 leading-relaxed mt-0.5">
                        Addressing structural recovery of Hebrew manuscripts to right dividing spiritual dimensions and truths.
                      </p>
                    </div>
                    <div>
                      <h4 className="text-[11px] font-bold text-[#00FF41] uppercase tracking-wider">III. Applied Apologetics for Campus Fellowship</h4>
                      <p className="text-[11px] text-white/60 leading-relaxed mt-0.5">
                        Living an optimized exemplary life across academic departments in accordance with COOU brand regulations.
                      </p>
                    </div>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={downloadStudyGuide}
                    className="w-full flex items-center justify-center gap-2 py-3 px-4 bg-[#E11D48] hover:bg-rose-500 text-white font-black text-xs font-mono uppercase tracking-widest transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4 text-white" />
                    Download Study Digest Booklet (.TXT File)
                  </button>
                </div>

                <p className="text-[9px] font-mono text-white/40 text-center uppercase tracking-wider">
                  Doctrinal guides are compiled server-side to prevent content drifting or translation bias.
                </p>
              </div>
            )}

            {/* --- 5. UNIFIED SHARE BUNDLE PACK MODAL --- */}
            {activeModal === 'share_pack' && (
              <div className="space-y-4">
                <div className="flex items-center gap-2 pb-2 border-b border-white/10">
                  <Send className="w-5 h-5 text-[#00FF41]" />
                  <h3 className="text-base font-mono uppercase tracking-[0.2em] text-white">
                    Unified Media Pack Creator
                  </h3>
                </div>

                <p className="text-xs text-white/70 leading-relaxed font-sans">
                  The FlyerFactory builder allows you to simultaneously compile your beautiful flyer artwork AND the textual invitation details ("everything") into a single cohesive dispatch.
                </p>

                {/* Walkthrough Instructions Checklist */}
                <div className="p-3 bg-white/5 border border-white/10 rounded-none space-y-2.5">
                  <span className="font-mono text-[10px] font-bold text-[#FFD700] hover:text-[#00FF41] block tracking-wider uppercase">
                    💡 How to Send both together (WhatsApp & Telegram guide)
                  </span>
                  <div className="space-y-2 font-mono text-[11px] text-white/80 leading-relaxed">
                    <div className="flex items-start gap-2">
                      <span className="text-[#00FF41] font-bold">1.</span>
                      <span>Click the large <strong className="text-white">"Launch Dual-Action Bundle Sender"</strong> button below.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#00FF41] font-bold">2.</span>
                      <span>The high-resolution flyer image will instantly save to your device's downloads folder.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#00FF41] font-bold">3.</span>
                      <span>The formatted text announcement (Theme, Schedule, Scripture) is copied to your clipboard.</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-[#00FF41] font-bold">4.</span>
                      <span>In WhatsApp or Telegram, simply select your contact, <strong className="text-[#FFD700]">select the flyer from your gallery</strong>, <strong className="text-[#00FF41]">paste (Ctrl+V / Long-press Paste) the caption</strong>, and send!</span>
                    </div>
                  </div>
                </div>

                {/* Interactive Dynamic Previews */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                  {/* Text Announcement Block */}
                  <div className="space-y-1.5 flex flex-col">
                    <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                      📝 Pre-formatted text details:
                    </span>
                    <textarea
                      readOnly
                      rows={6}
                      value={getCompiledTextDetails()}
                      className="w-full flex-1 p-2 bg-black/60 border border-white/10 text-[10px] font-mono text-white/80 leading-relaxed select-all focus:outline-none"
                    />
                    <button
                      onClick={() => {
                        navigator.clipboard.writeText(getCompiledTextDetails());
                        setCopiedStatus('media_bundle');
                        setTimeout(() => setCopiedStatus(null), 3000);
                      }}
                      className="w-full py-1.5 bg-white/5 hover:bg-white/15 border border-white/20 hover:border-[#00FF41] text-xs font-mono uppercase tracking-wider text-white transition-all flex items-center justify-center gap-1"
                    >
                      {copiedStatus === 'media_bundle' ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#00FF41]" />
                          Copied to Clipboard!
                        </>
                      ) : (
                        <>
                          <Clipboard className="w-3.5 h-3.5" />
                          Copy Announcement Text
                        </>
                      )}
                    </button>
                  </div>

                  {/* Flyer Status Block */}
                  <div className="space-y-1.5 flex flex-col justify-between">
                    <div className="space-y-1.5">
                      <span className="text-[10px] font-mono text-white/50 uppercase tracking-wider block">
                        🖼️ Flyer Artwork:
                      </span>
                      <div className="p-3 bg-[#0d1520] border border-white/10 text-center space-y-2">
                        <div className="w-16 h-20 bg-gradient-to-tr from-[#E11D48] to-[#ebd471] mx-auto flex items-center justify-center border border-white/20 shadow-md">
                          <span className="font-mono text-[9px] text-black font-extrabold uppercase tracking-wide">
                            FLYER
                          </span>
                        </div>
                        <div className="space-y-0.5">
                          <span className="block text-[10px] font-mono text-white font-bold uppercase truncate">
                            {flyerData.theme}
                          </span>
                          <span className="block text-[8px] font-mono text-white/40 uppercase">
                            Raster size: 1080x1350 PNG
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-2">
                      <button
                        onClick={downloadHighResFlyer}
                        className="py-1.5 bg-white/5 hover:bg-white/15 border border-white/20 hover:border-[#00FF41] text-xs font-mono uppercase tracking-wider text-white transition-all flex items-center justify-center gap-1 cursor-pointer"
                        title="Download lossless PNG flyer artwork"
                      >
                        <Download className="w-3.5 h-3.5" />
                        PNG Image
                      </button>

                      <button
                        onClick={downloadHighResPDF}
                        className="py-1.5 bg-sky-950/40 hover:bg-sky-900/60 border border-sky-500/30 hover:border-sky-400 text-xs font-mono uppercase tracking-wider text-sky-300 transition-all flex items-center justify-center gap-1 cursor-pointer"
                        title="Download high-resolution flyer PDF"
                      >
                        <FileText className="w-3.5 h-3.5" />
                        Print PDF
                      </button>
                    </div>
                  </div>
                </div>

                {/* Ultimate Dual Action Launch Button */}
                <div className="pt-2">
                  <button
                    onClick={shareUnifiedPack}
                    className="w-full flex items-center justify-center gap-2.5 py-4 px-4 bg-gradient-to-r from-[#00FF41] via-[#FFD700] to-[#E11D48] text-black font-black text-xs font-mono uppercase tracking-[0.2em] transition-all hover:scale-[1.01] active:translate-y-px cursor-pointer"
                  >
                    <Send className="w-4.5 h-4.5 text-black" />
                    Launch Dual-Action Bundle Sender
                  </button>
                </div>

                {copiedStatus === 'media_bundle' && (
                  <div className="p-3 bg-[#00FF41]/10 border border-[#00FF41]/30 text-[#00FF41] font-mono text-[10px] uppercase text-center tracking-widest animate-pulse leading-relaxed">
                    ★ SUCCESS! Flyer downloaded & caption copied! ★ <br />
                    Opening external application messenger... attach and paste!
                  </div>
                )}
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
