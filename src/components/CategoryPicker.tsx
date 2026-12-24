import { useMemo, useState } from 'react';
import {
  Apple,
  ArrowLeft,
  Bird,
  Car,
  Carrot,
  Cat,
  Crown,
  Fish,
  Flower,
  Flower2,
  Hash,
  Image as ImageIcon,
  Search,
  Shapes,
  Smile,
  Sparkles,
  Star,
  Type,
  Wand2,
  X,
} from 'lucide-react';
import { CATEGORIES, COLORING_PAGES } from '../data/pages';
import { AudioSettings, CategoryId, ColoringPageDef } from '../types';
import { magicAudio } from '../utils/audio';
import { generateCustomPage, searchColoringPages } from '../utils/shapeGenerator';
import { loadDraft } from '../utils/storage';
import { AudioControl } from './AudioControl';
import { ColoringSvg } from './ColoringSvg';

interface CategoryPickerProps {
  audioSettings: AudioSettings;
  onAudioChange: (next: AudioSettings) => void;
  completedIds: string[];
  onBackHome: () => void;
  onOpenGallery: () => void;
  onSelectPage: (page: ColoringPageDef) => void;
}

function renderCatIcon(iconName: string, className = 'w-5 h-5') {
  switch (iconName) {
    case 'Cat':
      return <Cat className={className} />;
    case 'Apple':
      return <Apple className={className} />;
    case 'Carrot':
      return <Carrot className={className} />;
    case 'Bird':
      return <Bird className={className} />;
    case 'Flower':
      return <Flower className={className} />;
    case 'Type':
      return <Type className={className} />;
    case 'Hash':
      return <Hash className={className} />;
    case 'Shapes':
      return <Shapes className={className} />;
    case 'Crown':
      return <Crown className={className} />;
    case 'Car':
      return <Car className={className} />;
    case 'Flower2':
      return <Flower2 className={className} />;
    case 'Fish':
      return <Fish className={className} />;
    case 'Sparkles':
      return <Sparkles className={className} />;
    case 'Smile':
      return <Smile className={className} />;
    case 'Wand2':
      return <Wand2 className={className} />;
    default:
      return <Sparkles className={className} />;
  }
}

export function CategoryPicker({
  audioSettings,
  onAudioChange,
  completedIds,
  onBackHome,
  onOpenGallery,
  onSelectPage,
}: CategoryPickerProps) {
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategoryId>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const trimmedQuery = searchQuery.trim();

  const visiblePages = useMemo(() => {
    const base =
      selectedCategory === 'all' || trimmedQuery
        ? COLORING_PAGES
        : COLORING_PAGES.filter((p) => p.categoryId === selectedCategory);
    return trimmedQuery ? searchColoringPages(base, trimmedQuery) : base;
  }, [selectedCategory, trimmedQuery]);

  const customPreviewPage = useMemo(() => {
    if (!trimmedQuery) return null;
    return generateCustomPage(trimmedQuery);
  }, [trimmedQuery]);

  const activeCategoryDef =
    selectedCategory === 'all' || trimmedQuery
      ? null
      : CATEGORIES.find((c) => c.id === selectedCategory) || null;

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!trimmedQuery) return;
    if (visiblePages.length > 0 && visiblePages[0].title.toLowerCase().includes(trimmedQuery.toLowerCase())) {
      magicAudio.playSelectColor(3);
      onSelectPage(visiblePages[0]);
      return;
    }
    if (customPreviewPage) {
      magicAudio.playSelectColor(4);
      onSelectPage(customPreviewPage);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#FFFDF8] flex flex-col">
      {/* Top Bar */}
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
              Choose a Picture
            </h1>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={() => {
                magicAudio.playClick();
                onOpenGallery();
              }}
              className="tactile-btn inline-flex items-center gap-1.5 h-10 px-3.5 rounded-2xl bg-[#F5F3FF] border-2 border-[#DDD6FE] text-[#6D28D9] font-semibold text-sm cursor-pointer whitespace-nowrap"
            >
              <ImageIcon className="w-4 h-4" />
              <span className="hidden sm:inline">My Artwork</span>
            </button>
            <AudioControl settings={audioSettings} onChange={onAudioChange} compact />
          </div>
        </div>
      </header>

      <main className="max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 flex-1">
        {/* Search Any Shape, Letter, Number or Name */}
        <form onSubmit={handleSearchSubmit} className="mb-5">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-5 h-5 text-[#8B5CF6] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Type any shape, letter, number or name (Star, A, 5, Rocket, Apple, Ali)..."
                className="w-full h-13 pl-12 pr-11 rounded-2xl bg-white border-2 border-[#DDD6FE] focus:border-[#8B5CF6] focus:outline-none text-[#1E293B] font-bold text-sm sm:text-base placeholder:text-[#94A3B8] shadow-sm"
                aria-label="Search or create any shape"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 w-7 h-7 rounded-full bg-[#F1F5F9] hover:bg-[#E2E8F0] inline-flex items-center justify-center text-[#475569] cursor-pointer"
                  aria-label="Clear search"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="tactile-btn h-13 px-6 rounded-2xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-display font-bold text-base shadow-[0_4px_0_#5B21B6] cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-2"
            >
              <Wand2 className="w-4 h-4" />
              <span>Find & Draw</span>
            </button>
          </div>
        </form>

        {/* All Theme Category Cards */}
        <section aria-label="Coloring categories">
          <div className="flex flex-wrap items-center gap-2 sm:gap-2.5">
            <button
              type="button"
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
                magicAudio.playClick();
              }}
              className={`tactile-btn inline-flex items-center gap-2 h-11 px-4 rounded-2xl font-display font-semibold text-sm border-2 cursor-pointer whitespace-nowrap ${
                selectedCategory === 'all' && !trimmedQuery
                  ? 'bg-[#1E293B] text-white border-[#1E293B] shadow-[0_3px_0_#0F172A]'
                  : 'bg-white text-[#334155] border-[#E2E8F0] hover:bg-[#F8FAFC]'
              }`}
            >
              All ({COLORING_PAGES.length})
            </button>

            {CATEGORIES.map((cat, idx) => {
              const active = selectedCategory === cat.id && !trimmedQuery;
              const count = COLORING_PAGES.filter((p) => p.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat.id);
                    setSearchQuery('');
                    magicAudio.playSelectColor(idx);
                    magicAudio.speak(cat.title);
                  }}
                  className={`tactile-btn inline-flex items-center gap-2 h-11 px-4 rounded-2xl font-display font-semibold text-sm border-2 cursor-pointer whitespace-nowrap transition-colors ${
                    active ? 'text-white shadow-[0_4px_0_rgba(0,0,0,0.18)]' : 'bg-white text-[#334155] hover:opacity-95'
                  }`}
                  style={
                    active
                      ? { backgroundColor: cat.accent, borderColor: cat.accent }
                      : { backgroundColor: cat.softBg, borderColor: cat.border }
                  }
                >
                  <span style={{ color: active ? '#FFFFFF' : cat.accent }}>
                    {renderCatIcon(cat.iconName, 'w-4 h-4')}
                  </span>
                  <span>{cat.shortTitle}</span>
                  <span className={`text-xs ${active ? 'text-white/90' : 'text-[#64748B]'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Active Category Header */}
        <div className="mt-6 mb-4 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E293B]">
              {trimmedQuery
                ? `Results for "${trimmedQuery}"`
                : activeCategoryDef
                  ? activeCategoryDef.title
                  : 'All Coloring Pages'}
            </h2>
            <p className="text-sm font-semibold text-[#64748B] mt-0.5">
              {trimmedQuery
                ? 'Tap any picture below — or tap the Magic Create card to draw your own shape or word!'
                : activeCategoryDef
                  ? activeCategoryDef.description
                  : 'Pick ABC letters (A–Z), Counting (1–20), Shapes, Animals, Fruits, Vegetables, Birds, Flowers, and more!'}
            </p>
          </div>
          <div className="text-sm font-bold text-[#64748B] tabular-nums shrink-0">
            {visiblePages.length} pictures
          </div>
        </div>

        {/* Pictures Grid + Instant Magic Create Card when searching */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5 pb-10">
          {customPreviewPage && (
            <button
              type="button"
              onClick={() => {
                magicAudio.playSelectColor(5);
                onSelectPage(customPreviewPage);
              }}
              className="tactile-btn group rounded-[26px] bg-gradient-to-br from-[#F5F3FF] to-[#FFF1F2] border-2 border-[#C084FC] shadow-[0_6px_0_#A855F7] p-3 text-left cursor-pointer flex flex-col"
            >
              <div className="relative aspect-square w-full rounded-2xl bg-white border-2 border-[#DDD6FE] overflow-hidden p-1.5 group-hover:scale-[1.02] transition-transform">
                <ColoringSvg page={customPreviewPage} outlineWidth={5.5} className="w-full h-full" />
                <span className="absolute top-2 left-2 px-2 py-0.5 rounded-full bg-[#8B5CF6] text-white text-[11px] font-bold shadow-sm">
                  Draw This!
                </span>
              </div>
              <div className="mt-3 px-1">
                <div className="font-display font-bold text-base text-[#5B21B6] truncate">
                  {customPreviewPage.title}
                </div>
                <div className="mt-0.5 text-xs font-bold text-[#7C3AED]">
                  Instant custom outline
                </div>
              </div>
            </button>
          )}

          {visiblePages.map((page) => {
            const cat = CATEGORIES.find((c) => c.id === page.categoryId);
            const draft = loadDraft(page.id);
            const isCompleted = completedIds.includes(page.id);
            const hasProgress = draft && (Object.keys(draft.regionFills).length > 0 || draft.strokes.length > 0);
            return (
              <button
                key={page.id}
                type="button"
                onClick={() => {
                  magicAudio.playSelectColor(2);
                  onSelectPage(page);
                }}
                className="tactile-btn group rounded-[26px] bg-white border-2 border-[#E2E8F0] shadow-[0_6px_0_#E2E8F0] hover:border-[#8B5CF6] hover:shadow-[0_6px_0_#C4B5FD] p-3 text-left cursor-pointer flex flex-col"
              >
                <div className="relative aspect-square w-full rounded-2xl bg-[#FFFDF8] border border-[#F1F5F9] overflow-hidden p-1.5 group-hover:scale-[1.02] transition-transform">
                  <ColoringSvg
                    page={page}
                    regionFills={draft?.regionFills}
                    outlineWidth={5.5}
                    className="w-full h-full"
                  />
                  {isCompleted && (
                    <span
                      className="absolute top-2 right-2 w-8 h-8 rounded-full bg-[#FACC15] border-2 border-white shadow-md flex items-center justify-center"
                      title="Completed"
                    >
                      <Star className="w-4 h-4 fill-[#713F12] text-[#713F12]" />
                    </span>
                  )}
                </div>

                <div className="mt-3 px-1">
                  <div className="font-display font-bold text-base text-[#1E293B] truncate">
                    {page.title}
                  </div>
                  <div className="mt-0.5 flex items-center gap-1.5 text-xs font-semibold text-[#64748B]">
                    <span>{cat?.shortTitle}</span>
                    <span aria-hidden="true">·</span>
                    <span>{page.difficulty}</span>
                    {hasProgress && !isCompleted && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="text-[#7C3AED]">Started</span>
                      </>
                    )}
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}
