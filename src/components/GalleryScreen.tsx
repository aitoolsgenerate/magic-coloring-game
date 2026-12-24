import { ArrowLeft, Download, Palette, Paintbrush, Printer, Trash2 } from 'lucide-react';
import { getCategoryById, getPageById } from '../data/pages';
import { AudioSettings, SavedArtwork } from '../types';
import { magicAudio } from '../utils/audio';
import { exportArtworkDataUrl, printArtworkDataUrl } from '../utils/canvasRender';
import { AudioControl } from './AudioControl';

interface GalleryScreenProps {
  artworks: SavedArtwork[];
  audioSettings: AudioSettings;
  onAudioChange: (next: AudioSettings) => void;
  onBackHome: () => void;
  onStartNew: () => void;
  onEditArtwork: (art: SavedArtwork) => void;
  onDeleteArtwork: (id: string) => void;
}

export function GalleryScreen({
  artworks,
  audioSettings,
  onAudioChange,
  onBackHome,
  onStartNew,
  onEditArtwork,
  onDeleteArtwork,
}: GalleryScreenProps) {
  const handleDownload = async (art: SavedArtwork) => {
    const page = getPageById(art.pageId);
    if (!page) return;
    magicAudio.playClick();
    const png = await exportArtworkDataUrl(page, art.regionFills, art.strokes, 1200, 'image/png', 1);
    const link = document.createElement('a');
    link.download = `${art.title.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-artwork.png`;
    link.href = png;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handlePrint = async (art: SavedArtwork) => {
    const page = getPageById(art.pageId);
    if (!page) return;
    magicAudio.playClick();
    const png = await exportArtworkDataUrl(page, art.regionFills, art.strokes, 1200, 'image/png', 1);
    printArtworkDataUrl(png, art.title);
  };

  return (
    <div className="min-h-[100dvh] bg-[#FFFDF8] flex flex-col">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b-2 border-[#EDE9FE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => {
                magicAudio.playClick();
                onBackHome();
              }}
              className="tactile-btn inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] text-[#334155] font-semibold text-sm cursor-pointer whitespace-nowrap shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Home</span>
            </button>
            <h1 className="font-display text-xl sm:text-2xl font-bold text-[#1E293B] truncate">
              My Artwork Gallery
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                magicAudio.playClick();
                onStartNew();
              }}
              className="tactile-btn inline-flex items-center gap-1.5 h-10 px-4 rounded-2xl bg-[#FF5E7E] hover:bg-[#F43F5E] text-white font-display font-semibold text-sm shadow-[0_3px_0_#BE123C] cursor-pointer whitespace-nowrap"
            >
              <Palette className="w-4 h-4" />
              <span>New Picture</span>
            </button>
            <AudioControl settings={audioSettings} onChange={onAudioChange} compact />
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-8 flex-1">
        {artworks.length === 0 ? (
          <div className="max-w-md mx-auto text-center py-16 px-6 rounded-[32px] bg-white border-2 border-[#EDE9FE] shadow-[0_12px_32px_rgba(30,41,59,0.06)]">
            <div className="w-20 h-20 mx-auto rounded-3xl bg-[#F5F3FF] border-2 border-[#DDD6FE] flex items-center justify-center mb-4">
              <Paintbrush className="w-10 h-10 text-[#8B5CF6]" />
            </div>
            <h2 className="font-display text-2xl font-bold text-[#1E293B]">
              No Saved Pictures Yet
            </h2>
            <p className="text-sm font-semibold text-[#64748B] mt-2 leading-relaxed">
              Color a picture in the studio and tap Save to hang it right here in your gallery!
            </p>
            <button
              type="button"
              onClick={() => {
                magicAudio.playSelectColor(4);
                onStartNew();
              }}
              className="tactile-btn mt-6 inline-flex items-center justify-center gap-2 h-13 px-7 rounded-2xl bg-[#FF5E7E] hover:bg-[#F43F5E] text-white font-display font-bold text-lg shadow-[0_5px_0_#BE123C] cursor-pointer"
            >
              <Palette className="w-5 h-5" />
              Start Coloring
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {artworks.map((art) => {
              const cat = getCategoryById(art.categoryId);
              const dateStr = new Date(art.updatedAt).toLocaleDateString(undefined, {
                month: 'short',
                day: 'numeric',
              });
              return (
                <article
                  key={art.id}
                  className="rounded-[26px] bg-white border-2 border-[#E2E8F0] shadow-[0_8px_0_#E2E8F0] p-3.5 flex flex-col"
                >
                  <button
                    type="button"
                    onClick={() => {
                      magicAudio.playSelectColor(1);
                      onEditArtwork(art);
                    }}
                    className="aspect-square w-full rounded-2xl bg-[#FFFDF8] border border-[#F1F5F9] overflow-hidden cursor-pointer group"
                    title="Continue coloring"
                  >
                    <img
                      src={art.thumbnailDataUrl}
                      alt={art.title}
                      className="w-full h-full object-contain group-hover:scale-105 transition-transform"
                    />
                  </button>

                  <div className="mt-3 px-1">
                    <h2 className="font-display text-lg font-bold text-[#1E293B] truncate">
                      {art.title}
                    </h2>
                    <div className="flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                      <span>{cat?.shortTitle || 'Art'}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{art.progressPct}% colored</span>
                      <span aria-hidden="true">·</span>
                      <span>{dateStr}</span>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => {
                        magicAudio.playSelectColor(2);
                        onEditArtwork(art);
                      }}
                      className="tactile-btn flex-1 h-10 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-display font-semibold text-sm cursor-pointer shadow-[0_3px_0_#5B21B6]"
                    >
                      Edit
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownload(art)}
                      className="tactile-btn h-10 w-10 rounded-xl bg-[#EFF6FF] text-[#2563EB] hover:bg-[#DBEAFE] inline-flex items-center justify-center cursor-pointer"
                      title="Download PNG"
                      aria-label={`Download ${art.title}`}
                    >
                      <Download className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handlePrint(art)}
                      className="tactile-btn h-10 w-10 rounded-xl bg-[#F8FAFC] text-[#475569] hover:bg-[#E2E8F0] inline-flex items-center justify-center cursor-pointer"
                      title="Print artwork"
                      aria-label={`Print ${art.title}`}
                    >
                      <Printer className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        magicAudio.playUndo();
                        onDeleteArtwork(art.id);
                      }}
                      className="tactile-btn h-10 w-10 rounded-xl bg-[#FFF1F2] text-[#E11D48] hover:bg-[#FFE4E6] inline-flex items-center justify-center cursor-pointer"
                      title="Delete artwork"
                      aria-label={`Delete ${art.title}`}
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
