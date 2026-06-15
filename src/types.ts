export type FlyerType = 'sunday' | 'revival' | 'bible_study';

export interface FlyerData {
  theme: string;
  scripture: string;
  minister: string;
  tagline: string;
  dateText: string;
  timeText: string;
  venueCode: string; // e.g. "Campus Amphitheatre, COOU Uli"
  ctaPrimary: string;
  ctaSecondary: string;
  bgColor1: string; // Background primary e.g. #0a0f1d
  bgColor2: string; // Glow secondary e.g. #f59e0b
  raysCount: number;
  bokehDensity: number;
  spotlightIntensity: number;
  raysWeight: number; // Stability Prompt parameter weight
  noTextWeight: number; // Stability Prompt parameter weight
  includeLogo: boolean;
  showCutout: boolean;
  cutoutScale: number;
  cutoutPositionX: number; // offset X
  cutoutPositionY: number; // offset Y
  // Customizable design styles
  designStyle?: 'centered' | 'editorial' | 'brutalist' | 'minimalist' | 'gothic_cathedral' | 'vintage_column' | 'cyber_neon' | 'asymmetric_split' | 'magazine_spread' | 'sacred_bento' | 'triptych_three';
  fontPairing?: 'geometric' | 'majestic' | 'futuristic' | 'editorial' | 'gothic_royal' | 'retro_vintage' | 'ultra_bold_black' | 'ancient_serif';
  borderStyle?: 'none' | 'regal' | 'royal_double' | 'brutalist';
  glowStyle?: 'sunburst' | 'borealis' | 'asymmetric' | 'subtle';
  badgeStyle?: 'none' | 'classic' | 'shield' | 'dotted';
  subBrand?: 'primary' | 'uli' | 'agulu' | 'igbariam' | 'youth' | 'choir' | 'ecumenical';
  aspectRatio?: 'portrait' | 'square' | 'stories';
  customSignature?: string;
  // Advanced design tools properties added for full customization
  titleSize?: number; // Title font size
  titleYOffset?: number; // Title vertical position offset
  taglineYOffset?: number; // Tagline vertical position offset
  backgroundPreset?: 'custom' | 'cathedral_glass' | 'cyberpunk_neon' | 'vintage_parchment' | 'heavenly_clouds' | 'crimson_surge' | 'sacred_geometry' | 'royal_gilt_sunrise' | 'midnight_stardust' | 'fluid_aurora_mist' | 'ancient_scroll_burn' | 'brutalist_half_tone';
  textureStyle?: 'none' | 'dust_scratches' | 'cyber_lines' | 'matrix_dots' | 'sacred_grids' | 'diagonal_retro_stripes' | 'gothic_quad_foils' | 'cosmic_smoke_haze' | 'halftone_newsprint';
  starsDecoration?: boolean; // toggle gold stars decoration
  showScriptureBlock?: boolean; // toggle rendering scripture element
  showMinisterSection?: boolean; // toggle preacher section
  showScheduleBox?: boolean; // toggle schedule background panel representation
  showCTABtnGroup?: boolean; // toggle action buttons
  // QR Code configuration
  showQrCode?: boolean;
  qrCodeUrl?: string;
  qrCodeSize?: number;
  qrCodeXOffset?: number;
  qrCodeYOffset?: number;
  qrCodePosition?: 'bottom_right' | 'bottom_left' | 'center_bottom' | 'top_right';
  // Minister Picture Customizer
  ministerPhotoUrl?: string;
  ministerPhotoPreset?: 'vector_classic' | 'vector_bishop' | 'vector_youth' | 'vector_female' | 'custom_upload';
  smartPhotoPredicted?: boolean;
  ministerSubtitle?: string;
  ministerSubtitle2?: string;
  qrCodeColor?: string;
}

export interface PitchSlide {
  id: string;
  title: string;
  subtitle: string;
  bullets: string[];
  graphicType: 'moat_venn' | 'impact_bar' | 'comparison' | 'process';
  cyberAccent: boolean;
}

export interface GenerationResponse {
  success: boolean;
  isSimulated: boolean;
  error?: string;
  data: {
    theme: string;
    scripture: string;
    minister: string;
    tagline: string;
    cta_primary: string;
    cta_secondary: string;
    bgColor1: string;
    bgColor2: string;
    raysCount: number;
    bokehDensity: number;
    spotlightIntensity: number;
  };
}
