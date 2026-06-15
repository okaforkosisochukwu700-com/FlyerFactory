import React, { useState } from 'react';
import { 
  Sparkles, 
  Palette, 
  LayoutGrid, 
  Flame, 
  BookOpen, 
  Bookmark, 
  Star, 
  ExternalLink, 
  Sliders, 
  Download, 
  Check, 
  RotateCw,
  Clock,
  MapPin,
  HelpCircle,
  Copy,
  Printer
} from 'lucide-react';
import { FlyerData, FlyerType } from '../types';
import { FlyerCanvas } from './FlyerCanvas';

interface TemplateGalleryProps {
  onSelectTemplate: (template: FlyerData, type: FlyerType) => void;
  currentFlyerData: FlyerData;
}

// 1. Definition of distinct color palettes
interface ColorPalette {
  id: string;
  name: string;
  desc: string;
  bg1: string;
  bg2: string;
}

const COLOR_PALETTES: ColorPalette[] = [
  { id: 'midnight_royalty', name: 'Midnight Royalty', desc: 'Anointed Deep Slate & Rich Gold', bg1: '#0f172a', bg2: '#ebd471' },
  { id: 'pentecostal_flame', name: 'Pentecostal Flame', desc: 'Gothic Dark Crimson & Fiery Orange', bg1: '#3f0712', bg2: '#f97316' },
  { id: 'celestial_blue', name: 'Celestial Ocean', desc: 'Sovereign Intense Navy & Ethereal Cyan', bg1: '#0c4a6e', bg2: '#38bdf8' },
  { id: 'emerald_harvest', name: 'Emerald Glory', desc: 'Gothic Forest Green & Radiant Golden-Mint', bg1: '#022c22', bg2: '#34d399' },
  { id: 'amethyst_cathedral', name: 'Cathedral Amethyst', desc: 'Sacred Dark Violet & Radiant Lavender', bg1: '#2e1065', bg2: '#c084fc' },
  { id: 'desert_gold', name: 'Sands of Grace', desc: 'Granite Charcoal Slate & Desert Amber', bg1: '#292524', bg2: '#f59e0b' },
  { id: 'cyberpunk_neon', name: 'Synthwave Prophecy', desc: 'Futuristic Deep Black & Cyber Pink', bg1: '#08020f', bg2: '#f43f5e' },
  { id: 'classic_mono', name: 'Apostolic Vintage', desc: 'High Contrast Pitch Black & Antique Off-white', bg1: '#000000', bg2: '#f3f4f6' }
];

// 2. Beautiful templates configured with different backdrops, styles, and alignments
interface FlyerTemplate {
  id: string;
  name: string;
  category: FlyerType | 'special';
  desc: string;
  recommendPalette: string; // ColorPalette ID
  data: FlyerData;
}

const FLYER_TEMPLATES: FlyerTemplate[] = [
  {
    id: 'persist_prevail',
    name: 'Sunday Persist to Prevail',
    category: 'sunday',
    desc: 'The flagship covenant speed Sunday layout, emphasizing solid displays & deep gradients.',
    recommendPalette: 'midnight_royalty',
    data: {
      theme: "Persist to Prevail",
      scripture: "Hebrews 10:39",
      minister: "Chapel of the Holy Spirit Ministers Group",
      tagline: "Arise and walk into covenant speed. COOU Uli special campus service.",
      dateText: "Sunday, June 21, 2026",
      timeText: "08:00 AM",
      venueCode: "COOU Campus Amphitheatre, Uli",
      ctaPrimary: "Join Us",
      ctaSecondary: "Invite Someone",
      bgColor1: "#0f172a",
      bgColor2: "#ebd471",
      raysCount: 14,
      bokehDensity: 24,
      spotlightIntensity: 0.6,
      raysWeight: 1.3,
      noTextWeight: 1.3,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1.0,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'centered',
      fontPairing: 'majestic',
      borderStyle: 'regal',
      backgroundPreset: 'custom',
      textureStyle: 'none',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/fellowship-registration",
      qrCodeSize: 110,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'holy_ghost_ignition',
    name: 'Pentecostal Flame Revival',
    category: 'revival',
    desc: 'Highly charged Crimson Surge backdrop designed for high energy, holy ghost fire summits.',
    recommendPalette: 'pentecostal_flame',
    data: {
      theme: "Holy Ghost Ignition",
      scripture: "Acts 1:8",
      minister: "Evang. Kenechukwu Okafor",
      tagline: "Experiencing the raw combustion of the word. Unleashing apostolic authority on campus.",
      dateText: "Fri - Sun, July 10-12, 2026",
      timeText: "05:00 PM Daily",
      venueCode: "Covenant Dome Overflows, COOU Uli",
      ctaPrimary: "RSVP Seat",
      ctaSecondary: "Stream/Live",
      bgColor1: "#3f0712",
      bgColor2: "#f97316",
      raysCount: 18,
      bokehDensity: 35,
      spotlightIntensity: 0.8,
      raysWeight: 1.5,
      noTextWeight: 1.2,
      includeLogo: true,
      showCutout: true,
      cutoutScale: 1.05,
      cutoutPositionX: 0,
      cutoutPositionY: -10,
      designStyle: 'centered',
      fontPairing: 'geometric',
      borderStyle: 'brutalist',
      backgroundPreset: 'crimson_surge',
      textureStyle: 'dust_scratches',
      starsDecoration: true,
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/holy-ghost-revival",
      qrCodeSize: 115,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'word_forge_bible',
    name: 'Campus Bible Study Word Forge',
    category: 'bible_study',
    desc: 'Golden sacred orbits background paired with a bold study template emphasizing scriptures and notes.',
    recommendPalette: 'amethyst_cathedral',
    data: {
      theme: "Word of Truth & Life",
      scripture: "2 Timothy 2:15",
      minister: "Pastor Dr. Chioma Uzor",
      tagline: "Navigating scripture manuscripts. Approving ourselves workmen with zero shame.",
      dateText: "Every Wednesday",
      timeText: "04:30 PM",
      venueCode: "Engineering Assembly Theater, Uli",
      ctaPrimary: "Get Guide",
      ctaSecondary: "Copy Verse",
      bgColor1: "#2e1065",
      bgColor2: "#c084fc",
      raysCount: 8,
      bokehDensity: 12,
      spotlightIntensity: 0.4,
      raysWeight: 1.0,
      noTextWeight: 1.0,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'centered',
      fontPairing: 'geometric',
      borderStyle: 'royal_double',
      backgroundPreset: 'sacred_geometry',
      textureStyle: 'sacred_grids',
      showScriptureBlock: true,
      showScheduleBox: true,
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/bible-study-outline",
      qrCodeSize: 110,
      qrCodePosition: 'bottom_left'
    }
  },
  {
    id: 'celestial_clouds_glory',
    name: 'Grace Celestial Clouds',
    category: 'sunday',
    desc: 'Divine sky blue theme with soft volumetric cloud assets, offering high legibility and light feel.',
    recommendPalette: 'celestial_blue',
    data: {
      theme: "Covenant Speed Wonders",
      scripture: "Galatians 6:9",
      minister: "Chapel Choir of the Holy Spirit",
      tagline: "Beholding His face with unveiled countenances, transforming from glory to speed.",
      dateText: "Sunday, June 28, 2026",
      timeText: "08:30 AM",
      venueCode: "Amphitheater Center stage, Uli",
      ctaPrimary: "Register",
      ctaSecondary: "Invite Friend",
      bgColor1: "#0c4a6e",
      bgColor2: "#38bdf8",
      raysCount: 16,
      bokehDensity: 30,
      spotlightIntensity: 0.7,
      raysWeight: 1.2,
      noTextWeight: 1.2,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'minimalist',
      fontPairing: 'editorial',
      borderStyle: 'royal_double',
      backgroundPreset: 'heavenly_clouds',
      textureStyle: 'none',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/fellowship-service",
      qrCodeSize: 120,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'cathedral_glass_majesty',
    name: 'Stained Cathedral Elegance',
    category: 'sunday',
    desc: 'Beautiful church stained glass background with golden sunrays & multifaceted light patterns.',
    recommendPalette: 'emerald_harvest',
    data: {
      theme: "The Covenant Walk",
      scripture: "Deuteronomy 28:2",
      minister: "Ven. Elochukwu Onyebuchi JP",
      tagline: "Walking inside the fullness of His presence on our ivory campus gateway.",
      dateText: "Sunday, August 2, 2026",
      timeText: "08:00 AM",
      venueCode: "Amphitheater Main Covenant Arena, Uli",
      ctaPrimary: "Join Us",
      ctaSecondary: "Share Flyer",
      bgColor1: "#022c22",
      bgColor2: "#34d399",
      raysCount: 15,
      bokehDensity: 20,
      spotlightIntensity: 0.55,
      raysWeight: 1.4,
      noTextWeight: 1.4,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'editorial',
      fontPairing: 'editorial',
      borderStyle: 'regal',
      backgroundPreset: 'cathedral_glass',
      textureStyle: 'none',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/stained-glass-service",
      qrCodeSize: 110,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'cyberpunk_neon_prophecy',
    name: 'Cyberpunk Neon Prophecy',
    category: 'revival',
    desc: 'Dramatically futuristic Neon wireframe synthgrid. Built for Chapel of the Holy Spirit youth.',
    recommendPalette: 'cyberpunk_neon',
    data: {
      theme: "Prophecies in the Grid",
      scripture: "Joel 2:28",
      minister: "The Ambassador Exco Team",
      tagline: "Pouring out the fresh Spirit upon all campus departments. Our old men shall dream.",
      dateText: "Friday, July 24, 2026",
      timeText: "08:00 PM (Night Vigil)",
      venueCode: "COOU Science Multi-Complex Dome",
      ctaPrimary: "Join Live",
      ctaSecondary: "View Stream",
      bgColor1: "#08020f",
      bgColor2: "#f43f5e",
      raysCount: 12,
      bokehDensity: 15,
      spotlightIntensity: 0.9,
      raysWeight: 1.8,
      noTextWeight: 1.5,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'brutalist',
      fontPairing: 'futuristic',
      borderStyle: 'brutalist',
      backgroundPreset: 'cyberpunk_neon',
      textureStyle: 'cyber_lines',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/cyber-vigil",
      qrCodeSize: 130,
      qrCodePosition: 'bottom_right',
      qrCodeYOffset: -20,
      starsDecoration: true
    }
  },
  {
    id: 'vintage_ancient_landmark',
    name: 'Ancient Landmarks Sepia Scroll',
    category: 'bible_study',
    desc: 'Historic beige parchment with severe contrast gothic borders. Majestic and highly scholarly.',
    recommendPalette: 'desert_gold',
    data: {
      theme: "The Ancient Landmarks",
      scripture: "Jeremiah 6:16",
      minister: "Bro. Chinedu Emmanuel",
      tagline: "Standing in the cosmic ways, seeking the old path where the good way is, and walking therein.",
      dateText: "Wednesday, June 17, 2026",
      timeText: "04:00 PM",
      venueCode: "Social Science Block Annex, COOU Uli",
      ctaPrimary: "Download Guide",
      ctaSecondary: "Copy Verse",
      bgColor1: "#292524",
      bgColor2: "#f59e0b",
      raysCount: 0,
      bokehDensity: 0,
      spotlightIntensity: 0.3,
      raysWeight: 0.8,
      noTextWeight: 0.8,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'editorial',
      fontPairing: 'editorial',
      borderStyle: 'royal_double',
      backgroundPreset: 'vintage_parchment',
      textureStyle: 'dust_scratches',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/vintage-landmark",
      qrCodeSize: 110,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'apostolic_bronze_glow',
    name: 'Sacred Pillar Chapel',
    category: 'bible_study',
    desc: 'Sacred orbits combined with deep space obsidian and luminous amber spotlights. Perfectly centered.',
    recommendPalette: 'desert_gold',
    data: {
      theme: "Immovable Foundations",
      scripture: "1 Cor. 15:58",
      minister: "Chapel Intercessory Guild",
      tagline: "Deeply rooted, structural, unshakeable. Always rich in the magnificent work of the Lord.",
      dateText: "Wednesday, July 1, 2026",
      timeText: "05:00 PM",
      venueCode: "Pre-Clinic Lecture Theatre 1, Uli Campus",
      ctaPrimary: "Join Us",
      ctaSecondary: "Out outlines",
      bgColor1: "#1e1b4b",
      bgColor2: "#ebd471",
      raysCount: 10,
      bokehDensity: 8,
      spotlightIntensity: 0.5,
      raysWeight: 1.1,
      noTextWeight: 1.1,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'centered',
      fontPairing: 'geometric',
      borderStyle: 'regal',
      backgroundPreset: 'sacred_geometry',
      textureStyle: 'matrix_dots',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/pillars-study",
      qrCodeSize: 115,
      qrCodePosition: 'center_bottom',
      qrCodeYOffset: -20
    }
  },
  {
    id: 'midweek_praise_flood',
    name: 'Midweek Worship Overflow',
    category: 'sunday',
    desc: 'Vibrant Amethyst Violet mixed with cathedral overlays, capturing an immersive mood of worship.',
    recommendPalette: 'amethyst_cathedral',
    data: {
      theme: "The Midnight Cry",
      scripture: "Matthew 25:6",
      minister: "The Apostolic Praise Choir",
      tagline: "Drowning out distractions in the waters of devotion. A night of pure incense & harp.",
      dateText: "Thursday, July 23, 2026",
      timeText: "05:30 PM",
      venueCode: "Amphitheatre Center Stairs, Uli",
      ctaPrimary: "Get Seat",
      ctaSecondary: "Free Bus Route",
      bgColor1: "#2e1065",
      bgColor2: "#c084fc",
      raysCount: 16,
      bokehDensity: 40,
      spotlightIntensity: 0.75,
      raysWeight: 1.4,
      noTextWeight: 1.3,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'minimalist',
      fontPairing: 'majestic',
      borderStyle: 'regal',
      backgroundPreset: 'cathedral_glass',
      textureStyle: 'none',
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/midweek-incense",
      qrCodeSize: 115,
      qrCodePosition: 'bottom_right'
    }
  },
  {
    id: 'pentecostal_embers_glow',
    name: 'Pentecostal Embers summit',
    category: 'revival',
    desc: 'Crimson surge procedural fire with extreme brutalist overlays and thick gothic vector styling.',
    recommendPalette: 'pentecostal_flame',
    data: {
      theme: "The Baptism of Fire",
      scripture: "Luke 3:16",
      minister: "Bro. Onyeka Christian & Invitees",
      tagline: "Gathering at the campus altar. Preparing dynamic flames of fire for the next semester.",
      dateText: "August 14-16, 2026",
      timeText: "06:00 PM Daily",
      venueCode: "COOU Covenant Garden Altar (Under Trees)",
      ctaPrimary: "RSVP Now",
      ctaSecondary: "Locate Point",
      bgColor1: "#580505",
      bgColor2: "#f97316",
      raysCount: 22,
      bokehDensity: 50,
      spotlightIntensity: 0.85,
      raysWeight: 1.6,
      noTextWeight: 1.4,
      includeLogo: true,
      showCutout: false,
      cutoutScale: 1,
      cutoutPositionX: 0,
      cutoutPositionY: 0,
      designStyle: 'brutalist',
      fontPairing: 'futuristic',
      borderStyle: 'brutalist',
      backgroundPreset: 'crimson_surge',
      textureStyle: 'dust_scratches',
      starsDecoration: true,
      showQrCode: true,
      qrCodeUrl: "https://coou.edu.ng/altar-fire",
      qrCodeSize: 120,
      qrCodePosition: 'bottom_right'
    }
  }
];

export const TemplateGallery: React.FC<TemplateGalleryProps> = ({ onSelectTemplate }) => {
  const [filterCategory, setFilterCategory] = useState<FlyerType | 'all'>('all');
  const [selectedTemplate, setSelectedTemplate] = useState<FlyerTemplate>(FLYER_TEMPLATES[0]);
  const [activePalette, setActivePalette] = useState<string>(FLYER_TEMPLATES[0].recommendPalette);
  
  // Local modifications inside the Template Builder Sandbox
  const [themeCopy, setThemeCopy] = useState<string>(FLYER_TEMPLATES[0].data.theme);
  const [scriptureCopy, setScriptureCopy] = useState<string>(FLYER_TEMPLATES[0].data.scripture);
  const [ministerCopy, setMinisterCopy] = useState<string>(FLYER_TEMPLATES[0].data.minister);
  const [taglineCopy, setTaglineCopy] = useState<string>(FLYER_TEMPLATES[0].data.tagline);
  
  const [bgPresetOverride, setBgPresetOverride] = useState<string>(FLYER_TEMPLATES[0].data.backgroundPreset || 'custom');
  const [designStyleOverride, setDesignStyleOverride] = useState<string>(FLYER_TEMPLATES[0].data.designStyle || 'centered');
  const [starsOverride, setStarsOverride] = useState<boolean>(FLYER_TEMPLATES[0].data.starsDecoration || false);
  const [fontPairingOverride, setFontPairingOverride] = useState<string>(FLYER_TEMPLATES[0].data.fontPairing || 'geometric');
  const [textureStyleOverride, setTextureStyleOverride] = useState<string>(FLYER_TEMPLATES[0].data.textureStyle || 'none');

  // Filtered Templates
  const filteredTemplates = FLYER_TEMPLATES.filter(item => {
    if (filterCategory === 'all') return true;
    return item.category === filterCategory;
  });

  // Handle selecting a template base
  const handleSelectBaseTemplate = (tpl: FlyerTemplate) => {
    setSelectedTemplate(tpl);
    setActivePalette(tpl.recommendPalette);
    
    // Sync sandbox states
    setThemeCopy(tpl.data.theme);
    setScriptureCopy(tpl.data.scripture);
    setMinisterCopy(tpl.data.minister);
    setTaglineCopy(tpl.data.tagline);
    setBgPresetOverride(tpl.data.backgroundPreset || 'custom');
    setDesignStyleOverride(tpl.data.designStyle || 'centered');
    setStarsOverride(tpl.data.starsDecoration || false);
    setFontPairingOverride(tpl.data.fontPairing || 'geometric');
    setTextureStyleOverride(tpl.data.textureStyle || 'none');
  };

  // Compile full flyer details updated dynamically in real-time
  const getCompiledData = (): FlyerData => {
    const palette = COLOR_PALETTES.find(p => p.id === activePalette) || COLOR_PALETTES[0];
    return {
      ...selectedTemplate.data,
      theme: themeCopy,
      scripture: scriptureCopy,
      minister: ministerCopy,
      tagline: taglineCopy,
      bgColor1: palette.bg1,
      bgColor2: palette.bg2,
      backgroundPreset: bgPresetOverride as any,
      designStyle: designStyleOverride as any,
      starsDecoration: starsOverride,
      fontPairing: fontPairingOverride as any,
      textureStyle: textureStyleOverride as any
    };
  };

  const compiledDataForCanvas = getCompiledData();
  const flyerTypeDetermined: FlyerType = selectedTemplate.category === 'special' ? 'sunday' : selectedTemplate.category;

  // Repaint all templates to matching colors simultaneously
  const handleSwapPalette = (palId: string) => {
    setActivePalette(palId);
  };

  // Download high-resolution canvas artifact
  const handleInstantDownload = () => {
    // Look for canvas element inside DOM and trigger download
    const overlayCanvas = document.querySelector('canvas');
    if (overlayCanvas) {
      const imgUrl = overlayCanvas.toDataURL('image/png', 1.0);
      const downloadLink = document.createElement('a');
      downloadLink.href = imgUrl;
      const cleanTheme = themeCopy.replace(/[^a-zA-Z0-9]/g, "_");
      downloadLink.download = `Chapel_Holy_Spirit_${cleanTheme}_Flyer.png`;
      document.body.appendChild(downloadLink);
      downloadLink.click();
      document.body.removeChild(downloadLink);
    } else {
      alert("Please wait for canvas to complete architectural parsing before downloading.");
    }
  };

  return (
    <div className="space-y-8 animate-fade-in text-white">
      
      {/* Dynamic Header */}
      <div className="relative bg-white/5 border border-white/10 p-6 md:p-8 overflow-hidden rounded-none">
        <div className="absolute top-2 right-4 font-mono text-[9px] tracking-widest text-[#00FF41]">PRO_TEMPLATING_ENGINE</div>
        
        <div className="max-w-3xl">
          <span className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-none bg-[#00FF41]/10 text-[#00FF41] border border-[#00FF41]/30 font-mono text-[10px] uppercase mb-3">
            <Sparkles className="w-3.5 h-3.5 animate-pulse" /> 10+ Multi-Gradient Frameworks
          </span>
          <h1 className="text-3xl md:text-4xl font-extrabold tracking-tighter text-white uppercase italic">
            Covenant Template Altar
          </h1>
          <p className="text-white/70 text-sm mt-2 leading-relaxed">
            Welcome to the specialized flyer compilation zone. Choose from professional, church-approved multi-color configurations tailored for COOU Uli campus streams. Repaint any template instantly with premium palette matrices, tweak words on the fly, or load them directly into the full Studio.
          </p>
        </div>
      </div>

      {/* Main Two-Column Builder Grid */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
        
        {/* LEFT COLUMN: Presets Library Grid & Palette Picker (Cols 7) */}
        <div className="xl:col-span-7 space-y-6">
          
          {/* CATEGORY & CONTROLS RAIL */}
          <div className="bg-white/5 border border-white/10 p-4 flex flex-col md:flex-row gap-4 items-center justify-between">
            {/* Filter Buttons */}
            <div className="flex flex-wrap gap-2 w-full md:w-auto">
              <button
                onClick={() => setFilterCategory('all')}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase transition-all tracking-wider ${
                  filterCategory === 'all' 
                    ? 'bg-white text-black font-extrabold' 
                    : 'bg-[#121620] hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                All Themes ({FLYER_TEMPLATES.length})
              </button>
              <button
                onClick={() => setFilterCategory('sunday')}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase transition-all tracking-wider flex items-center gap-1.5 ${
                  filterCategory === 'sunday' 
                    ? 'bg-white text-black font-extrabold' 
                    : 'bg-[#121620] hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                <Bookmark className="w-3 h-3 text-[#FFD700]" /> Sunday Divine
              </button>
              <button
                onClick={() => setFilterCategory('revival')}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase transition-all tracking-wider flex items-center gap-1.5 ${
                  filterCategory === 'revival' 
                    ? 'bg-white text-black font-extrabold' 
                    : 'bg-[#121620] hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                <Flame className="w-3 h-3 text-red-500" /> Fires & Revivals
              </button>
              <button
                onClick={() => setFilterCategory('bible_study')}
                className={`px-3 py-1.5 font-mono text-[11px] uppercase transition-all tracking-wider flex items-center gap-1.5 ${
                  filterCategory === 'bible_study' 
                    ? 'bg-white text-black font-extrabold' 
                    : 'bg-[#121620] hover:bg-white/10 text-white border border-white/10'
                }`}
              >
                <BookOpen className="w-3 h-3 text-blue-400" /> Bible Exposition
              </button>
            </div>

            {/* Template Status Counter */}
            <span className="text-[10px] font-mono text-white/50 tracking-widest uppercase">
              GRID SELECT: MODEL [{filterCategory.toUpperCase()}]
            </span>
          </div>

          {/* PALETTE MATRIX COLOR MULTIPLY BOARD */}
          <div className="bg-white/5 border border-[#FFD700]/30 p-5 rounded-none relative">
            <div className="absolute top-2 right-3 font-mono text-[8px] text-[#FFD700]">PALETTE_MULTIPLIER_MATRIX</div>
            <h3 className="font-mono text-xs uppercase tracking-[0.15em] text-[#FFD700] mb-3 flex items-center gap-2">
              <Palette className="w-4 h-4" /> Global Color Repaint Matrix
            </h3>
            <p className="text-white/60 text-[11px] mb-4">
              Tap any of these curated Christian-liturgical and modern neon palettes. The selected template color hues will dynamically repaint to match this coordinate immediately.
            </p>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
              {COLOR_PALETTES.map((palette) => {
                const isActive = activePalette === palette.id;
                return (
                  <button
                    key={palette.id}
                    onClick={() => handleSwapPalette(palette.id)}
                    className={`p-2.5 rounded-none border text-left transition-all ${
                      isActive 
                        ? 'bg-white/10 border-[#00FF41] ring-1 ring-[#00FF41]'
                        : 'bg-[#080c14] border-white/10 hover:border-white/20'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="font-mono text-[10px] font-bold text-white tracking-tight leading-none">
                        {palette.name}
                      </span>
                      {isActive && <Check className="w-3 h-3 text-[#00FF41]" />}
                    </div>
                    {/* Visual Color Swatch Swell */}
                    <div className="h-4 flex rounded-none overflow-hidden border border-white/10">
                      <div className="flex-1" style={{ backgroundColor: palette.bg1 }} />
                      <div className="flex-1" style={{ backgroundColor: palette.bg2 }} />
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* TEMPLATES GRID */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {filteredTemplates.map((template) => {
              const itemPalette = COLOR_PALETTES.find(p => p.id === template.recommendPalette) || COLOR_PALETTES[0];
              const isSelected = selectedTemplate.id === template.id;
              
              return (
                <div
                  key={template.id}
                  onClick={() => handleSelectBaseTemplate(template)}
                  className={`group relative p-4 flex flex-col justify-between transition-all cursor-pointer border ${
                    isSelected 
                      ? 'bg-white/10 border-white/90 ring-1 ring-white/20 shadow-xl' 
                      : 'bg-[#121620]/80 border-white/10 hover:border-white/30 hover:bg-[#121620]'
                  }`}
                >
                  {/* Category Pill Tag */}
                  <div className="flex items-center justify-between mb-2">
                    <span className={`text-[8px] font-mono uppercase tracking-widest px-1.5 py-0.5 font-bold ${
                      template.category === 'sunday' ? 'bg-amber-400/20 text-amber-300 border border-amber-400/30' :
                      template.category === 'revival' ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30' :
                      'bg-blue-400/20 text-blue-300 border border-blue-400/30'
                    }`}>
                      {template.category.toUpperCase()}
                    </span>

                    {/* Badge Indicator for current selection */}
                    {isSelected ? (
                      <span className="flex items-center gap-1 text-[9px] font-mono text-[#00FF41]">
                        <span className="h-1.5 w-1.5 rounded-full bg-[#00FF41] animate-ping" /> SELECTED
                      </span>
                    ) : (
                      <span className="text-[9px] font-mono text-white/30">TAP TO CONFIGURE</span>
                    )}
                  </div>

                  {/* Template Meta */}
                  <div className="space-y-1 my-2">
                    <h4 className="font-extrabold text-[#f1f5f9] group-hover:text-white uppercase italic text-sm tracking-tight transition-colors">
                      {template.name}
                    </h4>
                    <p className="text-white/60 text-[11px] leading-snug line-clamp-2">
                      {template.desc}
                    </p>
                  </div>

                  {/* Footing showing Recommended / Current Colors */}
                  <div className="pt-2 border-t border-white/5 flex items-center justify-between mt-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="text-[9px] font-mono text-white/40">PALETTE PRESET:</span>
                      <div className="flex h-3 w-8 rounded-none border border-white/20">
                        <div className="w-1/2" style={{ backgroundColor: itemPalette.bg1 }} />
                        <div className="w-1/2" style={{ backgroundColor: itemPalette.bg2 }} />
                      </div>
                      <span className="text-[8px] font-mono text-white/50">{itemPalette.name}</span>
                    </div>
                    
                    <span className="text-[10px] font-mono text-white/40 group-hover:text-white/80 transition-colors uppercase">
                      BUILD &rarr;
                    </span>
                  </div>
                </div>
              );
            })}
          </div>

        </div>

        {/* RIGHT COLUMN: Interactive Sandbox Builder Altar (Cols 5) */}
        <div className="xl:col-span-5 space-y-6">
          
          {/* SANDBOX WORKSPACE CABINET */}
          <div className="bg-[#0b0f17] border border-white/15 p-5 md:p-6 rounded-none relative space-y-5">
            <div className="absolute top-2 right-3 font-mono text-[8px] text-[#00FF41]">SANDBOX_BUILDER_ALTAR_</div>
            
            <h3 className="font-mono text-xs uppercase tracking-[0.2em] text-white/60 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-[#00FF41]" /> Rapid Sandbox Config
            </h3>

            {/* CANVAS EMBED CONTAINER */}
            <div className="p-3 bg-black flex justify-center border border-white/10 relative overflow-hidden">
              <div className="absolute top-1 left-2 font-mono text-[7px] text-white/40 tracking-widest uppercase">DYNAMIC LIVE CANVAS PREVIEW</div>
              
              <div className="relative transform scale-[0.43] md:scale-[0.45] origin-top my-1 overflow-hidden" style={{ width: '1080px', height: '1350px', marginBottom: '-700px' }}>
                <FlyerCanvas 
                  type={flyerTypeDetermined} 
                  data={compiledDataForCanvas} 
                  scale={1}
                />
              </div>
            </div>

            {/* VISUAL QUICK CONTROLS FORM */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                
                {/* Theme Box */}
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                    Theme / Main Header Text
                  </label>
                  <input
                    type="text"
                    value={themeCopy}
                    onChange={(e) => setThemeCopy(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#05070a] border border-white/20 text-white text-xs font-sans focus:outline-none focus:border-[#00FF41]"
                  />
                </div>

                {/* Scripture Citation */}
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                    Scripture Anchor Citation
                  </label>
                  <input
                    type="text"
                    value={scriptureCopy}
                    onChange={(e) => setScriptureCopy(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#05070a] border border-white/20 text-white text-xs font-sans focus:outline-none focus:border-[#00FF41]"
                  />
                </div>

              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
                
                {/* Preacher / Leader Text */}
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                    Preacher / Study Led By
                  </label>
                  <input
                    type="text"
                    value={ministerCopy}
                    onChange={(e) => setMinisterCopy(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#05070a] border border-white/20 text-white text-xs font-sans focus:outline-none focus:border-[#00FF41]"
                  />
                </div>

                {/* Subtitle / Tagline Copy */}
                <div>
                  <label className="block text-[9px] font-mono uppercase tracking-widest text-white/50 mb-1">
                    Inspirational Tagline Text
                  </label>
                  <input
                    type="text"
                    value={taglineCopy}
                    onChange={(e) => setTaglineCopy(e.target.value)}
                    className="w-full px-2.5 py-1.5 bg-[#05070a] border border-white/20 text-white text-xs font-sans focus:outline-none focus:border-[#00FF41]"
                  />
                </div>

              </div>

              {/* DYNAMIC DESIGN ALIGNMENTS FAST ADJUSTMENTS */}
              <div className="pt-3 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 gap-3">
                
                {/* Procedural Backdrop fast trigger */}
                <div>
                  <label className="block text-[8px] font-mono uppercase tracking-widest text-white/40 mb-1">
                    Procedural Backdrop
                  </label>
                  <select
                    value={bgPresetOverride}
                    onChange={(e) => setBgPresetOverride(e.target.value)}
                    className="w-full px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                  >
                    <option value="custom">Standard Radiant Glow</option>
                    <option value="cathedral_glass">Cathedral Stained Glass</option>
                    <option value="cyberpunk_neon">Synthwave Cyber Grid</option>
                    <option value="vintage_parchment">Antique Paper Scroll</option>
                    <option value="heavenly_clouds">Ethereal Clouds</option>
                    <option value="crimson_surge">Crimson Holy Fire</option>
                    <option value="sacred_geometry">Golden Orbits</option>
                    <option value="royal_gilt_sunrise">Royal Blue Sunrise</option>
                    <option value="midnight_stardust">Cosmic Midnight Stardust</option>
                    <option value="fluid_aurora_mist">Fluid Velvet Aurora</option>
                    <option value="ancient_scroll_burn">Burnt Solomonic Scroll</option>
                    <option value="brutalist_half_tone">Brutalist Halftone Bands</option>
                  </select>
                </div>

                {/* Design Layout structure */}
                <div>
                  <label className="block text-[8px] font-mono uppercase tracking-widest text-white/40 mb-1">
                    Design Layout
                  </label>
                  <select
                    value={designStyleOverride}
                    onChange={(e) => setDesignStyleOverride(e.target.value)}
                    className="w-full px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                  >
                    <option value="centered">Centered Portrait</option>
                    <option value="editorial">Editorial Majestic</option>
                    <option value="gothic_cathedral">Liturgical Cathedral</option>
                    <option value="vintage_column">Old News Bulletin</option>
                    <option value="cyber_neon">Cyberpunk Console</option>
                    <option value="asymmetric_split">Split Magazine Style</option>
                    <option value="brutalist">Solid Brutalist</option>
                    <option value="minimalist">Deep Minimalist</option>
                  </select>
                </div>

              </div>

              {/* SECOND ROW OF DESIGN SANBOX CONTROLS */}
              <div className="mt-3 grid grid-cols-1 md:grid-cols-2 gap-3">

                {/* Font pairing choice */}
                <div>
                  <label className="block text-[8px] font-mono uppercase tracking-widest text-white/40 mb-1">
                    Typography Font Pair
                  </label>
                  <select
                    value={fontPairingOverride}
                    onChange={(e) => setFontPairingOverride(e.target.value)}
                    className="w-full px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                  >
                    <option value="geometric">Montserrat & Inter (Modern Geometric)</option>
                    <option value="majestic">Cinzel & Inter (Sacred Liturgical)</option>
                    <option value="gothic_royal">Cinzel Dec & Cinzel (Royal Gothic)</option>
                    <option value="editorial">Playfair Display & Inter (Elegant Editorial)</option>
                    <option value="futuristic">Space Grotesk & JBMono (Digital Cyber)</option>
                    <option value="retro_vintage">Special Elite & SpecElite (Retro Typewriter)</option>
                    <option value="ultra_bold_black">Archivo Black & Inter (Heavy Display)</option>
                    <option value="ancient_serif">Lora & Lora (Ancient Septuagint Scroll)</option>
                  </select>
                </div>

                {/* Texture styling overlay */}
                <div>
                  <label className="block text-[8px] font-mono uppercase tracking-widest text-white/40 mb-1">
                    Textured Surface Design
                  </label>
                  <select
                    value={textureStyleOverride}
                    onChange={(e) => setTextureStyleOverride(e.target.value)}
                    className="w-full px-2 py-1 bg-[#05070a] border border-white/20 text-white text-[11px] font-mono focus:outline-none focus:border-[#00FF41]"
                  >
                    <option value="none">No Texture (Deep Clean Glass)</option>
                    <option value="dust_scratches">Retro Dust & Film Marks</option>
                    <option value="cyber_lines">Cyber Scanlines Grid</option>
                    <option value="matrix_dots">Digital Dot Matrix Grid</option>
                    <option value="sacred_grids">Apostolic Isometric Grids</option>
                    <option value="diagonal_retro_stripes">Fine Diagonal Retrostripes</option>
                    <option value="gothic_quad_foils">Liturgical Gothic Quadfoils</option>
                    <option value="cosmic_smoke_haze">Swirling Cosmic Nebula Haze</option>
                    <option value="halftone_newsprint">Vintage Halftone Newspaper</option>
                  </select>
                </div>

              </div>

              {/* Fast decorations checkboxes row */}
              <div className="pt-2 flex items-center justify-between">
                <label className="flex items-center gap-2 cursor-pointer text-white/80">
                  <input
                    type="checkbox"
                    checked={starsOverride}
                    onChange={(e) => setStarsOverride(e.target.checked)}
                    className="w-3.5 h-3.5 text-[#00FF41] bg-[#05070a] border-white/20 focus:ring-0 cursor-pointer"
                  />
                  <span className="font-mono text-[9px] uppercase tracking-wider">
                    Anointed Gold Stars Decoration
                  </span>
                </label>
                
                <span className="text-[9px] font-mono text-white/40">PREPARATION STATUS: READY</span>
              </div>
            </div>

            {/* ACTION TRIGGERS BUTTON GROUP */}
            <div className="pt-4 border-t border-white/10 flex flex-col sm:flex-row gap-3">
              
              {/* Main Instantly Download */}
              <button
                onClick={handleInstantDownload}
                className="flex-1 py-3 px-4 bg-white text-black font-extrabold uppercase tracking-widest text-xs flex items-center justify-center gap-2 hover:bg-white/90 transition-all shadow-md group border border-white"
              >
                <Download className="w-4 h-4 group-hover:-translate-y-0.5 transition-transform" /> 
                Instant High-Res Export
              </button>

              {/* Load into Studio for detailed adjustments */}
              <button
                onClick={() => onSelectTemplate(compiledDataForCanvas, flyerTypeDetermined)}
                className="flex-1 py-3 px-4 bg-[#0a0f1d] hover:bg-white/10 text-[#00FF41] border border-[#00FF41]/40 font-mono uppercase tracking-widest text-[11px] flex items-center justify-center gap-2 transition-all"
              >
                <Sliders className="w-3.5 h-3.5 text-[#00FF41]" />
                Advanced Studio Edit &rarr;
              </button>

            </div>

          </div>

          {/* HACKATHON BONUS ADVICE CHIP */}
          <div className="bg-white/5 border border-white/10 p-4 font-normal text-xs text-white/70 space-y-1">
            <span className="font-bold text-white uppercase text-[10px] tracking-wider block text-amber-400">💡 Design Pro Tip:</span>
            <p className="leading-relaxed">
              If your export includes the embedded <strong>scanning QR Code</strong>, we recommend placing it on the <em>Bottom Right Corner</em>. It integrates with church standard print margins, meaning student intercessors can scan instantly off the printed A4 flyers on campus bulletin boards!
            </p>
          </div>

        </div>

      </div>

    </div>
  );
};
