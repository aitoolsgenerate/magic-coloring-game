import { useMemo } from 'react';
import { Download, Heart, Palette, Sparkles, Star } from 'lucide-react';

interface CelebrationModalProps {
  title: string;
  previewUrl: string | null;
  onKeepColoring: () => void;
  onSaveAndGallery: () => void;
  onDownload: () => void;
  onPickNext: () => void;
}

const CONFETTI_COLORS = ['#FF595E', '#FFCA3A', '#8AC926', '#4CC9F0', '#A855F7', '#FF85B3'];

export function CelebrationModal({
  title,
  previewUrl,
  onKeepColoring,
  onSaveAndGallery,
  onDownload,
  onPickNext,
}: CelebrationModalProps) {
  const confetti = useMemo(
    () =>
      Array.from({ length: 42 }, (_, i) => ({
        id: i,
        left: `${(i * 2.4 + (i % 5) * 1.1) % 100}%`,
        color: CONFETTI_COLORS[i % CONFETTI_COLORS.length],
        size: 8 + (i % 4) * 4,
        delay: `${(i % 10) * 0.18}s`,
        duration: `${2.6 + (i % 5) * 0.45}s`,
        isStar: i % 3 === 0,
      })),
    []
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B4B]/45 backdrop-blur-sm">
      {/* Confetti rain */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {confetti.map((piece) => (
          <div
            key={piece.id}
            className="animate-confetti absolute top-0"
            style={
              {
                left: piece.left,
                '--confetti-delay': piece.delay,
                '--confetti-duration': piece.duration,
              } as React.CSSProperties
            }
          >
            {piece.isStar ? (
              <Star
                className="drop-shadow-sm"
                style={{ width: piece.size + 4, height: piece.size + 4, color: piece.color, fill: piece.color }}
              />
            ) : (
              <span
                className="block rounded-sm"
                style={{ width: piece.size, height: piece.size * 0.65, backgroundColor: piece.color }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Modal card */}
      <div className="relative z-10 w-full max-w-md rounded-[32px] bg-white border-4 border-[#FDE047] shadow-[0_24px_60px_rgba(30,27,75,0.28)] p-6 sm:p-7 text-center animate-pop-in">
        <div className="inline-flex items-center justify-center gap-2 mb-2 text-[#F59E0B]">
          <Star className="w-7 h-7 fill-[#FACC15] text-[#F59E0B]" />
          <Sparkles className="w-8 h-8 text-[#A855F7]" />
          <Star className="w-7 h-7 fill-[#FACC15] text-[#F59E0B]" />
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E293B] leading-tight">
          Amazing Artwork!
        </h2>
        <p className="text-[#475569] font-semibold mt-1 text-base">
          You finished coloring {title}!
        </p>

        {previewUrl && (
          <div className="mt-4 mx-auto w-48 h-48 rounded-2xl border-4 border-[#EDE9FE] overflow-hidden bg-white shadow-md">
            <img src={previewUrl} alt={title} className="w-full h-full object-contain" />
          </div>
        )}

        <div className="grid grid-cols-2 gap-3 mt-5">
          <button
            type="button"
            onClick={onDownload}
            className="tactile-btn inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-[#3B82F6] hover:bg-[#2563EB] text-white font-display font-semibold text-base shadow-[0_4px_0_#1D4ED8] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download PNG
          </button>
          <button
            type="button"
            onClick={onSaveAndGallery}
            className="tactile-btn inline-flex items-center justify-center gap-2 h-12 rounded-2xl bg-[#FF5E7E] hover:bg-[#F43F5E] text-white font-display font-semibold text-base shadow-[0_4px_0_#BE123C] cursor-pointer"
          >
            <Heart className="w-4 h-4 fill-white" />
            Save Artwork
          </button>
        </div>

        <div className="flex items-center justify-center gap-3 mt-3">
          <button
            type="button"
            onClick={onKeepColoring}
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1.5 h-11 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-semibold text-sm cursor-pointer"
          >
            <Palette className="w-4 h-4" />
            Keep Coloring
          </button>
          <button
            type="button"
            onClick={onPickNext}
            className="tactile-btn flex-1 inline-flex items-center justify-center gap-1.5 h-11 rounded-2xl bg-[#10B981] hover:bg-[#059669] text-white font-display font-semibold text-sm shadow-[0_3px_0_#047857] cursor-pointer"
          >
            New Picture
          </button>
        </div>
      </div>
    </div>
  );
}
