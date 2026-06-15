import React, { useRef, useEffect, useState } from 'react';
import QRCode from 'qrcode';
import { FlyerData, FlyerType } from '../types';

interface FlyerCanvasProps {
  type: FlyerType;
  data: FlyerData;
  scale?: number;
}

export const FlyerCanvas: React.FC<FlyerCanvasProps> = ({ type, data, scale = 1 }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [qrImage, setQrImage] = useState<HTMLImageElement | null>(null);
  const [ministerImage, setMinisterImage] = useState<HTMLImageElement | null>(null);

  // Dynamic canvas size to match professional formats: 4:5 vertical, 1:1 square, or 9:16 story variation layouts
  const CANVAS_WIDTH = 1080;
  const CANVAS_HEIGHT = data.aspectRatio === 'square' ? 1080 : data.aspectRatio === 'stories' ? 1920 : 1350;

  // Render minister photo cutouts asynchronously
  useEffect(() => {
    if (!data.showCutout || !data.ministerPhotoUrl) {
      setMinisterImage(null);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'anonymous'; // resolve potential canvas taint
    img.src = data.ministerPhotoUrl;
    img.onload = () => {
      setMinisterImage(img);
    };
    img.onerror = () => {
      console.warn("Could not load minister photo url:", data.ministerPhotoUrl);
      setMinisterImage(null);
    };
  }, [data.showCutout, data.ministerPhotoUrl]);

  // Render QR code into an image element for flawless synchronous canvas rendering
  useEffect(() => {
    if (!data.showQrCode || !data.qrCodeUrl) {
      setQrImage(null);
      return;
    }

    QRCode.toDataURL(data.qrCodeUrl, {
      margin: 2,
      width: 256,
      errorCorrectionLevel: 'H',
      color: {
        dark: data.qrCodeColor || '#0a0f1d', // customizable QR color modules
        light: '#ffffff' // clean white background
      }
    }).then(url => {
      const img = new Image();
      img.crossOrigin = 'anonymous'; // prevent staining the canvas
      img.src = url;
      img.onload = () => {
        setQrImage(img);
      };
    }).catch(err => {
      console.error("QR Code rendering error:", err);
    });
  }, [data.showQrCode, data.qrCodeUrl, data.qrCodeColor]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas
    ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

    // Enable high quality rendering parameters
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = 'high';

    // 1. CHOOSE DESIGN SYSTEM CONFIGURATIONS (WITH BACKWARD COMPATIBLE FALLBACKS)
    const dStyle = data.designStyle || 'centered';
    const fPair = data.fontPairing || 'geometric';
    const bStyle = data.borderStyle || 'regal';
    const gStyle = data.glowStyle || (type === 'revival' ? 'borealis' : type === 'bible_study' ? 'asymmetric' : 'sunburst');
    const badgeS = data.badgeStyle || (type === 'bible_study' ? 'shield' : 'classic');

    const primaryBg = data.bgColor1 || (type === 'bible_study' ? '#4c0519' : type === 'revival' ? '#111827' : '#0f172a');
    const secondaryBg = data.bgColor2 || '#ebd471';

    // Helper functions for dynamic high-quality typography combinations
    const getHeadingFont = (size: number, weight: string = '900') => {
      let fontName = '"Montserrat"';
      let isItalic = false;
      if (fPair === 'majestic') {
        fontName = '"Cinzel"';
      } else if (fPair === 'gothic_royal') {
        fontName = '"Cinzel Decorative"';
      } else if (fPair === 'editorial') {
        fontName = '"Playfair Display"';
        isItalic = true;
      } else if (fPair === 'futuristic') {
        fontName = '"Space Grotesk"';
      } else if (fPair === 'retro_vintage') {
        fontName = '"Special Elite"';
      } else if (fPair === 'ultra_bold_black') {
        fontName = '"Archivo Black"';
      } else if (fPair === 'ancient_serif') {
        fontName = '"Lora"';
        isItalic = true;
      }
      const italicPrefix = isItalic ? 'italic ' : '';
      return `${italicPrefix}${weight} ${size}px ${fontName}, sans-serif`;
    };

    const getBodyFont = (size: number, weight: string = '500') => {
      let fontName = '"Inter"';
      if (fPair === 'futuristic') {
        fontName = '"JetBrains Mono"';
      } else if (fPair === 'gothic_royal') {
        fontName = '"Cinzel"';
      } else if (fPair === 'retro_vintage') {
        fontName = '"Special Elite"';
      } else if (fPair === 'ancient_serif') {
        fontName = '"Lora"';
      } else if (fPair === 'ultra_bold_black') {
        fontName = '"Inter"';
      }
      return `${weight} ${size}px ${fontName}, monospace`;
    };

    // 1. DRAW BACKGROUNDS based on type, preset, and overrides
    {
      const bgPr = data.backgroundPreset || 'custom';
      const textur = data.textureStyle || 'none';

      if (bgPr === 'cathedral_glass') {
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, primaryBg);
        grad.addColorStop(0.5, '#1e1b4b');
        grad.addColorStop(1, '#020617');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.globalAlpha = 0.22;
        const glassColors = [secondaryBg, '#22c55e', '#3b82f6', '#ec4899', '#f43f5e', '#8b5cf6'];
        for (let i = 0; i < 15; i++) {
          ctx.fillStyle = glassColors[i % glassColors.length];
          ctx.beginPath();
          ctx.moveTo(((i * 73) % 400) + 340, ((i * 97) % 400) + 200);
          ctx.lineTo(((i * 123) + 150) % 1080, ((i * 157) + 200) % 1350);
          ctx.lineTo(((i + 2) * 193) % 1080, ((i * 109) + 400) % 1350);
          ctx.closePath();
          ctx.fill();
          
          ctx.strokeStyle = 'rgba(251, 191, 36, 0.45)';
          ctx.lineWidth = 3;
          ctx.stroke();
        }
        ctx.restore();
      } else if (bgPr === 'cyberpunk_neon') {
        ctx.fillStyle = '#05020c';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.strokeStyle = '#c084fc';
        ctx.lineWidth = 1.5;
        const vanishingX = CANVAS_WIDTH / 2;
        const vanishingY = CANVAS_HEIGHT * 0.45;
        for (let x = -200; x <= CANVAS_WIDTH + 200; x += 100) {
          ctx.beginPath();
          ctx.moveTo(vanishingX, vanishingY);
          ctx.lineTo(x, CANVAS_HEIGHT);
          ctx.stroke();
        }
        for (let y = vanishingY; y < CANVAS_HEIGHT; y += (y - vanishingY) * 0.25 + 10) {
          ctx.beginPath();
          ctx.moveTo(0, y);
          ctx.lineTo(CANVAS_WIDTH, y);
          ctx.stroke();
        }
        const neonGlow = ctx.createRadialGradient(vanishingX, vanishingY, 5, vanishingX, vanishingY, 500);
        neonGlow.addColorStop(0, 'rgba(ec4899, 0.35)');
        neonGlow.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = neonGlow;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();
      } else if (bgPr === 'vintage_parchment') {
        const grad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        grad.addColorStop(0, '#fefbf3');
        grad.addColorStop(0.5, '#f7f0da');
        grad.addColorStop(1, '#eadeb8');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        const veg = ctx.createRadialGradient(CANVAS_WIDTH/2, CANVAS_HEIGHT/2, 100, CANVAS_WIDTH/2, CANVAS_HEIGHT/2, 900);
        veg.addColorStop(0, 'rgba(100,60,20,0)');
        veg.addColorStop(1, 'rgba(50,30,10,0.4)');
        ctx.fillStyle = veg;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      } else if (bgPr === 'heavenly_clouds') {
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, '#0284c7');
        grad.addColorStop(0.4, '#38bdf8');
        grad.addColorStop(1, '#e0f2fe');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
        ctx.shadowBlur = 35;
        ctx.shadowColor = '#ffffff';
        const clouds = [
          { x: 180, y: 250, r: 80 }, { x: 260, y: 220, r: 100 }, { x: 340, y: 260, r: 75 },
          { x: 850, y: 500, r: 110 }, { x: 910, y: 530, r: 80 },
          { x: 200, y: 850, r: 120 }, { x: 300, y: 810, r: 140 }, { x: 400, y: 860, r: 100 }
        ];
        clouds.forEach(c => {
          ctx.beginPath();
          ctx.arc(c.x, c.y, c.r, 0, Math.PI * 2);
          ctx.fill();
        });
        ctx.restore();
      } else if (bgPr === 'crimson_surge') {
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, '#580505');
        grad.addColorStop(0.5, '#881337');
        grad.addColorStop(1, '#0c0202');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        const fireGrad = ctx.createRadialGradient(CANVAS_WIDTH/2, CANVAS_HEIGHT, 5, CANVAS_WIDTH/2, CANVAS_HEIGHT, 700);
        fireGrad.addColorStop(0, '#f97316');
        fireGrad.addColorStop(0.4, '#dc2626');
        fireGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = fireGrad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();
      } else if (bgPr === 'sacred_geometry') {
        const grad = ctx.createRadialGradient(CANVAS_WIDTH/2, CANVAS_HEIGHT*0.4, 80, CANVAS_WIDTH/2, CANVAS_HEIGHT*0.4, 800);
        grad.addColorStop(0, '#090d16');
        grad.addColorStop(1, '#020306');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.2)';
        ctx.lineWidth = 1.25;
        const centerX = CANVAS_WIDTH / 2;
        const centerY = CANVAS_HEIGHT * 0.4;
        for (let r = 100; r <= 450; r += 75) {
          ctx.beginPath();
          ctx.arc(centerX, centerY, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        for (let j = 0; j < 3; j++) {
          const rotation = (Math.PI * 2 * j) / 3;
          ctx.beginPath();
          for (let k = 0; k < 4; k++) {
            const angle = rotation + (Math.PI * 2 * k) / 3;
            const x = centerX + Math.sin(angle) * 300;
            const y = centerY + Math.cos(angle) * 300;
            if (k === 0) ctx.moveTo(x, y);
            else ctx.lineTo(x, y);
          }
          ctx.stroke();
        }
        ctx.restore();
      } else if (bgPr === 'royal_gilt_sunrise') {
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, '#020617');
        grad.addColorStop(0.3, '#1d4ed8');
        grad.addColorStop(0.65, '#3b82f6');
        grad.addColorStop(1, '#0c1d5a');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        const sunX = CANVAS_WIDTH / 2;
        const sunY = CANVAS_HEIGHT * 0.85;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 10, sunX, sunY, 600);
        sunGrad.addColorStop(0, '#fef08a');
        sunGrad.addColorStop(0.2, '#fbbf24');
        sunGrad.addColorStop(0.5, 'rgba(217, 119, 6, 0.25)');
        sunGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = sunGrad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();
      } else if (bgPr === 'midnight_stardust') {
        const grad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        grad.addColorStop(0, '#020204');
        grad.addColorStop(0.5, '#050409');
        grad.addColorStop(1, '#0e0b16');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.strokeStyle = 'rgba(139, 92, 246, 0.15)';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.arc(CANVAS_WIDTH * 0.3, CANVAS_HEIGHT * 0.35, 180, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(CANVAS_WIDTH * 0.3, CANVAS_HEIGHT * 0.35, 340, 0, Math.PI * 2);
        ctx.stroke();

        const stardust = ctx.createRadialGradient(CANVAS_WIDTH*0.7, CANVAS_HEIGHT*0.2, 5, CANVAS_WIDTH*0.7, CANVAS_HEIGHT*0.2, 400);
        stardust.addColorStop(0, 'rgba(236, 72, 153, 0.25)');
        stardust.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = stardust;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();
      } else if (bgPr === 'fluid_aurora_mist') {
        ctx.fillStyle = '#0a0515';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        const aur1 = ctx.createRadialGradient(200, 300, 50, 300, 450, 550);
        aur1.addColorStop(0, 'rgba(16, 185, 129, 0.28)');
        aur1.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aur1;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        const aur2 = ctx.createRadialGradient(850, 400, 100, 750, 500, 600);
        aur2.addColorStop(0, 'rgba(99, 102, 241, 0.35)');
        aur2.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aur2;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        const aur3 = ctx.createRadialGradient(540, 800, 10, 540, 800, 450);
        aur3.addColorStop(0, 'rgba(219, 39, 119, 0.22)');
        aur3.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = aur3;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.restore();
      } else if (bgPr === 'ancient_scroll_burn') {
        const grad = ctx.createLinearGradient(0, 0, CANVAS_WIDTH, 0);
        grad.addColorStop(0, '#bf8040');
        grad.addColorStop(0.12, '#fad5a5');
        grad.addColorStop(0.5, '#fdf5e6');
        grad.addColorStop(0.88, '#fad5a5');
        grad.addColorStop(1, '#bf8040');
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        const vertGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        vertGrad.addColorStop(0, 'rgba(43, 22, 6, 0.7)');
        vertGrad.addColorStop(0.15, 'rgba(101, 67, 33, 0.2)');
        vertGrad.addColorStop(0.5, 'rgba(0, 0, 0, 0)');
        vertGrad.addColorStop(0.85, 'rgba(101, 67, 33, 0.2)');
        vertGrad.addColorStop(1, 'rgba(43, 22, 6, 0.7)');
        ctx.fillStyle = vertGrad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.strokeStyle = 'rgba(78, 46, 20, 0.15)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(120, 0);
        ctx.quadraticCurveTo(140, 150, 100, 240);
        ctx.lineTo(130, 400);
        ctx.stroke();

        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH - 120, CANVAS_HEIGHT);
        ctx.quadraticCurveTo(CANVAS_WIDTH - 160, CANVAS_HEIGHT - 200, CANVAS_WIDTH - 100, CANVAS_HEIGHT - 350);
        ctx.stroke();
        ctx.restore();
      } else if (bgPr === 'brutalist_half_tone') {
        ctx.fillStyle = '#000000';
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        ctx.fillStyle = 'rgba(245, 158, 11, 0.15)';
        const stripeWidth = 50;
        for (let j = 0; j < CANVAS_WIDTH + CANVAS_HEIGHT; j += stripeWidth * 2) {
          ctx.beginPath();
          ctx.moveTo(j, 0);
          ctx.lineTo(j + stripeWidth, 0);
          ctx.lineTo(j + stripeWidth - CANVAS_HEIGHT, CANVAS_HEIGHT);
          ctx.lineTo(j - CANVAS_HEIGHT, CANVAS_HEIGHT);
          ctx.closePath();
          ctx.fill();
        }
        ctx.restore();
      } else if (bgPr === 'anambra_sunset') {
        // Glorious warm sunset + artistic palm fronds silhouette representing Anambra state
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, '#1a0c2e'); // Deep violet dusk
        grad.addColorStop(0.4, '#4c0519'); // Rich crimson maroon
        grad.addColorStop(0.75, '#f97316'); // Fiery orange
        grad.addColorStop(1, '#fef08a'); // Warm yellow light at horizon
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        // Central Golden Sun
        const sunX = CANVAS_WIDTH / 2;
        const sunY = CANVAS_HEIGHT * 0.65;
        const sunGrad = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, 350);
        sunGrad.addColorStop(0, '#ffffff');
        sunGrad.addColorStop(0.2, '#fef08a');
        sunGrad.addColorStop(0.6, 'rgba(239, 68, 68, 0.35)');
        sunGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = sunGrad;
        ctx.beginPath();
        ctx.arc(sunX, sunY, 350, 0, Math.PI * 2);
        ctx.fill();

        // Rays or Rings of Glory
        ctx.strokeStyle = 'rgba(254, 240, 138, 0.25)';
        ctx.lineWidth = 1.5;
        for (let r = 80; r <= 320; r += 80) {
          ctx.beginPath();
          ctx.arc(sunX, sunY, r, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Anambra style palm trees / fronds silhouette
        ctx.fillStyle = 'rgba(12, 10, 20, 0.88)'; // dark silhouette
        // Left frond cluster
        ctx.beginPath();
        ctx.moveTo(0, CANVAS_HEIGHT);
        ctx.quadraticCurveTo(250, CANVAS_HEIGHT - 120, 420, CANVAS_HEIGHT - 380);
        ctx.quadraticCurveTo(280, CANVAS_HEIGHT - 200, 0, CANVAS_HEIGHT - 100);
        ctx.fill();
        // Individual palm leaves details
        for (let idx = 0; idx < 12; idx++) {
          const t = idx / 11;
          const px = 0 * (1 - t) * (1 - t) + 2 * 250 * t * (1 - t) + 420 * t * t;
          const py = CANVAS_HEIGHT * (1 - t) * (1 - t) + 2 * (CANVAS_HEIGHT - 120) * t * (1 - t) + (CANVAS_HEIGHT - 380) * t * t;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px + 45 - idx * 2, py + 80 - idx * 4, px - 30, py + 120);
          ctx.quadraticCurveTo(px + 20, py + 40, px, py);
          ctx.fill();
        }

        // Right frond cluster
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH, CANVAS_HEIGHT);
        ctx.quadraticCurveTo(CANVAS_WIDTH - 250, CANVAS_HEIGHT - 120, CANVAS_WIDTH - 420, CANVAS_HEIGHT - 380);
        ctx.quadraticCurveTo(CANVAS_WIDTH - 280, CANVAS_HEIGHT - 200, CANVAS_WIDTH, CANVAS_HEIGHT - 100);
        ctx.fill();
        for (let idx = 0; idx < 12; idx++) {
          const t = idx / 11;
          const px = CANVAS_WIDTH * (1 - t) * (1 - t) + 2 * (CANVAS_WIDTH - 250) * t * (1 - t) + (CANVAS_WIDTH - 420) * t * t;
          const py = CANVAS_HEIGHT * (1 - t) * (1 - t) + 2 * (CANVAS_HEIGHT - 120) * t * (1 - t) + (CANVAS_HEIGHT - 380) * t * t;
          ctx.beginPath();
          ctx.moveTo(px, py);
          ctx.quadraticCurveTo(px - 45 + idx * 2, py + 80 - idx * 4, px + 30, py + 120);
          ctx.quadraticCurveTo(px - 20, py + 40, px, py);
          ctx.fill();
        }
        ctx.restore();
      } else if (bgPr === 'cross_spotlight') {
        // Deep obsidian violet with a glorious illuminated central cross design
        const grad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        grad.addColorStop(0, '#020617'); // Dark slate sky
        grad.addColorStop(0.5, '#1e1b4b'); // Deep spiritual indigo
        grad.addColorStop(1, '#020005'); // Pitch black ground
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

        ctx.save();
        // Dynamic Spotlight shine right behind where the cross stands
        const lightX = CANVAS_WIDTH / 2;
        const lightY = CANVAS_HEIGHT * 0.45;
        const lightGrad = ctx.createRadialGradient(lightX, lightY, 5, lightX, lightY, 450);
        lightGrad.addColorStop(0, 'rgba(255, 215, 0, 0.38)'); // brilliant gold center
        lightGrad.addColorStop(0.3, 'rgba(139, 92, 246, 0.22)'); // violet shine
        lightGrad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.fillStyle = lightGrad;
        ctx.beginPath();
        ctx.arc(lightX, lightY, 450, 0, Math.PI * 2);
        ctx.fill();

        // Render the glorious Holy Cross silhouette
        // Outer glowing shadow of the cross
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.15)';
        ctx.lineWidth = 14;
        ctx.lineJoin = 'round';
        ctx.beginPath();
        // Vertical shaft
        ctx.moveTo(CANVAS_WIDTH / 2, 200);
        ctx.lineTo(CANVAS_WIDTH / 2, 1050);
        // Cross bar
        ctx.moveTo(CANVAS_WIDTH / 2 - 220, 420);
        ctx.lineTo(CANVAS_WIDTH / 2 + 220, 420);
        ctx.stroke();

        // Inner solid gold cross with fine precision
        ctx.strokeStyle = '#fbbf24'; // beautiful gold
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH / 2, 202);
        ctx.lineTo(CANVAS_WIDTH / 2, 1048);
        ctx.moveTo(CANVAS_WIDTH / 2 - 215, 420);
        ctx.lineTo(CANVAS_WIDTH / 2 + 215, 420);
        ctx.stroke();

        // Elegant geometric rings radiating from intersection of the cross
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.arc(CANVAS_WIDTH / 2, 420, 100, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(CANVAS_WIDTH / 2, 420, 180, 0, Math.PI * 2);
        ctx.stroke();

        // Subtle elegant cross beams extending to infinity
        ctx.strokeStyle = 'rgba(251, 191, 36, 0.04)';
        ctx.lineWidth = 80;
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH / 2, 0);
        ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT);
        ctx.stroke();

        ctx.restore();
      } else {
        const gradient = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        gradient.addColorStop(0, primaryBg);
        gradient.addColorStop(0.5, dStyle === 'minimalist' ? '#04060b' : '#090d16');
        gradient.addColorStop(1, '#010204');
        ctx.fillStyle = gradient;
        ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
      }

      const spotIntensity = data.spotlightIntensity || 0.6;
      ctx.fillStyle = 'rgba(255,255,255,0.015)';

      if (bgPr === 'custom' || bgPr === 'vintage_parchment' || bgPr === 'cathedral_glass') {
        if (gStyle === 'borealis') {
          const spot1 = ctx.createRadialGradient(
            CANVAS_WIDTH * 0.25, 0, 80,
            CANVAS_WIDTH * 0.25, 0, 800
          );
          spot1.addColorStop(0, `rgba(245, 158, 11, ${0.42 * spotIntensity})`);
          spot1.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = spot1;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

          const spot2 = ctx.createRadialGradient(
            CANVAS_WIDTH * 0.75, 0, 80,
            CANVAS_WIDTH * 0.75, 0, 800
          );
          spot2.addColorStop(0, `rgba(225, 29, 72, ${0.35 * spotIntensity})`);
          spot2.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = spot2;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        } else if (gStyle === 'asymmetric') {
          const spotGrad = ctx.createRadialGradient(
            CANVAS_WIDTH, 0, 100,
            CANVAS_WIDTH * 0.45, 420, 1050
          );
          spotGrad.addColorStop(0, `rgba(225, 29, 72, ${0.48 * spotIntensity})`);
          spotGrad.addColorStop(0.5, 'rgba(76, 5, 25, 0.12)');
          spotGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = spotGrad;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        } else if (gStyle === 'subtle') {
          const spotGrad = ctx.createRadialGradient(
            CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 50,
            CANVAS_WIDTH / 2, CANVAS_HEIGHT / 2, 850
          );
          spotGrad.addColorStop(0, `rgba(255, 255, 255, ${0.12 * spotIntensity})`);
          spotGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = spotGrad;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        } else {
          const burstGrad = ctx.createRadialGradient(
            CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.4, 20,
            CANVAS_WIDTH / 2, CANVAS_HEIGHT * 0.4, 600
          );
          burstGrad.addColorStop(0, `rgba(251, 191, 36, ${0.45 * spotIntensity})`);
          burstGrad.addColorStop(0.4, 'rgba(120, 53, 4, 0.12)');
          burstGrad.addColorStop(1, 'rgba(0,0,0,0)');
          ctx.fillStyle = burstGrad;
          ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);
        }
      }

      const rayCount = data.raysCount || 14;
      const rWeight = data.raysWeight !== undefined ? data.raysWeight : 1.3;
      const rayAlpha = Math.min(0.28 * rWeight, 0.6);
      
      ctx.save();
      const originX = CANVAS_WIDTH / 2;
      const originY = type === 'revival' ? -100 : CANVAS_HEIGHT * 0.4;
      ctx.translate(originX, originY);

      for (let i = 0; i < rayCount; i++) {
        const angle = (Math.PI * 2 * i) / rayCount;
        ctx.rotate(angle);
        
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(-40, CANVAS_HEIGHT * 1.5);
        ctx.lineTo(40, CANVAS_HEIGHT * 1.5);
        ctx.closePath();

        const rayGrad = ctx.createLinearGradient(0, 0, 0, CANVAS_HEIGHT);
        rayGrad.addColorStop(0, `rgba(251, 191, 36, ${rayAlpha})`);
        rayGrad.addColorStop(0.5, `rgba(245, 158, 11, ${rayAlpha * 0.3})`);
        rayGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        
        ctx.fillStyle = rayGrad;
        ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.translate(originX, originY);
      }
      ctx.restore();

      const bDensity = data.bokehDensity || 20;
      const seededBokeh = [
        { x: 150, y: 350, r: 8, a: 0.15 },
        { x: 920, y: 780, r: 16, a: 0.22 },
        { x: 480, y: 920, r: 24, a: 0.08 },
        { x: 800, y: 220, r: 12, a: 0.18 },
        { x: 230, y: 110, r: 19, a: 0.12 },
        { x: 740, y: 850, r: 7, a: 0.25 },
        { x: 120, y: 650, r: 35, a: 0.06 },
        { x: 850, y: 480, r: 21, a: 0.14 },
        { x: 550, y: 180, r: 10, a: 0.20 },
        { x: 310, y: 820, r: 18, a: 0.16 },
        { x: 960, y: 150, r: 6, a: 0.24 },
        { x: 670, y: 1100, r: 30, a: 0.08 },
        { x: 410, y: 480, r: 15, a: 0.12 },
        { x: 50, y: 200, r: 11, a: 0.18 },
        { x: 890, y: 1050, r: 22, a: 0.10 },
        { x: 330, y: 290, r: 8, a: 0.14 },
        { x: 700, y: 420, r: 17, a: 0.09 },
        { x: 210, y: 970, r: 25, a: 0.11 },
        { x: 610, y: 680, r: 13, a: 0.18 },
        { x: 1010, y: 600, r: 9, a: 0.22 },
        { x: 400, y: 750, r: 32, a: 0.05 },
        { x: 780, y: 610, r: 14, a: 0.15 },
        { x: 180, y: 490, r: 20, a: 0.11 },
        { x: 620, y: 290, r: 11, a: 0.11 },
        { x: 840, y: 320, r: 6, a: 0.20 },
        { x: 950, y: 920, r: 28, a: 0.07 },
        { x: 300, y: 600, r: 16, a: 0.10 },
        { x: 490, y: 50, r: 15, a: 0.25 },
        { x: 50, y: 1150, r: 22, a: 0.09 },
        { x: 1020, y: 1190, r: 18, a: 0.12 },
      ];

      for (let i = 0; i < Math.min(bDensity, seededBokeh.length); i++) {
        const b = seededBokeh[i];
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        
        ctx.shadowBlur = 15;
        ctx.shadowColor = secondaryBg;
        ctx.fillStyle = `rgba(255, 255, 251, ${b.a})`;
        ctx.fill();
        
        ctx.shadowBlur = 0;
      }

      if (textur === 'dust_scratches') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
        for (let k = 0; k < 150; k++) {
          ctx.fillRect((k * 197) % CANVAS_WIDTH, (k * 257) % CANVAS_HEIGHT, 2, 2);
        }
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.06)';
        ctx.lineWidth = 1;
        for (let s = 0; s < 10; s++) {
          ctx.beginPath();
          const sx = (s * 347) % CANVAS_WIDTH;
          const sy = (s * 419) % CANVAS_HEIGHT;
          ctx.moveTo(sx, sy);
          ctx.lineTo(sx + 25, sy + 15);
          ctx.stroke();
        }
        ctx.restore();
      } else if (textur === 'cyber_lines') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
        for (let y = 0; y < CANVAS_HEIGHT; y += 8) {
          ctx.fillRect(0, y, CANVAS_WIDTH, 2.5);
        }
        ctx.restore();
      } else if (textur === 'matrix_dots') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.06)';
        for (let x = 20; x < CANVAS_WIDTH; x += 40) {
          for (let y = 20; y < CANVAS_HEIGHT; y += 40) {
            ctx.beginPath();
            ctx.arc(x, y, 1.25, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      } else if (textur === 'sacred_grids') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.035)';
        ctx.lineWidth = 1;
        for (let i = -CANVAS_HEIGHT; i < CANVAS_WIDTH; i += 100) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i + CANVAS_HEIGHT, CANVAS_HEIGHT);
          ctx.stroke();

          ctx.beginPath();
          ctx.moveTo(i + CANVAS_HEIGHT, 0);
          ctx.lineTo(i, CANVAS_HEIGHT);
          ctx.stroke();
        }
        ctx.restore();
      } else if (textur === 'diagonal_retro_stripes') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
        ctx.lineWidth = 1.5;
        for (let i = -CANVAS_HEIGHT; i < CANVAS_WIDTH; i += 30) {
          ctx.beginPath();
          ctx.moveTo(i, 0);
          ctx.lineTo(i + CANVAS_HEIGHT, CANVAS_HEIGHT);
          ctx.stroke();
        }
        ctx.restore();
      } else if (textur === 'gothic_quad_foils') {
        ctx.save();
        ctx.strokeStyle = 'rgba(255, 215, 0, 0.035)';
        ctx.lineWidth = 2;
        const quadSize = 120;
        for (let x = 0; x < CANVAS_WIDTH + quadSize; x += quadSize) {
          for (let y = 0; y < CANVAS_HEIGHT + quadSize; y += quadSize) {
            ctx.beginPath();
            ctx.arc(x - quadSize/4, y, quadSize/4, 0, Math.PI * 2);
            ctx.arc(x + quadSize/4, y, quadSize/4, 0, Math.PI * 2);
            ctx.arc(x, y - quadSize/4, quadSize/4, 0, Math.PI * 2);
            ctx.arc(x, y + quadSize/4, quadSize/4, 0, Math.PI * 2);
            ctx.stroke();
          }
        }
        ctx.restore();
      } else if (textur === 'cosmic_smoke_haze') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
        for (let idx = 0; idx < 60; idx++) {
          const px = (idx * 487) % CANVAS_WIDTH;
          const py = (idx * 613) % CANVAS_HEIGHT;
          const rad = 45 + ((idx * 17) % 65);
          const hazeGrad = ctx.createRadialGradient(px, py, 2, px, py, rad);
          hazeGrad.addColorStop(0, 'rgba(255,255,255,0.06)');
          hazeGrad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = hazeGrad;
          ctx.beginPath();
          ctx.arc(px, py, rad, 0, Math.PI*2);
          ctx.fill();
        }
        ctx.restore();
      } else if (textur === 'halftone_newsprint') {
        ctx.save();
        ctx.fillStyle = 'rgba(255, 255, 255, 0.055)';
        for (let x = 15; x < CANVAS_WIDTH; x += 30) {
          for (let y = 15; y < CANVAS_HEIGHT; y += 30) {
            ctx.beginPath();
            const factor = Math.sin(x * 0.005) * Math.cos(y * 0.005) + 1.0;
            const size = 1 + (factor * 2.5);
            ctx.arc(x, y, size, 0, Math.PI * 2);
            ctx.fill();
          }
        }
        ctx.restore();
      }
    }

    // 1B.2 DYNAMIC LAYOUT TEMPLATE BACKDROP DECORATIONS (designStyle)
    if (dStyle === 'gothic_cathedral') {
      ctx.save();
      // Pointed gothic cathedral lancet arches in transparent secondary
      ctx.strokeStyle = 'rgba(255, 215, 0, 0.18)';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(100, CANVAS_HEIGHT - 100);
      ctx.quadraticCurveTo(100, 150, CANVAS_WIDTH / 2, 110);
      ctx.quadraticCurveTo(CANVAS_WIDTH - 100, 150, CANVAS_WIDTH - 100, CANVAS_HEIGHT - 100);
      ctx.stroke();

      // Nested inner arch
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(130, CANVAS_HEIGHT - 100);
      ctx.quadraticCurveTo(130, 180, CANVAS_WIDTH / 2, 145);
      ctx.quadraticCurveTo(CANVAS_WIDTH - 130, 180, CANVAS_WIDTH - 130, CANVAS_HEIGHT - 100);
      ctx.stroke();

      // Vaulting ribs
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH / 2, 110);
      ctx.lineTo(CANVAS_WIDTH / 2, CANVAS_HEIGHT - 100);
      ctx.stroke();
      ctx.restore();
    } else if (dStyle === 'vintage_column') {
      ctx.save();
      // Vintage column outlines
      ctx.strokeStyle = 'rgba(100, 70, 40, 0.25)';
      ctx.lineWidth = 2.5;
      // Double column borders on sides
      ctx.beginPath();
      ctx.moveTo(110, 80);
      ctx.lineTo(110, CANVAS_HEIGHT - 80);
      ctx.moveTo(115, 80);
      ctx.lineTo(115, CANVAS_HEIGHT - 80);
      
      ctx.moveTo(CANVAS_WIDTH - 110, 80);
      ctx.lineTo(CANVAS_WIDTH - 110, CANVAS_HEIGHT - 80);
      ctx.moveTo(CANVAS_WIDTH - 115, 80);
      ctx.lineTo(CANVAS_WIDTH - 115, CANVAS_HEIGHT - 80);
      ctx.stroke();

      // Cute corner flourishes for the side panels
      ctx.fillStyle = 'rgba(100, 70, 40, 0.35)';
      ctx.fillRect(105, 75, 15, 15);
      ctx.fillRect(CANVAS_WIDTH - 120, 75, 15, 15);
      ctx.fillRect(105, CANVAS_HEIGHT - 90, 15, 15);
      ctx.fillRect(CANVAS_WIDTH - 120, CANVAS_HEIGHT - 90, 15, 15);
      ctx.restore();
    } else if (dStyle === 'cyber_neon') {
      ctx.save();
      ctx.strokeStyle = '#00FF41';
      ctx.lineWidth = 2;
      const len = 35;
      const pad = 45;

      // Outer bounding wireframe corners
      ctx.beginPath(); ctx.moveTo(pad + len, pad); ctx.lineTo(pad, pad); ctx.lineTo(pad, pad + len); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(CANVAS_WIDTH - pad - len, pad); ctx.lineTo(CANVAS_WIDTH - pad, pad); ctx.lineTo(CANVAS_WIDTH - pad, pad + len); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(pad + len, CANVAS_HEIGHT - pad); ctx.lineTo(pad, CANVAS_HEIGHT - pad); ctx.lineTo(pad, CANVAS_HEIGHT - pad - len); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(CANVAS_WIDTH - pad - len, CANVAS_HEIGHT - pad); ctx.lineTo(CANVAS_WIDTH - pad, CANVAS_HEIGHT - pad); ctx.lineTo(CANVAS_WIDTH - pad, CANVAS_HEIGHT - pad - len); ctx.stroke();

      // Cyber coordinates label overlay
      ctx.fillStyle = 'rgba(0, 255, 65, 0.7)';
      ctx.font = getBodyFont(11, 'bold');
      ctx.textAlign = 'left';
      ctx.fillText("SYS_SEQ: [CHAPEL_LIVE_01]", pad + 15, pad + 20);
      ctx.textAlign = 'right';
      ctx.fillText("LOC_Uli_COOU: [7.28.E]", CANVAS_WIDTH - pad - 15, pad + 20);

      // Subtle cyber technical grid center mesh
      ctx.strokeStyle = 'rgba(0, 255, 65, 0.05)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x2 = 100; x2 < CANVAS_WIDTH; x2 += 150) {
        ctx.moveTo(x2, 100);
        ctx.lineTo(x2, CANVAS_HEIGHT - 100);
      }
      for (let y2 = 100; y2 < CANVAS_HEIGHT; y2 += 150) {
        ctx.moveTo(100, y2);
        ctx.lineTo(CANVAS_WIDTH - 100, y2);
      }
      ctx.stroke();
      ctx.restore();
    } else if (dStyle === 'asymmetric_split') {
      ctx.save();
      // Contemporary magazine block-out
      ctx.fillStyle = 'rgba(0,0,0,0.45)';
      ctx.fillRect(0, 0, 420, CANVAS_HEIGHT);
      
      // Contrast partition rule
      ctx.strokeStyle = secondaryBg;
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.moveTo(420, 0);
      ctx.lineTo(420, CANVAS_HEIGHT);
      ctx.stroke();
      ctx.restore();
    } else if (dStyle === 'magazine_spread') {
      ctx.save();
      // Side vertical rule signifying magazine editorial edge
      ctx.strokeStyle = secondaryBg;
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(90, 240);
      ctx.lineTo(90, CANVAS_HEIGHT - 120);
      ctx.stroke();

      // Bold number '01' overlay representing first campus parish
      ctx.fillStyle = 'rgba(255, 255, 255, 0.04)';
      ctx.font = getHeadingFont(250, '900');
      ctx.textAlign = 'right';
      ctx.fillText("01", CANVAS_WIDTH - 60, 380);
      
      // Secondary column metadata accent
      ctx.fillStyle = secondaryBg;
      ctx.font = getBodyFont(11, 'bold');
      ctx.textAlign = 'left';
      ctx.fillText("COOU SPIRITUAL ARCHIVE // SERIES VOL. 70", 140, 246);
      ctx.restore();
    } else if (dStyle === 'sacred_bento') {
      ctx.save();
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.22)';
      ctx.lineWidth = 2.5;

      // Draw elegant bento grids dividing standard sections:
      // Box 1: Header / Title room (top section)
      ctx.strokeRect(80, 80, CANVAS_WIDTH - 160, 440);

      // Box 2: Scripture space (left middle box)
      ctx.strokeRect(80, 540, 440, 220);

      // Box 3: Poster image cutout / feature space (right middle)
      ctx.strokeRect(540, 540, CANVAS_WIDTH - 620, 220);

      // Box 4: Ministerial details & Schedule (bottom box)
      ctx.strokeRect(80, 780, CANVAS_WIDTH - 160, 310);

      // Draw subtle ornamental crosses in grid intersection corners
      ctx.fillStyle = secondaryBg;
      ctx.font = getBodyFont(13, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText("✙", 80, 545);
      ctx.fillText("✙", CANVAS_WIDTH - 80, 545);
      ctx.fillText("✙", 80, 785);
      ctx.fillText("✙", CANVAS_WIDTH - 80, 785);
      ctx.restore();
    } else if (dStyle === 'triptych_three') {
      ctx.save();
      // Partition into 3 vertical panels: Left wing, Center, Right wing
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
      ctx.lineWidth = 3;

      // Left panel divider
      ctx.beginPath();
      ctx.moveTo(280, 80);
      ctx.lineTo(280, CANVAS_HEIGHT - 80);
      ctx.stroke();

      // Right panel divider
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH - 280, 80);
      ctx.lineTo(CANVAS_WIDTH - 280, CANVAS_HEIGHT - 80);
      ctx.stroke();

      // Delicate gothic window arch designs in left/right wing panels
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.05)';
      ctx.lineWidth = 1.5;
      
      // Left side wing arch
      ctx.beginPath();
      ctx.moveTo(40, CANVAS_HEIGHT - 100);
      ctx.quadraticCurveTo(40, 160, 160, 120);
      ctx.quadraticCurveTo(280, 160, 280, CANVAS_HEIGHT - 100);
      ctx.stroke();

      // Right side wing arch
      ctx.beginPath();
      ctx.moveTo(CANVAS_WIDTH - 280, CANVAS_HEIGHT - 100);
      ctx.quadraticCurveTo(CANVAS_WIDTH - 280, 160, CANVAS_WIDTH - 160, 120);
      ctx.quadraticCurveTo(CANVAS_WIDTH - 40, 160, CANVAS_WIDTH - 40, CANVAS_HEIGHT - 100);
      ctx.stroke();

      // Miniature high-end gold stars flanking divider peaks
      ctx.fillStyle = secondaryBg;
      ctx.font = getBodyFont(14, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText("✦", 280, 115);
      ctx.fillText("✦", CANVAS_WIDTH - 280, 115);
      ctx.restore();
    }

      // 1C. CUSTOM BORDERS (borderStyle)
      if (bStyle === 'regal') {
        // Elegant inner border lines
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.08)';
        ctx.lineWidth = 2;
        ctx.strokeRect(50, 50, CANVAS_WIDTH - 100, CANVAS_HEIGHT - 100);

        // Gold corners accents
        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 4;
        const cornerLen = 40;
        const pad = 60;
        // Top-Left Corner
        ctx.beginPath();
        ctx.moveTo(pad, pad + cornerLen);
        ctx.lineTo(pad, pad);
        ctx.lineTo(pad + cornerLen, pad);
        ctx.stroke();
        // Top-Right Corner
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH - pad, pad + cornerLen);
        ctx.lineTo(CANVAS_WIDTH - pad, pad);
        ctx.lineTo(CANVAS_WIDTH - pad - cornerLen, pad);
        ctx.stroke();
        // Bottom-Left
        ctx.beginPath();
        ctx.moveTo(pad, CANVAS_HEIGHT - pad - cornerLen);
        ctx.lineTo(pad, CANVAS_HEIGHT - pad);
        ctx.lineTo(pad + cornerLen, CANVAS_HEIGHT - pad);
        ctx.stroke();
        // Bottom-Right
        ctx.beginPath();
        ctx.moveTo(CANVAS_WIDTH - pad, CANVAS_HEIGHT - pad - cornerLen);
        ctx.lineTo(CANVAS_WIDTH - pad, CANVAS_HEIGHT - pad);
        ctx.lineTo(CANVAS_WIDTH - pad - cornerLen, CANVAS_HEIGHT - pad);
        ctx.stroke();
      } else if (bStyle === 'royal_double') {
        // Imperial nested double frame
        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 35;
        ctx.strokeRect(17.5, 17.5, CANVAS_WIDTH - 35, CANVAS_HEIGHT - 35);

        ctx.strokeStyle = '#05070a';
        ctx.lineWidth = 3;
        ctx.strokeRect(36.5, 36.5, CANVAS_WIDTH - 73, CANVAS_HEIGHT - 73);

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.22)';
        ctx.lineWidth = 1;
        ctx.strokeRect(45, 45, CANVAS_WIDTH - 90, CANVAS_HEIGHT - 90);
      } else if (bStyle === 'brutalist') {
        // Heavy raw modernist outlines
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 15;
        ctx.strokeRect(7.5, 7.5, CANVAS_WIDTH - 15, CANVAS_HEIGHT - 15);

        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 4;
        ctx.strokeRect(22, 22, CANVAS_WIDTH - 44, CANVAS_HEIGHT - 44);
      }


    // 2. BRAND OVERS: DRAW GREEN CROSS LOGO (Always added by code!)
    if (data.includeLogo && badgeS !== 'none') {
      ctx.save();
      
      // Calculate layout coordinates for top logo
      const logoX = CANVAS_WIDTH / 2;
      const logoY = 145;
      const sBrand = data.subBrand || 'primary';

      // 2a. Draw sub-brand unique structural backgrounds or backdrops
      if (sBrand === 'ecumenical') {
        // Interlocking gold diamond lattice symbolizing unity
        ctx.save();
        ctx.strokeStyle = '#fbbf24';
        ctx.lineWidth = 1.5;
        ctx.translate(logoX, logoY);
        ctx.rotate(Math.PI / 4);
        ctx.strokeRect(-38, -38, 76, 76);
        ctx.restore();
      } else if (sBrand === 'youth') {
        // Red-orange fire flare behind the youth badge
        const fireGrad = ctx.createRadialGradient(logoX, logoY + 10, 5, logoX, logoY + 10, 50);
        fireGrad.addColorStop(0, 'rgba(239, 68, 68, 0.4)');
        fireGrad.addColorStop(0.5, 'rgba(249, 115, 22, 0.2)');
        fireGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = fireGrad;
        ctx.beginPath();
        ctx.arc(logoX, logoY + 10, 50, 0, Math.PI * 2);
        ctx.fill();
      }

      if (badgeS === 'shield') {
        // Draw elegant royal liturgical shield crest
        ctx.fillStyle = 'rgba(15, 23, 42, 0.85)';
        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(logoX - 35, logoY - 35);
        ctx.lineTo(logoX + 35, logoY - 35);
        ctx.lineTo(logoX + 35, logoY);
        ctx.quadraticCurveTo(logoX + 35, logoY + 30, logoX, logoY + 45);
        ctx.quadraticCurveTo(logoX - 35, logoY + 30, logoX - 35, logoY);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      } else {
        // Draw subtle halo circle orbit back of the cross
        ctx.beginPath();
        ctx.arc(logoX, logoY, 48, 0, Math.PI * 2);
        ctx.strokeStyle = sBrand === 'youth' ? 'rgba(239, 68, 68, 0.7)' : 'rgba(251, 191, 36, 0.45)';
        ctx.lineWidth = 1.5;
        if (badgeS === 'dotted' || sBrand === 'ecumenical') {
          ctx.setLineDash([4, 6]);
        }
        ctx.stroke();
        ctx.setLineDash([]); // clear dash

        // Inner glowing emerald gradient circle
        const circGrad = ctx.createRadialGradient(logoX, logoY, 5, logoX, logoY, 32);
        circGrad.addColorStop(0, sBrand === 'youth' ? 'rgba(239, 68, 68, 0.3)' : 'rgba(34, 197, 94, 0.22)');
        circGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = circGrad;
        ctx.beginPath();
        ctx.arc(logoX, logoY, 32, 0, Math.PI * 2);
        ctx.fill();
      }

      // Main Symmetrical Medical Cross
      const crossSize = 22;
      const crossThick = 13;

      ctx.beginPath();
      // Top arm
      ctx.moveTo(logoX - crossThick / 2, logoY - crossSize);
      ctx.lineTo(logoX + crossThick / 2, logoY - crossSize);
      ctx.lineTo(logoX + crossThick / 2, logoY - crossThick / 2);
      // Right arm
      ctx.lineTo(logoX + crossSize, logoY - crossThick / 2);
      ctx.lineTo(logoX + crossSize, logoY + crossThick / 2);
      ctx.lineTo(logoX + crossThick / 2, logoY + crossThick / 2);
      // Bottom arm
      ctx.lineTo(logoX + crossThick / 2, logoY + crossSize);
      ctx.lineTo(logoX - crossThick / 2, logoY + crossSize);
      ctx.lineTo(logoX - crossThick / 2, logoY + crossThick / 2);
      // Left arm
      ctx.lineTo(logoX - crossSize, logoY + crossThick / 2);
      ctx.lineTo(logoX - crossSize, logoY - crossThick / 2);
      ctx.lineTo(logoX - crossThick / 2, logoY - crossThick / 2);
      ctx.closePath();

      // Style with Logo Green Cross (Vibrant Emerald or fiery red for youth)
      ctx.fillStyle = sBrand === 'youth' ? '#ef4444' : '#22c55e';
      ctx.shadowBlur = sBrand === 'youth' ? 12 : 10;
      ctx.shadowColor = sBrand === 'youth' ? '#ef4444' : '#22c55e';
      ctx.fill();
      ctx.shadowBlur = 0; // reset

      // White inline stripe border to make cross pop
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();

      if (badgeS !== 'shield') {
        // Outer rings
        ctx.beginPath();
        ctx.arc(logoX, logoY, 38, 0, Math.PI * 2);
        ctx.strokeStyle = sBrand === 'choir' ? '#3b82f6' : '#22c55e';
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // 2b. Draw custom side-accent graphics corresponding to the brand
      if (sBrand === 'agulu') {
        // Professional flanking horizontal lines for Agulu
        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 2;
        // Left flank
        ctx.beginPath();
        ctx.moveTo(logoX - 95, logoY);
        ctx.lineTo(logoX - 58, logoY);
        ctx.stroke();
        // Right flank
        ctx.beginPath();
        ctx.moveTo(logoX + 58, logoY);
        ctx.lineTo(logoX + 95, logoY);
        ctx.stroke();
      } else if (sBrand === 'igbariam') {
        // Wheat stalks / Laurel leaf vectors flanking Igbariam
        ctx.fillStyle = '#10b981';
        ctx.beginPath();
        ctx.arc(logoX - 60, logoY - 5, 4, 0, Math.PI * 2);
        ctx.arc(logoX - 60, logoY + 5, 4, 0, Math.PI * 2);
        ctx.arc(logoX + 60, logoY - 5, 4, 0, Math.PI * 2);
        ctx.arc(logoX + 60, logoY + 5, 4, 0, Math.PI * 2);
        ctx.fill();
      } else if (sBrand === 'uli') {
        // Three star hierarchy emblem below logo
        ctx.fillStyle = '#fbbf24';
        ctx.font = getBodyFont(9, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText("★   ★   ★", logoX, logoY + 54);
      } else if (sBrand === 'choir') {
        // Flank musical icons
        ctx.fillStyle = '#60a5fa';
        ctx.font = getBodyFont(13, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText("♫", logoX - 58, logoY + 4);
        ctx.fillText("♫", logoX + 58, logoY + 4);
      }

      // Sub-brand texts
      let primaryText = "CHAPEL OF THE HOLY SPIRIT";
      let secondaryText = "COOU ULI CAMPUS, ANAMBRA STATE";

      switch (sBrand) {
        case 'uli':
          primaryText = "ULI CAMPUS CHAPEL";
          secondaryText = "COOU FIRST CANONICAL CHURCH";
          break;
        case 'agulu':
          primaryText = "AGULU CAMPUS CHAPEL WING";
          secondaryText = "COOU HEALTH SCIENCES PARAPET";
          break;
        case 'igbariam':
          primaryText = "IGBARIAM CAMPUS CHAPEL WING";
          secondaryText = "COOU AGRICULTURAL & ARTS CHAPEL";
          break;
        case 'youth':
          primaryText = "CHAPEL YOUTH FELLOWSHIP";
          secondaryText = "FIREBRAND IMPACT GENERATION";
          break;
        case 'choir':
          primaryText = "CHAPEL CHOIR MINISTERS";
          secondaryText = "THE VOICE OF HOLY WISDOM";
          break;
        case 'ecumenical':
          primaryText = "COOU ECUMENICAL COUNCIL";
          secondaryText = "UNITY IN TRUTH AND HOLINESS";
          break;
        case 'primary':
        default:
          primaryText = "CHAPEL OF THE HOLY SPIRIT";
          secondaryText = "COOU ULI CAMPUS, ANAMBRA STATE";
          break;
      }

      // Text Header above
      ctx.fillStyle = sBrand === 'youth' ? '#ff4500' : 'rgba(251, 191, 36, 0.9)'; // elegant gold or orange-red
      ctx.font = getBodyFont(14, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText(primaryText, logoX, logoY - 82);

      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.font = getBodyFont(10, 'bold');
      ctx.fillText(secondaryText, logoX, logoY - 67);

      // Label below: gold brand text
      ctx.fillStyle = secondaryBg;
      ctx.font = getHeadingFont(16, 'bold');
      ctx.fillText("FLYERFACTORY PRESS", logoX, logoY + 68);

      ctx.restore();
    }


    // 3. OVERLAY TEXT & BRANDING DESIGN
    const isEditorial = dStyle === 'editorial';
    const isMinimalist = dStyle === 'minimalist';
    const isBrutalist = dStyle === 'brutalist';
    const isGothicCathedral = dStyle === 'gothic_cathedral';
    const isVintageColumn = dStyle === 'vintage_column';
    const isCyberNeon = dStyle === 'cyber_neon';
    const isAsymmetricSplit = dStyle === 'asymmetric_split';
    const isMagazineSpread = dStyle === 'magazine_spread';
    const isSacredBento = dStyle === 'sacred_bento';
    const isTriptychThree = dStyle === 'triptych_three';

    let alignX = CANVAS_WIDTH / 2;
    let textAlignment: CanvasTextAlign = 'center';

    if (isEditorial || isMagazineSpread) {
      alignX = 140; // elegant left indentation
      textAlignment = 'left';
    } else if (isAsymmetricSplit) {
      alignX = 490; // offset right of the vertical divider line (420px)
      textAlignment = 'left';
    }

    if (type === 'bible_study') {
      // ----------------- UNLOCKED STREAM (BIBLE STUDY) -----------------
      
      // Decorative Sparkles
      const drawSparkleStar = (cx: number, cy: number, rSize: number) => {
        ctx.save();
        ctx.fillStyle = secondaryBg;
        ctx.shadowColor = secondaryBg;
        ctx.shadowBlur = rSize * 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rSize);
        ctx.quadraticCurveTo(cx, cy, cx + rSize, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy + rSize);
        ctx.quadraticCurveTo(cx, cy, cx - rSize, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy - rSize);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      if (data.starsDecoration) {
        // Draw starry clusters near margins
        drawSparkleStar(90, 360, 18);
        drawSparkleStar(CANVAS_WIDTH - 90, 480, 22);
        drawSparkleStar(CANVAS_WIDTH / 2 - 250, 410, 14);
        drawSparkleStar(CANVAS_WIDTH / 2 + 250, 480, 15);
      }

      // Shadow Setup
      ctx.shadowColor = 'rgba(0,0,0,0.5)';
      ctx.shadowBlur = isBrutalist ? 0 : 15;

      // Header Tag
      ctx.fillStyle = 'rgba(255, 255, 255, 0.65)';
      ctx.font = getBodyFont(18, 'bold');
      ctx.textAlign = textAlignment;
      ctx.fillText("—  📖  COOU MONDAY BIBLE STUDY DIGEST  —", alignX, 280);

      // Large Title (Custom Theme Word Wraps)
      const words = (data.theme || "DIGGING DEEP").toUpperCase().split(" ");
      let line1 = words.slice(0, 2).join(" ");
      let line2 = words.slice(2).join(" ");

      if (!line2 && words.length === 2) {
        line1 = words[0];
        line2 = words[1];
      }

      const textGrad = ctx.createLinearGradient(0, 360, 0, 520);
      textGrad.addColorStop(0, '#ffffff');
      if (isMinimalist) {
        textGrad.addColorStop(1, '#ffffff');
      } else {
        textGrad.addColorStop(0.5, '#fef08a'); // soft yellow gold highlight
        textGrad.addColorStop(1, secondaryBg);
      }

      ctx.fillStyle = textGrad;
      const computedTitleSize = data.titleSize || 80;
      ctx.font = getHeadingFont(computedTitleSize, '900');
      ctx.textAlign = textAlignment;
      
      const titleY = data.titleYOffset !== undefined ? 410 + data.titleYOffset : 410;
      const subtitleYOffsetDiff = computedTitleSize > 80 ? computedTitleSize * 0.9 : 70;
      const titleY2 = titleY + subtitleYOffsetDiff;

      if (isBrutalist) {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 8;
        ctx.strokeText(line1, alignX, titleY);
      }
      ctx.fillText(line1, alignX, titleY);

      if (line2) {
        ctx.font = getHeadingFont(computedTitleSize * 0.85, '900');
        if (isBrutalist) {
          ctx.strokeText(line2, alignX, titleY2);
        }
        ctx.fillText(line2, alignX, titleY2);
      }

      ctx.shadowBlur = 0; // reset shadow for overlays

      // Scripture Citations Overlay
      if (data.scripture && data.showScriptureBlock !== false) {
        ctx.fillStyle = isMinimalist ? '#ffffff' : '#fef08a';
        ctx.font = getBodyFont(21, 'bold');
        ctx.textAlign = textAlignment;
        const scriptureYBase = line2 ? titleY2 + 65 : titleY + 75;
        ctx.fillText(`—  S C R I P T U R E :  ${data.scripture.toUpperCase()}  —`, alignX, scriptureYBase);
      }

      // Rounded or Brutalist Bible shield overlay logo
      let iconX = isAsymmetricSplit ? 210 : (isEditorial || isMagazineSpread ? CANVAS_WIDTH - 210 : CANVAS_WIDTH / 2);
      let iconY = isAsymmetricSplit ? 320 : (isEditorial || isMagazineSpread ? 410 : 660);

      if (isSacredBento) {
        iconX = 770;
        iconY = 650;
      }

      if (!isMinimalist) {
        ctx.save();
        if (isBrutalist) {
          ctx.fillStyle = '#000000';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.beginPath();
          ctx.rect(iconX - 65, iconY - 65, 130, 130);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.strokeStyle = 'rgba(235, 212, 113, 0.6)';
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.arc(iconX, iconY, 65, 0, Math.PI * 2);
          ctx.stroke();
        }

        // Simple Bible book shape drawn in lines
        ctx.beginPath();
        ctx.moveTo(iconX - 32, iconY - 16);
        ctx.quadraticCurveTo(iconX, iconY - 24, iconX + 32, iconY - 16);
        ctx.lineTo(iconX + 32, iconY + 20);
        ctx.quadraticCurveTo(iconX, iconY + 12, iconX - 32, iconY + 20);
        ctx.closePath();
        ctx.fillStyle = secondaryBg;
        ctx.fill();
        ctx.stroke();

        // Bible cross highlight
        ctx.strokeStyle = primaryBg;
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(iconX, iconY - 8);
        ctx.lineTo(iconX, iconY + 12);
        ctx.moveTo(iconX - 6, iconY - 2);
        ctx.lineTo(iconX + 6, iconY - 2);
        ctx.stroke();
        ctx.restore();
      }

      // Descriptive Tagline Under the Bible Vector
      if (data.tagline) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = getBodyFont(22, 'normal');
        ctx.textAlign = textAlignment;
        
        const wrapText = (text: string, maxChars: number) => {
          if (text.length <= maxChars) return [text];
          const wordsList = text.split(" ");
          const lines: string[] = [];
          let currentLine = "";
          wordsList.forEach(w => {
            if ((currentLine + " " + w).length <= maxChars) {
              currentLine += (currentLine ? " " : "") + w;
            } else {
              lines.push(currentLine);
              currentLine = w;
            }
          });
          if (currentLine) lines.push(currentLine);
          return lines;
        };

        const maxCharsLimit = (isEditorial || isMagazineSpread) ? 42 : (isSacredBento ? 33 : (isTriptychThree ? 38 : 62));
        const tagLines = wrapText(data.tagline, maxCharsLimit);
        tagLines.forEach((tl, index) => {
          const taglineOffset = data.taglineYOffset !== undefined ? data.taglineYOffset : 0;
          let textY = (isEditorial || isMagazineSpread) ? 620 + index * 28 + taglineOffset : 765 + index * 28 + taglineOffset;
          let useAlignX = alignX;
          let useTextAlign = textAlignment;

          if (isSacredBento) {
            useAlignX = 300; // Center beautifully inside Bento Box 2
            useTextAlign = 'center';
            textY = 600 + index * 26 + taglineOffset;
          } else if (isTriptychThree) {
            useAlignX = CANVAS_WIDTH / 2;
            useTextAlign = 'center';
            textY = 745 + index * 28 + taglineOffset;
          }

          ctx.save();
          ctx.textAlign = useTextAlign;
          ctx.fillText(tl, useAlignX, textY);
          ctx.restore();
        });
      }

      // Preacher / Study Group led by
      if (data.minister && data.showMinisterSection !== false) {
        ctx.fillStyle = 'rgba(255, 255, 255, 0.95)';
        ctx.font = getHeadingFont(24, 'bold');
        ctx.save();
        ctx.textAlign = textAlignment;
        const taglineOffsetForMinister = data.taglineYOffset !== undefined ? data.taglineYOffset : 0;
        let ministerY = (isEditorial || isMagazineSpread) ? 780 + taglineOffsetForMinister : 855 + taglineOffsetForMinister;
        let useAlignX = alignX;

        if (isSacredBento) {
          useAlignX = CANVAS_WIDTH / 2;
          ctx.textAlign = 'center';
          ministerY = 835 + taglineOffsetForMinister; // Placement inside Bento Box 4
        } else if (isTriptychThree) {
          useAlignX = CANVAS_WIDTH / 2;
          ctx.textAlign = 'center';
          ministerY = 845 + taglineOffsetForMinister;
        }
        ctx.fillText(`Led by: ${data.minister}`, useAlignX, ministerY);
        ctx.restore();
      }

      // Beautiful customized Date and Time banner
      const flexLabelY = 945;
      const bannerPad = 140;

      if (data.showScheduleBox !== false) {
        if (isBrutalist) {
          ctx.fillStyle = '#000000';
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 5;
          ctx.beginPath();
          ctx.rect(bannerPad, flexLabelY - 55, CANVAS_WIDTH - (bannerPad * 2), 90);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.fillStyle = 'rgba(76, 5, 25, 0.8)';
          ctx.strokeStyle = secondaryBg;
          ctx.lineWidth = 3;
          ctx.beginPath();
          ctx.roundRect(bannerPad, flexLabelY - 55, CANVAS_WIDTH - (bannerPad * 2), 90, 12);
          ctx.fill();
          ctx.stroke();
        }

        ctx.fillStyle = secondaryBg;
        ctx.font = getBodyFont(15, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText("CHAPEL OF THE HOLY SPIRIT STUDY SCHEDULE", CANVAS_WIDTH / 2, flexLabelY - 70);

        ctx.fillStyle = '#ffffff';
        ctx.font = getHeadingFont(36, 'bold');
        ctx.textAlign = 'center';
        const scheduleString = `${data.dateText.toUpperCase()} • ${data.timeText.toUpperCase()}`;
        ctx.fillText(scheduleString, CANVAS_WIDTH / 2, flexLabelY + 5);

        // Venue site label
        if (data.venueCode) {
          ctx.fillStyle = 'rgba(255, 255, 255, 0.85)';
          ctx.font = getBodyFont(22, 'bold');
          ctx.textAlign = 'center';
          ctx.fillText(`VENUE: ${data.venueCode.toUpperCase()}`, CANVAS_WIDTH / 2, 1070);
        }
      }

      if (data.showCTABtnGroup !== false) {
        // Dual Action Promotional CTAs
        const ctaY = 1135;
        const btnWidth = 280;
        const btnHeight = 52;
        const gapBetween = 40;
        const totalWidth = btnWidth * 2 + gapBetween;
        const startX = (CANVAS_WIDTH - totalWidth) / 2;

        // Draw primary CTA button
        const pBtnX = startX;
        ctx.fillStyle = secondaryBg;
        ctx.beginPath();
        if (isBrutalist) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.rect(pBtnX, ctaY, btnWidth, btnHeight);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.roundRect(pBtnX, ctaY, btnWidth, btnHeight, 8);
          ctx.fill();
        }

        ctx.fillStyle = primaryBg;
        ctx.font = getHeadingFont(20, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText(data.ctaPrimary.toUpperCase(), pBtnX + btnWidth / 2, ctaY + 34);

        // Draw secondary CTA button
        const sBtnX = startX + btnWidth + gapBetween;
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.45)';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.beginPath();
        if (isBrutalist) {
          ctx.rect(sBtnX, ctaY, btnWidth, btnHeight);
        } else {
          ctx.roundRect(sBtnX, ctaY, btnWidth, btnHeight, 8);
        }
        ctx.fill();
        ctx.stroke();

        ctx.fillStyle = '#ffffff';
        ctx.font = getHeadingFont(19, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText(`↗ ${data.ctaSecondary.toUpperCase()}`, sBtnX + btnWidth / 2, ctaY + 34);
      }

    } else {
      // ----------------- CREATIVE STREAM (SUNDAY / REVIVAL) -----------------
      
      // Decorative Sparkles
      const drawSparkleStar = (cx: number, cy: number, rSize: number) => {
        ctx.save();
        ctx.fillStyle = secondaryBg;
        ctx.shadowColor = secondaryBg;
        ctx.shadowBlur = rSize * 1.5;
        ctx.beginPath();
        ctx.moveTo(cx, cy - rSize);
        ctx.quadraticCurveTo(cx, cy, cx + rSize, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy + rSize);
        ctx.quadraticCurveTo(cx, cy, cx - rSize, cy);
        ctx.quadraticCurveTo(cx, cy, cx, cy - rSize);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      };

      if (data.starsDecoration) {
        // Draw starry clusters near margins
        drawSparkleStar(100, 400, 18);
        drawSparkleStar(CANVAS_WIDTH - 100, 520, 22);
        drawSparkleStar(CANVAS_WIDTH / 2 - 270, 440, 15);
        drawSparkleStar(CANVAS_WIDTH / 2 + 270, 530, 16);
      }

      // Beautiful text drawing with outer glow
      ctx.shadowColor = 'rgba(0, 0, 0, 0.85)';
      ctx.shadowBlur = isBrutalist ? 0 : 18;

      // 3A. SERMON THEME (e.g. "Persist to Prevail" or "Divine Encounter")
      const words = (data.theme || "PERSIST TO PREVAIL").toUpperCase().split(" ");
      let line1 = words.slice(0, 2).join(" ");
      let line2 = words.slice(2).join(" ");

      if (!line2 && words.length === 2) {
        line1 = words[0];
        line2 = words[1];
      }

      ctx.textAlign = textAlignment;

      // Elegant gradient for theme text
      const textGrad = ctx.createLinearGradient(0, 420, 0, 580);
      textGrad.addColorStop(0, '#ffffff');
      if (isMinimalist) {
        textGrad.addColorStop(1, '#ffffff');
      } else {
        textGrad.addColorStop(0.6, '#fef08a');
        textGrad.addColorStop(1, secondaryBg);
      }

      ctx.fillStyle = textGrad;
      const computedTitleSize = data.titleSize || 85;
      ctx.font = getHeadingFont(computedTitleSize, '900');
      
      const titleY = data.titleYOffset !== undefined ? 440 + data.titleYOffset : 440;
      const subtitleYOffsetDiff = computedTitleSize > 85 ? computedTitleSize * 0.95 : 90;
      const titleY2 = titleY + subtitleYOffsetDiff;

      if (isBrutalist) {
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 8;
        ctx.strokeText(line1, alignX, titleY);
      }
      ctx.fillText(line1, alignX, titleY);

      if (line2) {
        ctx.font = getHeadingFont(computedTitleSize * 0.85, '900');
        if (isBrutalist) {
          ctx.strokeText(line2, alignX, titleY2);
        }
        ctx.fillText(line2, alignX, titleY2);
      }

      ctx.shadowBlur = 0; // reset shadow for simple labels

      // 3B. THE SCRIPTURE OVERLAY
      const scriptureY = line2 ? titleY2 + 70 : titleY + 80;
      if (data.scripture && data.showScriptureBlock !== false) {
        ctx.fillStyle = isMinimalist ? '#ffffff' : '#fef08a';
        ctx.font = getBodyFont(22, 'bold');
        ctx.textAlign = textAlignment;
        ctx.fillText(`—  S C R I P T U R E :  ${data.scripture.toUpperCase()}  —`, alignX, scriptureY);
      }

      // 3C. TAGLINE COPY (Inspirational subtitle text)
      if (data.tagline) {
        ctx.fillStyle = '#e2e8f0';
        ctx.font = getBodyFont(24, 'normal');
        ctx.textAlign = textAlignment;
        
        // Wrap tagline into 2 lines if needed
        const wrapText = (text: string, maxChars: number) => {
          if (text.length <= maxChars) return [text];
          const wordsList = text.split(" ");
          const lines: string[] = [];
          let currentLine = "";
          wordsList.forEach(w => {
            if ((currentLine + " " + w).length <= maxChars) {
              currentLine += (currentLine ? " " : "") + w;
            } else {
              lines.push(currentLine);
              currentLine = w;
            }
          });
          if (currentLine) lines.push(currentLine);
          return lines;
        };

        const maxCharsLimit = (isEditorial || isMagazineSpread) ? 38 : (isSacredBento ? 30 : (isTriptychThree ? 38 : 55));
        const tagLines = wrapText(data.tagline, maxCharsLimit);
        tagLines.forEach((tl, index) => {
          const taglineOffset = data.taglineYOffset !== undefined ? data.taglineYOffset : 0;
          const taglineYBase = scriptureY + 45;
          let taglineY = (isEditorial || isMagazineSpread) ? taglineYBase + index * 32 + taglineOffset : taglineYBase + index * 32 + taglineOffset;
          let useAlignX = alignX;
          let useTextAlign = textAlignment;

          if (isSacredBento) {
            useAlignX = 300; // Center beautifully inside Bento Box 2
            useTextAlign = 'center';
            taglineY = 615 + index * 30 + taglineOffset;
          } else if (isTriptychThree) {
            useAlignX = CANVAS_WIDTH / 2;
            useTextAlign = 'center';
            taglineY = taglineYBase + index * 32 + taglineOffset;
          }

          ctx.save();
          ctx.textAlign = useTextAlign;
          ctx.fillText(tl, useAlignX, taglineY);
          ctx.restore();
        });
      }

      // 3D. MINISTER SECTION / FEATURING Cutout space
      const cutoutY = CANVAS_HEIGHT - 560;
      if (data.showMinisterSection !== false) {
        // If cutout is enabled, unified left-text right-photo layout across any type
        if (data.showCutout && !isMinimalist) {
          ctx.save();
          // Draw a stylized vector cutout highlight on the right/center
          let circleX = (isEditorial || isMagazineSpread) ? CANVAS_WIDTH - 210 : CANVAS_WIDTH * 0.76;
          let circleY = cutoutY + 40;

          if (isSacredBento) {
            circleX = 770; // Bento Box 3 Center
            circleY = 650;
          }
          
          // Draw high contrast outer ring for minister icon silhouette
          ctx.beginPath();
          ctx.arc(circleX, circleY, 95, 0, Math.PI * 2);
          ctx.strokeStyle = secondaryBg;
          ctx.lineWidth = 4;
          ctx.shadowBlur = 15;
          ctx.shadowColor = secondaryBg;
          ctx.stroke();
          ctx.shadowBlur = 0;

          // Inner filled circular container (representing photo crop placeholder)
          ctx.beginPath();
          ctx.arc(circleX, circleY, 90, 0, Math.PI * 2);
          ctx.fillStyle = '#0f172a';
          ctx.fill();

          // 1. Draw custom image if uploaded, else draw specified vector preset
          if (ministerImage) {
            ctx.save();
            ctx.beginPath();
            ctx.arc(circleX, circleY, 90, 0, Math.PI * 2);
            ctx.clip();
            
            // Calculate cover-aspect rendering
            const imgAspect = ministerImage.width / ministerImage.height;
            let drawW = 180;
            let drawH = 180;
            let drawX = circleX - 90;
            let drawY = circleY - 90;
            
            if (imgAspect > 1) {
              drawW = 180 * imgAspect;
              drawX = circleX - drawW / 2;
            } else {
              drawH = 180 / imgAspect;
              drawY = circleY - drawH / 2;
            }
            
            ctx.drawImage(ministerImage, drawX, drawY, drawW, drawH);
            ctx.restore();
          } else {
            // Draw vector preset fallback
            const presetStyle = data.ministerPhotoPreset || 'vector_classic';
            ctx.save();
            ctx.beginPath();
            ctx.arc(circleX, circleY, 90, 0, Math.PI * 2);
            ctx.clip();

            if (presetStyle === 'vector_bishop') {
              // Majestic Royal Bishop robe & gold cross vector
              ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
              ctx.fillRect(circleX - 90, circleY - 90, 180, 180);

              // Mitre / Bishop crown
              ctx.beginPath();
              ctx.moveTo(circleX - 22, circleY - 42);
              ctx.lineTo(circleX, circleY - 80);
              ctx.lineTo(circleX + 22, circleY - 42);
              ctx.closePath();
              ctx.fillStyle = secondaryBg;
              ctx.fill();

              // Bishop head
              ctx.beginPath();
              ctx.arc(circleX, circleY - 20, 26, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
              ctx.fill();

              // Shoulder robe with golden embroidery lines
              ctx.beginPath();
              ctx.moveTo(circleX - 70, circleY + 80);
              ctx.quadraticCurveTo(circleX - 45, circleY + 15, circleX - 25, circleY + 22);
              ctx.lineTo(circleX + 25, circleY + 22);
              ctx.quadraticCurveTo(circleX + 45, circleY + 15, circleX + 70, circleY + 80);
              ctx.closePath();
              ctx.fillStyle = '#4c1d95'; // bishop purple
              ctx.fill();
              ctx.strokeStyle = secondaryBg;
              ctx.lineWidth = 2.5;
              ctx.stroke();

              // Golden pectoral cross emblem
              ctx.lineWidth = 4;
              ctx.strokeStyle = secondaryBg;
              ctx.beginPath();
              ctx.moveTo(circleX, circleY + 32);
              ctx.lineTo(circleX, circleY + 54);
              ctx.moveTo(circleX - 8, circleY + 41);
              ctx.lineTo(circleX + 8, circleY + 41);
              ctx.stroke();

            } else if (presetStyle === 'vector_youth') {
              // Modern youth presenter with microphone
              ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
              ctx.fillRect(circleX - 90, circleY - 90, 180, 180);

              // Head
              ctx.beginPath();
              ctx.arc(circleX, circleY - 22, 28, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
              ctx.fill();

              // Headphone / headset speaker mic line
              ctx.strokeStyle = secondaryBg;
              ctx.lineWidth = 3;
              ctx.beginPath();
              ctx.arc(circleX, circleY - 22, 31, Math.PI * 0.9, Math.PI * 1.5);
              ctx.stroke();

              ctx.fillStyle = secondaryBg;
              ctx.beginPath();
              ctx.arc(circleX - 10, circleY - 14, 4, 0, Math.PI * 2);
              ctx.fill();

              // Youth jacket shoulders
              ctx.beginPath();
              ctx.moveTo(circleX - 65, circleY + 80);
              ctx.quadraticCurveTo(circleX - 50, circleY + 12, circleX - 26, circleY + 18);
              ctx.lineTo(circleX + 26, circleY + 18);
              ctx.quadraticCurveTo(circleX + 50, circleY + 12, circleX + 65, circleY + 80);
              ctx.closePath();
              ctx.fillStyle = '#0f766e'; // teal blazer
              ctx.fill();
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.5;
              ctx.stroke();

            } else if (presetStyle === 'vector_female') {
              // Elegant female speaker with flowing modern hair
              ctx.fillStyle = 'rgba(15, 23, 42, 0.6)';
              ctx.fillRect(circleX - 90, circleY - 90, 180, 180);

              // Flowing hair base
              ctx.beginPath();
              ctx.arc(circleX, circleY - 15, 34, Math.PI, 0);
              ctx.lineTo(circleX + 34, circleY + 34);
              ctx.quadraticCurveTo(circleX + 15, circleY + 10, circleX, circleY - 10);
              ctx.quadraticCurveTo(circleX - 15, circleY + 10, circleX - 34, circleY + 34);
              ctx.closePath();
              ctx.fillStyle = '#1e3a8a'; // stylish deep hair
              ctx.fill();

              // Elegant Female Face
              ctx.beginPath();
              ctx.arc(circleX, circleY - 15, 25, 0, Math.PI * 2);
              ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
              ctx.fill();

              // Shoulders gown
              ctx.beginPath();
              ctx.moveTo(circleX - 62, circleY + 80);
              ctx.quadraticCurveTo(circleX - 45, circleY + 18, circleX - 22, circleY + 22);
              ctx.lineTo(circleX + 22, circleY + 22);
              ctx.quadraticCurveTo(circleX + 45, circleY + 18, circleX + 62, circleY + 80);
              ctx.closePath();
              ctx.fillStyle = '#be185d'; // beautiful wine dress
              ctx.fill();
              ctx.strokeStyle = '#ffffff';
              ctx.lineWidth = 1.5;
              ctx.stroke();

            } else {
              // Standard professional vector silhouette (Classic)
              ctx.fillStyle = 'rgba(30, 41, 59, 0.85)';
              ctx.fillRect(circleX - 90, circleY - 90, 180, 180);

              ctx.fillStyle = 'rgba(245, 158, 11, 0.45)';
              ctx.lineWidth = 2;
              ctx.strokeStyle = '#ffffff';

              // head
              ctx.beginPath();
              ctx.arc(circleX, circleY - 20, 30, 0, Math.PI * 2);
              ctx.fill();
              ctx.stroke();

              // shoulders
              ctx.beginPath();
              ctx.moveTo(circleX - 60, circleY + 70);
              ctx.quadraticCurveTo(circleX - 50, circleY + 15, circleX - 30, circleY + 20);
              ctx.lineTo(circleX + 30, circleY + 20);
              ctx.quadraticCurveTo(circleX + 50, circleY + 15, circleX + 60, circleY + 70);
              ctx.closePath();
              ctx.fill();
              ctx.stroke();
            }

            ctx.restore();
          }

          // Camera silhouette tag overlay
          ctx.fillStyle = 'rgba(0,0,0,0.85)';
          ctx.beginPath();
          ctx.roundRect(circleX - 60, circleY + 68, 120, 26, 6);
          ctx.fill();

          ctx.fillStyle = '#ffffff';
          ctx.font = getBodyFont(11, 'bold');
          ctx.textAlign = 'center';
          ctx.fillText(ministerImage ? "PHOTO CUTOUT" : "CHOOSE PICTURE", circleX, circleY + 84);

          ctx.restore();

          // Draw Minister text details on Left side
          let textX = 120;
          let useTextAlign: CanvasTextAlign = 'left';
          
          if (isSacredBento) {
            textX = CANVAS_WIDTH / 2;
            useTextAlign = 'center';
          }
          
          ctx.save();
          ctx.textAlign = useTextAlign;
          ctx.fillStyle = secondaryBg;
          ctx.font = getBodyFont(16, 'bold');
          ctx.fillText(type === 'bible_study' ? "COUNCIL STUDY LED BY:" : type === 'sunday' ? "SUNDAY PREACHER:" : "FEATURING GUEST MINISTER:", textX, isSacredBento ? 835 : cutoutY - 10);

          ctx.fillStyle = '#ffffff';
          ctx.font = getHeadingFont(36, '900');
          ctx.fillText(data.minister || "Ven. Elochukwu Onyebuchi JP", textX, isSacredBento ? 875 : cutoutY + 30);

          // Render secondary credential lines
          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.font = getBodyFont(19, 'normal');
          
          let cred1 = "";
          let cred2 = "";
          if (data.ministerSubtitle !== undefined) {
            cred1 = data.ministerSubtitle;
          } else {
            cred1 = "Anointed Envoy & Vessel of Honor";
            if (type === 'bible_study') {
              cred1 = "Insightful Teacher & Theological Scholar";
            } else if (type === 'sunday') {
              cred1 = "Lead Pastor & Devoted Apostolic Shepherd";
            }
          }

          if (data.ministerSubtitle2 !== undefined) {
            cred2 = data.ministerSubtitle2;
          } else {
            cred2 = "Empowered for Great Deliverance & Speed";
            if (type === 'bible_study') {
              cred2 = "Unlocking divine scripture with deep clarity";
            } else if (type === 'sunday') {
              cred2 = "Gathering modern students into glorious presence";
            }
          }

          if (cred1 !== "") {
            ctx.fillText(cred1, textX, isSacredBento ? 908 : cutoutY + 65);
          }
          if (cred2 !== "") {
            ctx.fillText(cred2, textX, isSacredBento ? 938 : cutoutY + 95);
          }
          ctx.restore();

        } else {
          // Centered layout (no cutout avatar, simple, clean list of minister)
          ctx.textAlign = textAlignment;
          ctx.fillStyle = secondaryBg;
          ctx.font = getBodyFont(16, 'bold');
          ctx.fillText(type === 'bible_study' ? "COUNCIL STUDY TEACHER" : type === 'sunday' ? "PREACHER" : "SPECIAL GUEST MINISTER", alignX, cutoutY - 5);

          ctx.fillStyle = '#ffffff';
          ctx.font = getHeadingFont(38, '900');
          ctx.fillText(data.minister || "Ven. Elochukwu Onyebuchi JP", alignX, cutoutY + 38);

          ctx.fillStyle = 'rgba(255, 255, 255, 0.7)';
          ctx.font = getBodyFont(20, 'medium');

          let cred1 = "";
          if (data.ministerSubtitle !== undefined) {
            cred1 = data.ministerSubtitle;
          } else {
            if (type === 'bible_study') {
              cred1 = "Deep theological insights with scriptural references";
            } else if (type === 'sunday') {
              cred1 = "Lead Pastor & Devoted Apostolic Shepherd";
            } else {
              cred1 = "Laying foundations with apostolic authority";
            }
          }

          if (cred1 !== "") {
            ctx.fillText(cred1, alignX, cutoutY + 75);
          }
        }
      }

      ctx.textAlign = 'center'; // revert to center for rest

      // 3E. DATE BAR (Always crisp and golden!)
      const dateY = CANVAS_HEIGHT - 390;
      const datePad = 140;
      
      if (data.showScheduleBox !== false) {
        // Beautiful sleek rounded date container box
        ctx.fillStyle = 'rgba(15, 23, 42, 0.82)';
        ctx.strokeStyle = secondaryBg;
        ctx.lineWidth = 2.5;
        
        ctx.beginPath();
        if (isBrutalist) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 5;
          ctx.rect(datePad, dateY - 14, CANVAS_WIDTH - (datePad * 2), 85);
        } else {
          ctx.roundRect(datePad, dateY - 14, CANVAS_WIDTH - (datePad * 2), 85, 12);
        }
        ctx.fill();
        ctx.stroke();

        // Write Date inside Date Bar
        ctx.fillStyle = '#ffffff';
        ctx.font = getBodyFont(24, 'bold');
        ctx.fillText(`DATE: ${data.dateText.toUpperCase()}   •   TIME: ${data.timeText.toUpperCase()}`, CANVAS_WIDTH / 2, dateY + 36);

        // Venue / Coordinates underneath Date Bar
        ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
        ctx.font = getBodyFont(20, 'bold');
        ctx.fillText(`📍 VENUE: ${data.venueCode.toUpperCase()}`, CANVAS_WIDTH / 2, dateY + 115);
      }

      if (data.showCTABtnGroup !== false) {
        // 3F. CALL TO ACTION BUTTON SECTION
        const ctaY = CANVAS_HEIGHT - 180;
        const btnThick = 55;
        const btnWidth = 260;
        const btnSpacing = 30;

        // Primary Button background
        ctx.save();
        if (!isBrutalist) {
          ctx.shadowColor = 'rgba(245, 158, 11, 0.4)';
          ctx.shadowBlur = 12;
        }

        ctx.fillStyle = secondaryBg;
        ctx.beginPath();
        const pBtnX = CANVAS_WIDTH / 2 - btnWidth - (btnSpacing / 2);
        if (isBrutalist) {
          ctx.strokeStyle = '#ffffff';
          ctx.lineWidth = 4;
          ctx.rect(pBtnX, ctaY, btnWidth, btnThick);
          ctx.fill();
          ctx.stroke();
        } else {
          ctx.roundRect(pBtnX, ctaY, btnWidth, btnThick, 10);
          ctx.fill();
        }
        ctx.shadowBlur = 0; // reset

        // Primary Button text with custom symbol representation
        ctx.fillStyle = '#0f172a'; // dark text
        ctx.font = getHeadingFont(20, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText(`♥ ${data.ctaPrimary.toUpperCase()}`, pBtnX + btnWidth / 2, ctaY + 35);
        ctx.restore();

        // Secondary Button background (Outline style)
        ctx.strokeStyle = 'rgba(255,255,255,0.45)';
        ctx.lineWidth = 2;
        ctx.fillStyle = 'rgba(0, 0, 0, 0.5)';
        ctx.beginPath();
        const sBtnX = CANVAS_WIDTH / 2 + (btnSpacing / 2);
        if (isBrutalist) {
          ctx.rect(sBtnX, ctaY, btnWidth, btnThick);
        } else {
          ctx.roundRect(sBtnX, ctaY, btnWidth, btnThick, 10);
        }
        ctx.fill();
        ctx.stroke();

        // Secondary Button text
        ctx.fillStyle = '#ffffff';
        ctx.font = getHeadingFont(20, 'bold');
        ctx.textAlign = 'center';
        ctx.fillText(`↗ ${data.ctaSecondary.toUpperCase()}`, sBtnX + btnWidth / 2, ctaY + 35);
      }
    }

    // ----------------- INTEGRATED QR CODE LAYER -----------------
    if (data.showQrCode && qrImage) {
      const qrSize = data.qrCodeSize || 135;
      
      let qrX = 860;
      let qrY = CANVAS_HEIGHT - 230;
      
      const pos = data.qrCodePosition || 'bottom_right';
      if (pos === 'bottom_left') {
        qrX = 100;
        qrY = CANVAS_HEIGHT - 230;
      } else if (pos === 'center_bottom') {
        qrX = (CANVAS_WIDTH - qrSize) / 2;
        qrY = CANVAS_HEIGHT - 230;
      } else if (pos === 'top_right') {
        qrX = CANVAS_WIDTH - qrSize - 100;
        qrY = 100;
      } else {
        // bottom_right (default)
        qrX = CANVAS_WIDTH - qrSize - 100;
        qrY = CANVAS_HEIGHT - 230;
      }
      
      // Apply offset fine-tuning sliders values
      qrX += data.qrCodeXOffset || 0;
      qrY += data.qrCodeYOffset || 0;
      
      ctx.save();
      
      const padding = 12;
      const cardSize = qrSize + padding * 2;
      const cardX = qrX - padding;
      const cardY = qrY - padding;
      const extraHeight = 22; // For the text caption below
      const isBrutalist = (data.designStyle || 'centered') === 'brutalist';
      
      if (isBrutalist) {
        // Shadow card
        ctx.fillStyle = '#000000';
        ctx.fillRect(cardX + 8, cardY + 8, cardSize, cardSize + extraHeight);
        
        ctx.fillStyle = '#ffffff';
        ctx.strokeStyle = '#000000';
        ctx.lineWidth = 4;
        ctx.fillRect(cardX, cardY, cardSize, cardSize + extraHeight);
        ctx.strokeRect(cardX, cardY, cardSize, cardSize + extraHeight);
      } else {
        // Elegant rounded slate card shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.45)';
        ctx.shadowBlur = 16;
        ctx.shadowOffsetY = 6;
        
        ctx.fillStyle = '#ffffff';
        ctx.beginPath();
        ctx.roundRect(cardX, cardY, cardSize, cardSize + extraHeight, 12);
        ctx.fill();
        
        // Reset shadow for the drawing inside card
        ctx.shadowBlur = 0;
        ctx.shadowOffsetY = 0;
      }
      
      // Draw the QR Code image
      ctx.drawImage(qrImage, qrX, qrY, qrSize, qrSize);
      
      // Draw subtitle underneath inside card container
      ctx.fillStyle = '#0f172a';
      ctx.font = getBodyFont(11, 'bold');
      ctx.textAlign = 'center';
      ctx.fillText("SCAN TO REGISTER", qrX + qrSize / 2, qrY + qrSize + 14);
      
      ctx.restore();
    }

  }, [type, data, qrImage, ministerImage]);

  // Handle high quality dynamic responsive scaling in layout preview
  const responsiveStyleProps: React.CSSProperties = {
    width: '100%',
    aspectRatio: `1080/${CANVAS_HEIGHT}`,
    backgroundColor: '#020617',
    borderRadius: '12px',
    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
    border: '1px solid rgba(255, 255, 255, 0.1)',
  };

  return (
    <div className="relative group overflow-hidden rounded-xl">
      <canvas
        id="flyer-rendering-canvas"
        ref={canvasRef}
        width={CANVAS_WIDTH}
        height={CANVAS_HEIGHT}
        style={responsiveStyleProps}
        className="transition-all duration-300 group-hover:scale-[1.005]"
      />
      
      {/* Branding Stream Badge Banner Overlay inside Preview top right */}
      <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1 bg-black/80 backdrop-blur-md rounded-full border border-white/10 z-10">
        <span className={`w-2 h-2 rounded-full ${type === 'bible_study' ? 'bg-[#00FF41] animate-pulse' : 'bg-amber-400 animate-pulse'}`} />
        <span className="font-mono text-[10px] tracking-wider text-white font-medium uppercase">
          {type === 'bible_study' ? '📚 Study Creative Stream' : '✨ AI Creative Stream'}
        </span>
      </div>
    </div>
  );
};
