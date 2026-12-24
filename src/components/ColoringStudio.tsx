import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  Check,
  Download,
  Eraser,
  PaintBucket,
  Paintbrush,
  Printer,
  Rainbow,
  Redo2,
  RotateCcw,
  Save,
  Sparkles,
  Star,
  Trash2,
  Undo2,
  Wand2,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import { BRUSH_SIZES, GRADIENT_COLORS, MAGIC_RAINBOW_COLOR, SOLID_COLORS } from '../data/palette';
import { getCategoryById, getFillableRegionIds } from '../data/pages';
import {
  ActiveRipple,
  AudioSettings,
  CanvasSnapshot,
  ColoringPageDef,
  ColoringTool,
  PaletteColor,
  SavedArtwork,
  Stroke,
  StrokePoint,
} from '../types';
import { magicAudio } from '../utils/audio';
import { exportArtworkDataUrl, printArtworkDataUrl, redrawAllStrokes } from '../utils/canvasRender';
import { clearDraft, loadDraft, saveDraft } from '../utils/storage';
import { AudioControl } from './AudioControl';
import { CelebrationModal } from './CelebrationModal';
import { ColoringSvg } from './ColoringSvg';

interface SparkleParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  alpha: number;
  life: number;
  maxLife: number;
}

interface ColoringStudioProps {
  page: ColoringPageDef;
  initialArtwork?: SavedArtwork | null;
  audioSettings: AudioSettings;
  onAudioChange: (next: AudioSettings) => void;
  onBack: () => void;
  onSaveArtwork: (item: SavedArtwork) => void;
  onCompletePage: (pageId: string) => void;
  onOpenGallery: () => void;
  onPickNext: () => void;
}

const TOOLS: Array<{ id: ColoringTool; label: string; icon: React.ReactNode; activeClass: string }> = [
  {
    id: 'bucket',
    label: 'Fill',
    icon: <PaintBucket className="w-5 h-5" />,
    activeClass: 'bg-[#FF5E7E] text-white border-[#E11D48] shadow-[0_3px_0_#BE123C]',
  },
  {
    id: 'brush',
    label: 'Brush',
    icon: <Paintbrush className="w-5 h-5" />,
    activeClass: 'bg-[#3B82F6] text-white border-[#2563EB] shadow-[0_3px_0_#1D4ED8]',
  },
  {
    id: 'glitter',
    label: 'Glitter',
    icon: <Sparkles className="w-5 h-5" />,
    activeClass: 'bg-[#F59E0B] text-white border-[#D97706] shadow-[0_3px_0_#B45309]',
  },
  {
    id: 'rainbow',
    label: 'Rainbow',
    icon: <Rainbow className="w-5 h-5" />,
    activeClass: 'rainbow-swatch text-white border-[#9333EA] shadow-[0_3px_0_#6B21A8]',
  },
  {
    id: 'sparkle',
    label: 'Stars',
    icon: <Wand2 className="w-5 h-5" />,
    activeClass: 'bg-[#8B5CF6] text-white border-[#7C3AED] shadow-[0_3px_0_#5B21B6]',
  },
  {
    id: 'eraser',
    label: 'Eraser',
    icon: <Eraser className="w-5 h-5" />,
    activeClass: 'bg-[#475569] text-white border-[#334155] shadow-[0_3px_0_#1E293B]',
  },
];

const CANVAS_RES = 1200;

export function ColoringStudio({
  page,
  initialArtwork,
  audioSettings,
  onAudioChange,
  onBack,
  onSaveArtwork,
  onCompletePage,
  onOpenGallery,
  onPickNext,
}: ColoringStudioProps) {
  const category = getCategoryById(page.categoryId);
  const fillableIds = useMemo(() => getFillableRegionIds(page), [page]);

  // Resolve starting snapshot (saved artwork > auto-saved draft > blank)
  const [regionFills, setRegionFills] = useState<Record<string, string>>(() => {
    if (initialArtwork) return { ...initialArtwork.regionFills };
    const draft = loadDraft(page.id);
    return draft ? draft.regionFills : {};
  });
  const [strokes, setStrokes] = useState<Stroke[]>(() => {
    if (initialArtwork) return [...initialArtwork.strokes];
    const draft = loadDraft(page.id);
    return draft ? draft.strokes : [];
  });

  const [past, setPast] = useState<CanvasSnapshot[]>([]);
  const [future, setFuture] = useState<CanvasSnapshot[]>([]);
  const [artworkId] = useState<string>(() => initialArtwork?.id || `art_${page.id}_${Date.now()}`);

  const [tool, setTool] = useState<ColoringTool>('bucket');
  const [brushSize, setBrushSize] = useState<number>(BRUSH_SIZES[1].size);
  const [selectedColor, setSelectedColor] = useState<PaletteColor>(SOLID_COLORS[0]);
  const [customHex, setCustomHex] = useState<string>('#FF595E');
  const [zoom, setZoom] = useState<number>(1);
  const [paletteTab, setPaletteTab] = useState<'solid' | 'magic'>('solid');
  const [mobileDock, setMobileDock] = useState<'colors' | 'tools'>('colors');

  const [ripples, setRipples] = useState<ActiveRipple[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [celebrating, setCelebrating] = useState(false);
  const [celebrationPreview, setCelebrationPreview] = useState<string | null>(null);
  const [hasCelebratedOnce, setHasCelebratedOnce] = useState(false);
  const [isExporting, setIsExporting] = useState(false);

  const stageWrapRef = useRef<HTMLDivElement>(null);
  const drawCanvasRef = useRef<HTMLCanvasElement>(null);
  const fxCanvasRef = useRef<HTMLCanvasElement>(null);
  const activeStrokeRef = useRef<Stroke | null>(null);
  const particlesRef = useRef<SparkleParticle[]>([]);
  const rafRef = useRef<number | null>(null);
  const lastSoundTimeRef = useRef<number>(0);

  const filledCount = useMemo(
    () => fillableIds.filter((id) => regionFills[id] && regionFills[id] !== '#FFFFFF').length,
    [fillableIds, regionFills]
  );
  const progressPct = fillableIds.length > 0 ? Math.round((filledCount / fillableIds.length) * 100) : 0;

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2400);
  }, []);

  // Speak friendly intro when opening studio
  useEffect(() => {
    magicAudio.speak(`Let's color ${page.title}! Tap a shape to fill it, or pick a brush to paint.`);
  }, [page.title]);

  // Redraw freehand layer whenever strokes change
  useEffect(() => {
    const canvas = drawCanvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    redrawAllStrokes(ctx, strokes, CANVAS_RES);
  }, [strokes]);

  // Auto-save draft to localStorage
  useEffect(() => {
    saveDraft(page.id, { regionFills, strokes });
  }, [page.id, regionFills, strokes]);

  // Particle FX loop
  const spawnSparkles = useCallback((x: number, y: number, colorHex: string, count = 14) => {
    const palette = [colorHex, '#FEF08A', '#FFFFFF', '#FBCFE8', '#7DD3FC'];
    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.5;
      const speed = 1.6 + Math.random() * 4.4;
      particlesRef.current.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 0.8,
        size: 5 + Math.random() * 7,
        color: palette[Math.floor(Math.random() * palette.length)],
        alpha: 1,
        life: 0,
        maxLife: 24 + Math.random() * 18,
      });
    }

    if (rafRef.current !== null) return;
    const tick = () => {
      const fx = fxCanvasRef.current;
      if (!fx) {
        rafRef.current = null;
        return;
      }
      const ctx = fx.getContext('2d');
      if (!ctx) {
        rafRef.current = null;
        return;
      }
      ctx.clearRect(0, 0, 600, 600);
      const next: SparkleParticle[] = [];
      for (const p of particlesRef.current) {
        p.life += 1;
        if (p.life >= p.maxLife) continue;
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.08;
        p.alpha = 1 - p.life / p.maxLife;
        ctx.save();
        ctx.globalAlpha = p.alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.life * 0.14);
        ctx.fillStyle = p.color;
        ctx.beginPath();
        for (let k = 0; k < 8; k++) {
          const r = k % 2 === 0 ? p.size : p.size * 0.32;
          const a = (k * Math.PI) / 4;
          if (k === 0) ctx.moveTo(Math.cos(a) * r, Math.sin(a) * r);
          else ctx.lineTo(Math.cos(a) * r, Math.sin(a) * r);
        }
        ctx.closePath();
        ctx.fill();
        ctx.restore();
        next.push(p);
      }
      particlesRef.current = next;
      if (next.length > 0) {
        rafRef.current = requestAnimationFrame(tick);
      } else {
        rafRef.current = null;
      }
    };
    rafRef.current = requestAnimationFrame(tick);
  }, []);

  useEffect(() => {
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, []);

  const pushHistory = useCallback(() => {
    setPast((prev) => [...prev.slice(-39), { regionFills: { ...regionFills }, strokes: [...strokes] }]);
    setFuture([]);
  }, [regionFills, strokes]);

  const handleUndo = useCallback(() => {
    setPast((prev) => {
      if (prev.length === 0) return prev;
      const previous = prev[prev.length - 1];
      setFuture((f) => [{ regionFills: { ...regionFills }, strokes: [...strokes] }, ...f.slice(0, 39)]);
      setRegionFills(previous.regionFills);
      setStrokes(previous.strokes);
      magicAudio.playUndo();
      return prev.slice(0, -1);
    });
  }, [regionFills, strokes]);

  const handleRedo = useCallback(() => {
    setFuture((prev) => {
      if (prev.length === 0) return prev;
      const next = prev[0];
      setPast((p) => [...p.slice(-39), { regionFills: { ...regionFills }, strokes: [...strokes] }]);
      setRegionFills(next.regionFills);
      setStrokes(next.strokes);
      magicAudio.playSelectColor(3);
      return prev.slice(1);
    });
  }, [regionFills, strokes]);

  // Keyboard shortcuts for Undo / Redo
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'z') {
        e.preventDefault();
        if (e.shiftKey) handleRedo();
        else handleUndo();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [handleUndo, handleRedo]);

  // Trigger celebration when every fillable region gets colored!
  const triggerCelebration = useCallback(
    async (fillsToExport: Record<string, string>, strokesToExport: Stroke[]) => {
      onCompletePage(page.id);
      magicAudio.playCelebrate();
      magicAudio.speak(`Hooray! You finished coloring ${page.title}! Amazing job!`);
      try {
        const preview = await exportArtworkDataUrl(page, fillsToExport, strokesToExport, 600, 'image/png', 0.92);
        setCelebrationPreview(preview);
      } catch {
        setCelebrationPreview(null);
      }
      setCelebrating(true);
    },
    [onCompletePage, page]
  );

  // Convert client pointer to 600x600 SVG/canvas coords
  const getBoardCoords = (clientX: number, clientY: number): StrokePoint | null => {
    const el = stageWrapRef.current;
    if (!el) return null;
    const rect = el.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * 600;
    const y = ((clientY - rect.top) / rect.height) * 600;
    return {
      x: Math.max(0, Math.min(600, x)),
      y: Math.max(0, Math.min(600, y)),
    };
  };

  // Paint bucket / Eraser click on SVG region
  const handleRegionPointerDown = (regionId: string, e: React.PointerEvent<SVGElement>) => {
    const pt = getBoardCoords(e.clientX, e.clientY);
    if (tool === 'bucket') {
      e.stopPropagation();
      pushHistory();
      const fillValue = selectedColor.value;
      const nextFills = { ...regionFills, [regionId]: fillValue };
      setRegionFills(nextFills);

      const isMagic = selectedColor.kind !== 'solid';
      magicAudio.playBucketFill(isMagic);

      if (pt) {
        const rippleId = `rip_${Date.now()}_${Math.random()}`;
        setRipples((prev) => [
          ...prev,
          { id: rippleId, x: (pt.x / 600) * 100, y: (pt.y / 600) * 100, color: selectedColor.solidFallback },
        ]);
        window.setTimeout(() => {
          setRipples((prev) => prev.filter((r) => r.id !== rippleId));
        }, 560);
        spawnSparkles(pt.x, pt.y, selectedColor.solidFallback, isMagic ? 22 : 12);
      }

      const nextCount = fillableIds.filter((id) => nextFills[id] && nextFills[id] !== '#FFFFFF').length;
      if (nextCount === fillableIds.length && fillableIds.length > 0 && !hasCelebratedOnce) {
        setHasCelebratedOnce(true);
        window.setTimeout(() => triggerCelebration(nextFills, strokes), 380);
      }
    } else if (tool === 'eraser') {
      e.stopPropagation();
      if (regionFills[regionId] && regionFills[regionId] !== '#FFFFFF') {
        pushHistory();
        const nextFills = { ...regionFills };
        delete nextFills[regionId];
        setRegionFills(nextFills);
        magicAudio.playErase();
      }
    }
  };

  // Freehand drawing handlers (brush, glitter, rainbow, sparkle, eraser)
  const isDrawingTool = tool !== 'bucket';

  const handleCanvasPointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingTool) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    const pt = getBoardCoords(e.clientX, e.clientY);
    if (!pt) return;

    // If eraser tapped directly on a filled region, check drag distance later; first record stroke
    const newStroke: Stroke = {
      id: `stk_${Date.now()}_${Math.random()}`,
      tool: tool as Stroke['tool'],
      color: selectedColor.solidFallback,
      stops: selectedColor.kind !== 'solid' ? selectedColor.stops : undefined,
      size: tool === 'eraser' ? Math.max(22, brushSize * 1.4) : brushSize,
      points: [pt],
      seed: Math.floor(Math.random() * 100000),
    };
    activeStrokeRef.current = newStroke;

    // Draw instant first dot
    const canvas = drawCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        redrawAllStrokes(ctx, [...strokes, newStroke], CANVAS_RES);
      }
    }
    if (tool === 'glitter' || tool === 'sparkle' || tool === 'rainbow') {
      spawnSparkles(pt.x, pt.y, selectedColor.solidFallback, 6);
      magicAudio.playBrushTick(true);
    } else if (tool === 'eraser') {
      magicAudio.playErase();
    } else {
      magicAudio.playBrushTick(false);
    }
  };

  const handleCanvasPointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active) return;
    const pt = getBoardCoords(e.clientX, e.clientY);
    if (!pt) return;
    const last = active.points[active.points.length - 1];
    if (last && Math.hypot(pt.x - last.x, pt.y - last.y) < 3) return;
    active.points.push(pt);

    const canvas = drawCanvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext('2d');
      if (ctx) {
        redrawAllStrokes(ctx, [...strokes, active], CANVAS_RES);
      }
    }

    const now = performance.now();
    if (now - lastSoundTimeRef.current > 95) {
      lastSoundTimeRef.current = now;
      if (active.tool === 'glitter' || active.tool === 'sparkle' || active.tool === 'rainbow') {
        spawnSparkles(pt.x, pt.y, active.color, 3);
        magicAudio.playBrushTick(true);
      } else if (active.tool === 'eraser') {
        magicAudio.playErase();
      } else {
        magicAudio.playBrushTick(false);
      }
    }
  };

  const handleCanvasPointerUp = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const active = activeStrokeRef.current;
    if (!active) return;
    activeStrokeRef.current = null;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // Ignore if not captured
    }

    // If user simply tapped (did not drag) with Eraser, clear the region underneath too!
    if (active.tool === 'eraser' && active.points.length <= 2) {
      const canvas = drawCanvasRef.current;
      if (canvas) canvas.style.pointerEvents = 'none';
      const elBelow = document.elementFromPoint(e.clientX, e.clientY);
      if (canvas) canvas.style.pointerEvents = 'auto';
      const regId = elBelow?.getAttribute('data-region-id');
      if (regId && regionFills[regId] && regionFills[regId] !== '#FFFFFF') {
        pushHistory();
        const nextFills = { ...regionFills };
        delete nextFills[regId];
        setRegionFills(nextFills);
        magicAudio.playErase();
        return;
      }
    }

    pushHistory();
    setStrokes((prev) => [...prev, active]);
  };

  const handleClearAll = () => {
    if (Object.keys(regionFills).length === 0 && strokes.length === 0) return;
    pushHistory();
    setRegionFills({});
    setStrokes([]);
    setHasCelebratedOnce(false);
    magicAudio.playUndo();
    showToast('Page cleared! Tap Undo to bring it back.');
  };

  const handleResetConfirmed = () => {
    setPast([]);
    setFuture([]);
    setRegionFills({});
    setStrokes([]);
    setHasCelebratedOnce(false);
    clearDraft(page.id);
    setShowResetConfirm(false);
    magicAudio.playUndo();
    showToast('Picture reset to fresh outline!');
  };

  const handleSave = async (goToGallery = false) => {
    setIsExporting(true);
    try {
      const thumb = await exportArtworkDataUrl(page, regionFills, strokes, 420, 'image/jpeg', 0.85);
      const item: SavedArtwork = {
        id: artworkId,
        pageId: page.id,
        title: page.title,
        categoryId: page.categoryId,
        updatedAt: Date.now(),
        thumbnailDataUrl: thumb,
        regionFills: { ...regionFills },
        strokes: [...strokes],
        progressPct,
      };
      onSaveArtwork(item);
      magicAudio.playSelectColor(4);
      showToast('Saved to My Artwork!');
      if (goToGallery) {
        setCelebrating(false);
        onOpenGallery();
      }
    } catch {
      showToast('Could not save right now.');
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = async () => {
    setIsExporting(true);
    try {
      const png = await exportArtworkDataUrl(page, regionFills, strokes, 1200, 'image/png', 1);
      const link = document.createElement('a');
      link.download = `${page.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-magic-coloring.png`;
      link.href = png;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      magicAudio.playSelectColor(5);
      showToast('PNG downloaded!');
    } catch {
      showToast('Download failed. Please try again.');
    } finally {
      setIsExporting(false);
    }
  };

  const handlePrint = async () => {
    setIsExporting(true);
    try {
      const png = await exportArtworkDataUrl(page, regionFills, strokes, 1200, 'image/png', 1);
      printArtworkDataUrl(png, page.title);
      magicAudio.playClick();
    } catch {
      showToast('Print preview unavailable.');
    } finally {
      setIsExporting(false);
    }
  };

  const pickColor = (col: PaletteColor, idx: number) => {
    setSelectedColor(col);
    magicAudio.playSelectColor(idx);
    if (tool === 'eraser') setTool('bucket');
  };

  const handleCustomColor = (hex: string) => {
    setCustomHex(hex);
    setSelectedColor({
      id: 'custom',
      label: 'Custom',
      value: hex,
      kind: 'solid',
      previewCss: hex,
      solidFallback: hex,
    });
    if (tool === 'eraser') setTool('brush');
  };

  const renderPaletteContent = () => (
    <div className="space-y-3">
      {/* Solid vs Magic Gradients switcher */}
      <div className="grid grid-cols-2 gap-1.5 p-1 rounded-2xl bg-[#F1F5F9]">
        <button
          type="button"
          onClick={() => {
            setPaletteTab('solid');
            magicAudio.playClick();
          }}
          className={`h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            paletteTab === 'solid'
              ? 'bg-white text-[#1E293B] shadow-sm'
              : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Colors ({SOLID_COLORS.length})
        </button>
        <button
          type="button"
          onClick={() => {
            setPaletteTab('magic');
            magicAudio.playClick();
          }}
          className={`h-9 rounded-xl text-xs font-bold transition-colors cursor-pointer whitespace-nowrap ${
            paletteTab === 'magic'
              ? 'bg-white text-[#7C3AED] shadow-sm'
              : 'text-[#64748B] hover:text-[#1E293B]'
          }`}
        >
          Magic & Gradients
        </button>
      </div>

      {paletteTab === 'solid' ? (
        <div className="grid grid-cols-6 lg:grid-cols-4 gap-2">
          {SOLID_COLORS.map((col, idx) => {
            const active = selectedColor.id === col.id;
            const isWhite = col.value.toUpperCase() === '#FFFFFF';
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => pickColor(col, idx)}
                title={col.label}
                aria-label={col.label}
                className={`relative aspect-square rounded-2xl transition-transform cursor-pointer flex items-center justify-center ${
                  active
                    ? 'scale-110 ring-4 ring-[#8B5CF6] ring-offset-2 z-10'
                    : 'hover:scale-105'
                } ${isWhite ? 'border-2 border-[#CBD5E1]' : 'border-2 border-black/10'}`}
                style={{ backgroundColor: col.previewCss }}
              >
                {active && (
                  <Check
                    className={`w-4 h-4 stroke-[3] ${
                      isWhite || col.value === '#FFE66D' || col.value === '#FFF3B0' || col.value === '#FFD166' || col.value === '#FDE2CC' || col.value === '#DDD6FE' || col.value === '#BAE6FD' || col.value === '#FFC2D4'
                        ? 'text-[#1E293B]'
                        : 'text-white drop-shadow-sm'
                    }`}
                  />
                )}
              </button>
            );
          })}

          {/* Custom Color Wheel */}
          <label
            className={`relative aspect-square rounded-2xl border-2 border-dashed border-[#94A3B8] flex items-center justify-center cursor-pointer overflow-hidden hover:scale-105 transition-transform ${
              selectedColor.id === 'custom' ? 'scale-110 ring-4 ring-[#8B5CF6] ring-offset-2' : ''
            }`}
            title="Pick any custom color"
            style={{
              background:
                selectedColor.id === 'custom'
                  ? customHex
                  : 'conic-gradient(#FF595E, #FFCA3A, #8AC926, #4CC9F0, #A855F7, #FF595E)',
            }}
          >
            <input
              type="color"
              value={customHex}
              onChange={(e) => handleCustomColor(e.target.value)}
              className="opacity-0 absolute inset-0 w-full h-full cursor-pointer"
              aria-label="Custom color picker"
            />
            <span className="bg-white/90 text-[#1E293B] text-[10px] font-bold rounded-full px-1.5 py-0.5 pointer-events-none shadow-sm">
              +
            </span>
          </label>
        </div>
      ) : (
        <div className="space-y-2.5">
          {/* Magic Rainbow Featured Button */}
          <button
            type="button"
            onClick={() => pickColor(MAGIC_RAINBOW_COLOR, 5)}
            className={`w-full h-12 rounded-2xl animate-rainbow-shift font-display font-bold text-white text-sm flex items-center justify-center gap-2 cursor-pointer shadow-md border-2 transition-transform ${
              selectedColor.id === MAGIC_RAINBOW_COLOR.id
                ? 'scale-[1.02] ring-4 ring-[#8B5CF6] ring-offset-2 border-white'
                : 'border-white/70 hover:scale-[1.01]'
            }`}
            style={{ backgroundImage: MAGIC_RAINBOW_COLOR.previewCss }}
          >
            <Rainbow className="w-5 h-5" />
            Magic Rainbow Fill
          </button>

          {/* Gradient swatches */}
          <div className="grid grid-cols-2 gap-2">
            {GRADIENT_COLORS.map((grad, idx) => {
              const active = selectedColor.id === grad.id;
              return (
                <button
                  key={grad.id}
                  type="button"
                  onClick={() => pickColor(grad, idx)}
                  className={`h-14 rounded-2xl p-2 flex items-end justify-between text-left cursor-pointer border-2 transition-transform ${
                    active
                      ? 'scale-[1.03] ring-4 ring-[#8B5CF6] ring-offset-2 border-white'
                      : 'border-black/10 hover:scale-[1.02]'
                  }`}
                  style={{ background: grad.previewCss }}
                >
                  <span className="text-[11px] font-bold text-white drop-shadow-[0_1px_2px_rgba(0,0,0,0.65)] leading-tight">
                    {grad.label}
                  </span>
                  {active && <Check className="w-4 h-4 text-white stroke-[3] shrink-0 drop-shadow-sm" />}
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="h-[100dvh] w-full flex flex-col bg-[#FFFDF8] overflow-hidden select-none">
      {/* Top Studio Header */}
      <header className="shrink-0 flex items-center justify-between gap-2 px-3 sm:px-5 h-16 bg-white border-b-2 border-[#EDE9FE] z-30">
        {/* Left: Back + Title + Progress */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => {
              magicAudio.playClick();
              onBack();
            }}
            className="tactile-btn inline-flex items-center gap-1.5 h-10 px-3 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
            aria-label="Back to pictures"
          >
            <ArrowLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Back</span>
          </button>

          <div className="min-w-0 hidden sm:block">
            <h1 className="font-display text-lg font-bold text-[#1E293B] truncate leading-tight">
              {page.title}
            </h1>
            <div className="flex items-center gap-2 text-xs font-semibold text-[#64748B]">
              <span>{category?.shortTitle}</span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums text-[#7C3AED]">
                {filledCount}/{fillableIds.length} filled
              </span>
            </div>
          </div>
        </div>

        {/* Center: Undo / Redo / Zoom / Clear / Reset */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={handleUndo}
            disabled={past.length === 0}
            className="tactile-btn h-10 w-10 sm:w-auto sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-[#E2E8F0] text-[#334155] font-semibold text-xs disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed shrink-0"
            title="Undo"
            aria-label="Undo"
          >
            <Undo2 className="w-4 h-4" />
            <span className="hidden xl:inline">Undo</span>
          </button>

          <button
            type="button"
            onClick={handleRedo}
            disabled={future.length === 0}
            className="tactile-btn h-10 w-10 sm:w-auto sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-[#E2E8F0] text-[#334155] font-semibold text-xs disabled:opacity-35 cursor-pointer disabled:cursor-not-allowed shrink-0"
            title="Redo"
            aria-label="Redo"
          >
            <Redo2 className="w-4 h-4" />
            <span className="hidden xl:inline">Redo</span>
          </button>

          <div className="hidden md:flex items-center gap-1 pl-1">
            <button
              type="button"
              onClick={() => {
                setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)));
                magicAudio.playClick();
              }}
              className="tactile-btn h-10 w-10 inline-flex items-center justify-center rounded-2xl bg-white border-2 border-[#E2E8F0] text-[#334155] cursor-pointer"
              title="Zoom Out"
              aria-label="Zoom out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom(1);
                magicAudio.playClick();
              }}
              className="h-10 px-2 rounded-xl text-xs font-bold text-[#475569] tabular-nums hover:bg-[#F1F5F9] cursor-pointer whitespace-nowrap"
              title="Reset zoom"
            >
              {Math.round(zoom * 100)}%
            </button>
            <button
              type="button"
              onClick={() => {
                setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)));
                magicAudio.playClick();
              }}
              className="tactile-btn h-10 w-10 inline-flex items-center justify-center rounded-2xl bg-white border-2 border-[#E2E8F0] text-[#334155] cursor-pointer"
              title="Zoom In"
              aria-label="Zoom in"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={handleClearAll}
            className="tactile-btn h-10 w-10 sm:w-auto sm:px-3 inline-flex items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-[#FECDD3] text-[#E11D48] font-semibold text-xs hover:bg-[#FFF1F2] cursor-pointer shrink-0"
            title="Clear All"
            aria-label="Clear all"
          >
            <Trash2 className="w-4 h-4" />
            <span className="hidden xl:inline">Clear</span>
          </button>

          <button
            type="button"
            onClick={() => {
              setShowResetConfirm(true);
              magicAudio.playClick();
            }}
            className="tactile-btn hidden sm:inline-flex h-10 px-3 items-center justify-center gap-1.5 rounded-2xl bg-white border-2 border-[#E2E8F0] text-[#475569] font-semibold text-xs hover:bg-[#F8FAFC] cursor-pointer shrink-0"
            title="Reset Picture"
            aria-label="Reset picture"
          >
            <RotateCcw className="w-4 h-4" />
            <span className="hidden xl:inline">Reset</span>
          </button>
        </div>

        {/* Right: Sound, Save, Download, Print */}
        <div className="flex items-center gap-1.5 shrink-0">
          <AudioControl settings={audioSettings} onChange={onAudioChange} compact />

          <button
            type="button"
            onClick={handlePrint}
            disabled={isExporting}
            className="tactile-btn hidden md:inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-white border-2 border-[#E2E8F0] shadow-[0_3px_0_#CBD5E1] text-[#334155] hover:bg-[#F8FAFC] cursor-pointer"
            title="Print picture"
            aria-label="Print picture"
          >
            <Printer className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleDownload}
            disabled={isExporting}
            className="tactile-btn inline-flex h-10 px-3 items-center justify-center gap-1.5 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-display font-semibold text-sm shadow-[0_3px_0_#1D4ED8] cursor-pointer whitespace-nowrap"
            title="Download PNG"
          >
            <Download className="w-4 h-4" />
            <span className="hidden lg:inline">PNG</span>
          </button>

          <button
            type="button"
            onClick={() => handleSave(false)}
            disabled={isExporting}
            className="tactile-btn inline-flex h-10 px-3.5 items-center justify-center gap-1.5 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-semibold text-sm shadow-[0_3px_0_#047857] cursor-pointer whitespace-nowrap"
            title="Save to My Artwork"
          >
            <Save className="w-4 h-4" />
            <span className="hidden sm:inline">Save</span>
          </button>
        </div>
      </header>

      {/* Main Studio Body */}
      <div className="flex-1 flex flex-col lg:flex-row min-h-0 overflow-hidden">
        {/* Desktop Left Tool Dock */}
        <aside className="hidden lg:flex flex-col w-40 shrink-0 bg-white border-r-2 border-[#EDE9FE] p-3.5 gap-4 overflow-y-auto nice-scroll">
          <div>
            <div className="text-xs font-bold text-[#64748B] mb-2 px-1">Magic Tools</div>
            <div className="grid grid-cols-1 gap-2">
              {TOOLS.map((t) => {
                const active = tool === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setTool(t.id);
                      magicAudio.playClick();
                    }}
                    className={`tactile-btn flex items-center gap-2.5 h-12 px-3 rounded-2xl font-display font-semibold text-sm border-2 cursor-pointer whitespace-nowrap ${
                      active
                        ? t.activeClass
                        : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                    }`}
                  >
                    {t.icon}
                    <span>{t.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="pt-3 border-t border-[#F1F5F9]">
            <div className="text-xs font-bold text-[#64748B] mb-2 px-1">Brush Size</div>
            <div className="grid grid-cols-2 gap-2">
              {BRUSH_SIZES.map((bs) => {
                const active = brushSize === bs.size;
                return (
                  <button
                    key={bs.id}
                    type="button"
                    onClick={() => {
                      setBrushSize(bs.size);
                      magicAudio.playClick();
                    }}
                    className={`h-11 rounded-2xl flex items-center justify-center border-2 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#EDE9FE] border-[#8B5CF6]'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:bg-[#F1F5F9]'
                    }`}
                    title={bs.label}
                    aria-label={`${bs.label} brush`}
                  >
                    <span
                      className="rounded-full bg-[#1E293B]"
                      style={{
                        width: Math.min(26, Math.max(8, bs.size * 0.65)),
                        height: Math.min(26, Math.max(8, bs.size * 0.65)),
                      }}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Celebrate Preview button when 100% colored */}
          <div className="mt-auto pt-3 border-t border-[#F1F5F9]">
            <div className="flex items-center justify-between text-xs font-bold text-[#475569] mb-1.5">
              <span>Progress</span>
              <span className="tabular-nums text-[#7C3AED]">{progressPct}%</span>
            </div>
            <div className="h-3 w-full rounded-full bg-[#EDE9FE] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-300"
                style={{
                  width: `${progressPct}%`,
                  background: 'linear-gradient(90deg, #FF5E7E, #FFCA3A, #10B981)',
                }}
              />
            </div>
            {progressPct === 100 && (
              <button
                type="button"
                onClick={() => triggerCelebration(regionFills, strokes)}
                className="tactile-btn mt-2.5 w-full h-10 rounded-2xl bg-[#FACC15] text-[#713F12] font-display font-bold text-xs flex items-center justify-center gap-1 shadow-[0_3px_0_#CA8A04] cursor-pointer"
              >
                <Star className="w-4 h-4 fill-[#713F12]" />
                Celebrate!
              </button>
            )}
          </div>
        </aside>

        {/* Center Interactive Coloring Stage */}
        <main className="flex-1 min-h-0 studio-mat overflow-auto flex p-3 sm:p-6 relative">
          {/* Active Color Indicator Chip (compact non-intrusive helper on mobile) */}
          <div className="fixed sm:absolute top-[74px] sm:top-3 left-3 z-20 flex items-center gap-2 bg-white/95 backdrop-blur-sm border-2 border-[#E2E8F0] rounded-2xl px-2.5 py-1.5 shadow-sm pointer-events-none">
            <span
              className="w-5 h-5 rounded-full border border-black/15 shrink-0"
              style={{ background: tool === 'eraser' ? '#F8FAFC' : selectedColor.previewCss }}
            />
            <span className="text-xs font-bold text-[#334155] whitespace-nowrap">
              {tool === 'eraser' ? 'Eraser' : selectedColor.label}
            </span>
          </div>

          {/* Mobile progress pill */}
          <div className="lg:hidden fixed sm:absolute top-[74px] sm:top-3 right-3 z-20 bg-white/95 backdrop-blur-sm border-2 border-[#E2E8F0] rounded-2xl px-2.5 py-1.5 shadow-sm text-xs font-bold text-[#7C3AED] tabular-nums pointer-events-none">
            {progressPct}%
          </div>

          {/* Hybrid SVG + Freehand Canvas Drawing Board */}
          <div
            ref={stageWrapRef}
            className="m-auto relative aspect-square bg-white rounded-[28px] shadow-[0_18px_48px_rgba(30,27,75,0.16)] border-4 border-white overflow-hidden touch-none shrink-0"
            style={{
              width: `min(calc(${zoom} * 660px), calc(${zoom} * 100%))`,
              maxWidth: `${zoom * 720}px`,
              minWidth: `${zoom * 260}px`,
              transition: 'width 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }}
          >
            {/* Layer 1: Closed SVG Fill Regions */}
            <ColoringSvg
              page={page}
              regionFills={regionFills}
              mode="fills"
              interactive={tool === 'bucket' || tool === 'eraser'}
              onRegionPointerDown={handleRegionPointerDown}
              className="absolute inset-0 w-full h-full"
            />

            {/* Layer 2: Freehand Brush / Glitter / Rainbow / Sparkle / Eraser Canvas */}
            <canvas
              ref={drawCanvasRef}
              width={CANVAS_RES}
              height={CANVAS_RES}
              onPointerDown={handleCanvasPointerDown}
              onPointerMove={handleCanvasPointerMove}
              onPointerUp={handleCanvasPointerUp}
              onPointerCancel={handleCanvasPointerUp}
              className={`absolute inset-0 w-full h-full ${
                isDrawingTool ? 'pointer-events-auto cursor-crosshair' : 'pointer-events-none'
              }`}
            />

            {/* Layer 3: Crisp Black Storybook Outlines Always On Top */}
            <ColoringSvg
              page={page}
              mode="outlines"
              outlineWidth={4.5}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />

            {/* Layer 4: Magic Color Fill Ripples */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden">
              {ripples.map((r) => (
                <span
                  key={r.id}
                  className="animate-ripple absolute rounded-full border-4"
                  style={{
                    left: `${r.x}%`,
                    top: `${r.y}%`,
                    width: 84,
                    height: 84,
                    borderColor: r.color,
                    backgroundColor: `${r.color}33`,
                  }}
                />
              ))}
            </div>

            {/* Layer 5: Floating Sparkle Particles */}
            <canvas
              ref={fxCanvasRef}
              width={600}
              height={600}
              className="absolute inset-0 w-full h-full pointer-events-none"
            />
          </div>

          {/* Toast Feedback */}
          {toast && (
            <div className="fixed bottom-24 lg:bottom-6 left-1/2 -translate-x-1/2 z-40 px-4 py-2.5 rounded-2xl bg-[#1E293B] text-white font-display font-semibold text-sm shadow-xl animate-pop-in whitespace-nowrap">
              {toast}
            </div>
          )}
        </main>

        {/* Desktop Right Color Palette Panel */}
        <aside className="hidden lg:flex flex-col w-64 shrink-0 bg-white border-l-2 border-[#EDE9FE] p-4 overflow-y-auto nice-scroll">
          <div className="font-display text-sm font-bold text-[#1E293B] mb-2">
            Pick a Color
          </div>
          {renderPaletteContent()}
        </aside>

        {/* Mobile / Tablet Bottom Dock */}
        <div className="lg:hidden shrink-0 bg-white border-t-2 border-[#EDE9FE] px-3 pt-2 pb-3 max-h-[34vh] overflow-y-auto nice-scroll z-30">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <div className="flex items-center gap-1 p-1 rounded-2xl bg-[#F1F5F9]">
              <button
                type="button"
                onClick={() => setMobileDock('colors')}
                className={`px-3.5 h-8 rounded-xl text-xs font-bold cursor-pointer ${
                  mobileDock === 'colors' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#64748B]'
                }`}
              >
                Colors
              </button>
              <button
                type="button"
                onClick={() => setMobileDock('tools')}
                className={`px-3.5 h-8 rounded-xl text-xs font-bold cursor-pointer ${
                  mobileDock === 'tools' ? 'bg-white text-[#1E293B] shadow-sm' : 'text-[#64748B]'
                }`}
              >
                Tools & Size
              </button>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setZoom((z) => Math.max(0.75, +(z - 0.25).toFixed(2)))}
                className="h-8 w-8 rounded-xl border border-[#E2E8F0] inline-flex items-center justify-center text-[#334155]"
                aria-label="Zoom out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => Math.min(2.5, +(z + 0.25).toFixed(2)))}
                className="h-8 w-8 rounded-xl border border-[#E2E8F0] inline-flex items-center justify-center text-[#334155]"
                aria-label="Zoom in"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="h-8 w-8 rounded-xl border border-[#E2E8F0] inline-flex items-center justify-center text-[#334155]"
                aria-label="Print"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          {mobileDock === 'colors' ? (
            renderPaletteContent()
          ) : (
            <div className="space-y-3">
              <div className="grid grid-cols-6 gap-2">
                {TOOLS.map((t) => {
                  const active = tool === t.id;
                  return (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTool(t.id);
                        magicAudio.playClick();
                      }}
                      className={`tactile-btn h-14 rounded-2xl flex flex-col items-center justify-center gap-1 border-2 text-[10px] font-bold cursor-pointer ${
                        active ? t.activeClass : 'bg-[#F8FAFC] text-[#334155] border-[#E2E8F0]'
                      }`}
                    >
                      {t.icon}
                      <span>{t.label}</span>
                    </button>
                  );
                })}
              </div>
              <div className="flex items-center gap-2">
                <span className="text-xs font-bold text-[#64748B] shrink-0">Size:</span>
                {BRUSH_SIZES.map((bs) => {
                  const active = brushSize === bs.size;
                  return (
                    <button
                      key={bs.id}
                      type="button"
                      onClick={() => setBrushSize(bs.size)}
                      className={`flex-1 h-10 rounded-xl flex items-center justify-center border-2 cursor-pointer ${
                        active ? 'bg-[#EDE9FE] border-[#8B5CF6]' : 'bg-[#F8FAFC] border-[#E2E8F0]'
                      }`}
                      aria-label={bs.label}
                    >
                      <span
                        className="rounded-full bg-[#1E293B]"
                        style={{
                          width: Math.min(22, Math.max(8, bs.size * 0.55)),
                          height: Math.min(22, Math.max(8, bs.size * 0.55)),
                        }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Inline Reset Confirmation Modal */}
      {showResetConfirm && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B4B]/40 backdrop-blur-sm">
          <div className="w-full max-w-sm rounded-3xl bg-white border-2 border-[#E2E8F0] shadow-2xl p-6 text-center animate-pop-in">
            <h3 className="font-display text-2xl font-bold text-[#1E293B]">Start Fresh?</h3>
            <p className="text-sm font-semibold text-[#64748B] mt-2">
              This will erase all colors and strokes on this picture so you can start over.
            </p>
            <div className="flex items-center gap-3 mt-5">
              <button
                type="button"
                onClick={() => setShowResetConfirm(false)}
                className="flex-1 h-11 rounded-2xl bg-[#F1F5F9] text-[#334155] font-semibold text-sm cursor-pointer"
              >
                Keep Drawing
              </button>
              <button
                type="button"
                onClick={handleResetConfirmed}
                className="flex-1 h-11 rounded-2xl bg-[#FF5E7E] text-white font-display font-semibold text-sm shadow-[0_3px_0_#BE123C] cursor-pointer"
              >
                Reset Page
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Celebration Stars & Confetti Modal */}
      {celebrating && (
        <CelebrationModal
          title={page.title}
          previewUrl={celebrationPreview}
          onKeepColoring={() => setCelebrating(false)}
          onSaveAndGallery={() => handleSave(true)}
          onDownload={handleDownload}
          onPickNext={() => {
            setCelebrating(false);
            onPickNext();
          }}
        />
      )}
    </div>
  );
}
