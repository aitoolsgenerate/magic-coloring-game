import { useState } from 'react';
import { HelpCircle, Image as ImageIcon, Palette, Play, Search, Sparkles, Star, Wand2 } from 'lucide-react';
import { CATEGORIES, COLORING_PAGES, getPageById } from '../data/pages';
import { AudioSettings, ColoringPageDef } from '../types';
import { magicAudio } from '../utils/audio';
import { generateCustomPage, searchColoringPages } from '../utils/shapeGenerator';
import { loadDraft } from '../utils/storage';
import { AudioControl } from './AudioControl';
import { ColoringSvg } from './ColoringSvg';

interface HomeScreenProps {
  audioSettings: AudioSettings;
  onAudioChange: (next: AudioSettings) => void;
  onPlayNow: () => void;
  onOpenGallery: () => void;
  onOpenHowToPlay: () => void;
  onQuickStartPage: (page: ColoringPageDef) => void;
  galleryCount: number;
  completedCount: number;
}

const FEATURED_IDS = ['abc-a', 'count-5', 'shape-star', 'fruit-apple'];

export function HomeScreen({
  audioSettings,
  onAudioChange,
  onPlayNow,
  onOpenGallery,
  onOpenHowToPlay,
  onQuickStartPage,
  galleryCount,
  completedCount,
}: HomeScreenProps) {
  const [quickQuery, setQuickQuery] = useState('');
  const featuredPages = FEATURED_IDS.map((id) => getPageById(id)).filter(
    (p): p is ColoringPageDef => Boolean(p)
  );

  const handleQuickDraw = (e: React.FormEvent) => {
    e.preventDefault();
    const q = quickQuery.trim();
    if (!q) return;
    const matches = searchColoringPages(COLORING_PAGES, q);
    if (matches.length > 0) {
      magicAudio.playSelectColor(3);
      onQuickStartPage(matches[0]);
    } else {
      const custom = generateCustomPage(q);
      magicAudio.playSelectColor(4);
      onQuickStartPage(custom);
    }
  };

  return (
    <div className="min-h-[100dvh] relative overflow-x-hidden flex flex-col bg-[#F0F7FF]">
      {/* Storybook Watercolor Background */}
      <div
        className="fixed inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{ backgroundImage: 'url("/src/assets/images/magic_home_hero_bg_1798110337789.jpg")' }}
        aria-hidden="true"
      />
      <div
        className="fixed inset-0 bg-gradient-to-b from-white/25 via-white/35 to-white/70 pointer-events-none"
        aria-hidden="true"
      />

      {/* Animated floating stars & sparkles */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <Star className="animate-twinkle absolute top-20 left-[12%] w-7 h-7 text-[#F59E0B] fill-[#FDE047] drop-shadow-sm" />
        <Star
          className="animate-twinkle absolute top-32 right-[14%] w-8 h-8 text-[#EC4899] fill-[#F9A8D4] drop-shadow-sm"
          style={{ animationDelay: '0.8s' }}
        />
        <Sparkles
          className="animate-twinkle absolute bottom-40 left-[8%] w-8 h-8 text-[#8B5CF6]"
          style={{ animationDelay: '1.5s' }}
        />
        <Star
          className="animate-twinkle absolute bottom-48 right-[9%] w-6 h-6 text-[#06B6D4] fill-[#67E8F9]"
          style={{ animationDelay: '2.1s' }}
        />
      </div>

      {/* Top Bar */}
      <header className="relative z-20 flex items-center justify-between gap-4 px-5 sm:px-8 h-20 max-w-7xl w-full mx-auto">
        <div className="flex items-center gap-2.5 whitespace-nowrap shrink-0">
          <div className="w-10 h-10 rounded-2xl rainbow-swatch flex items-center justify-center shadow-[0_4px_0_rgba(0,0,0,0.12)] border-2 border-white">
            <Palette className="w-5 h-5 text-white drop-shadow-sm" />
          </div>
          <span className="font-display text-xl font-bold text-[#1E293B] tracking-tight">
            Magic Coloring
          </span>
        </div>

        <nav className="flex items-center gap-2.5 sm:gap-3">
          <AudioControl settings={audioSettings} onChange={onAudioChange} />
          <button
            type="button"
            onClick={() => {
              magicAudio.playClick();
              onOpenHowToPlay();
            }}
            className="tactile-btn hidden sm:inline-flex items-center gap-2 h-11 px-4 rounded-2xl bg-white border-2 border-[#E2E8F0] shadow-[0_3px_0_#CBD5E1] text-[#334155] font-semibold text-sm cursor-pointer whitespace-nowrap"
          >
            <HelpCircle className="w-4 h-4 text-[#0EA5E9]" />
            <span>How to Play</span>
          </button>
        </nav>
      </header>

      {/* Hero Section */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-4 sm:px-8 pt-2 pb-12 max-w-6xl w-full mx-auto">
        <div className="w-full flex flex-col lg:flex-row items-center justify-center gap-8 lg:gap-10">
          {/* Left Floating Mascot: Painter Bunny */}
          <div className="hidden lg:block animate-float-slow shrink-0">
            <div className="w-48 h-48 rounded-[36px] border-[6px] border-white shadow-[0_18px_40px_rgba(30,41,59,0.16)] overflow-hidden bg-[#FEF9E7] -rotate-3">
              <img
                src="/src/assets/images/magic_mascot_bunny_1798110337262.jpg"
                alt="Cute bunny painter holding a rainbow brush"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Center Logo & Actions */}
          <div className="text-center max-w-xl">
            {/* Playful Logo */}
            <h1 className="font-display text-5xl sm:text-6xl lg:text-[66px] font-bold leading-[1.03] tracking-tight drop-shadow-[0_4px_0_rgba(255,255,255,0.95)] [text-wrap:balance]">
              <span className="text-[#FF5E7E]">M</span>
              <span className="text-[#FF9F1C]">a</span>
              <span className="text-[#EAB308]">g</span>
              <span className="text-[#10B981]">i</span>
              <span className="text-[#3B82F6]">c</span>
              <span className="text-[#1E293B]"> </span>
              <span className="text-[#8B5CF6]">Coloring</span>
              <span className="block text-[#1E293B] text-3xl sm:text-4xl mt-1">
                Studio for Kids
              </span>
            </h1>

            <p className="mt-4 text-base sm:text-lg font-bold text-[#334155] leading-relaxed max-w-md mx-auto">
              Color {COLORING_PAGES.length} pictures: ABC (A–Z), Counting (1–20), Shapes, Animals, Fruits, Vegetables, Birds & Flowers!
            </p>

            {/* Primary CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <button
                type="button"
                onClick={() => {
                  magicAudio.playSelectColor(4);
                  onPlayNow();
                }}
                className="tactile-btn w-full sm:w-auto inline-flex items-center justify-center gap-2.5 h-15 px-9 rounded-[24px] bg-[#FF5E7E] hover:bg-[#F43F5E] text-white font-display font-bold text-2xl shadow-[0_7px_0_#BE123C,0_14px_28px_rgba(244,63,94,0.3)] border-2 border-[#FDA4AF] cursor-pointer whitespace-nowrap"
              >
                <Play className="w-6 h-6 fill-white" />
                Play Now
              </button>

              <button
                type="button"
                onClick={() => {
                  magicAudio.playClick();
                  onOpenGallery();
                }}
                className="tactile-btn w-full sm:w-auto inline-flex items-center justify-center gap-2 h-15 px-7 rounded-[24px] bg-white hover:bg-[#F8FAFC] text-[#1E293B] font-display font-bold text-xl border-2 border-[#CBD5E1] shadow-[0_7px_0_#CBD5E1] cursor-pointer whitespace-nowrap"
              >
                <ImageIcon className="w-5 h-5 text-[#8B5CF6]" />
                My Artwork
              </button>
            </div>

            {/* Instant Type-Any-Shape Search Bar */}
            <form onSubmit={handleQuickDraw} className="mt-5 flex items-center gap-2 max-w-md mx-auto">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-[#8B5CF6] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  type="text"
                  value={quickQuery}
                  onChange={(e) => setQuickQuery(e.target.value)}
                  placeholder="Type shape, A–Z, 1–20 or name..."
                  className="w-full h-12 pl-10 pr-3 rounded-2xl bg-white/95 border-2 border-[#DDD6FE] focus:border-[#8B5CF6] focus:outline-none text-sm font-bold text-[#1E293B] placeholder:text-[#94A3B8] shadow-sm"
                  aria-label="Type any shape name to draw"
                />
              </div>
              <button
                type="submit"
                className="tactile-btn h-12 px-4 rounded-2xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white font-display font-bold text-sm shadow-[0_4px_0_#5B21B6] cursor-pointer whitespace-nowrap inline-flex items-center gap-1.5"
              >
                <Wand2 className="w-4 h-4" />
                Draw
              </button>
            </form>

            <div className="mt-5 flex items-center justify-center gap-3 text-sm font-bold text-[#475569]">
              <span>{CATEGORIES.length} Themes</span>
              <span aria-hidden="true">·</span>
              <span>{COLORING_PAGES.length} Pictures</span>
              {completedCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#D97706] tabular-nums">{completedCount} Colored</span>
                </>
              )}
              {galleryCount > 0 && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="text-[#7C3AED] tabular-nums">{galleryCount} Saved</span>
                </>
              )}
            </div>

            {/* Mobile How to Play link */}
            <button
              type="button"
              onClick={() => {
                magicAudio.playClick();
                onOpenHowToPlay();
              }}
              className="sm:hidden mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#0284C7] underline underline-offset-4 cursor-pointer"
            >
              <HelpCircle className="w-4 h-4" />
              How to Play
            </button>
          </div>

          {/* Right Floating Mascot: Rainbow Unicorn */}
          <div className="hidden lg:block animate-float-reverse shrink-0">
            <div className="w-48 h-48 rounded-[36px] border-[6px] border-white shadow-[0_18px_40px_rgba(30,41,59,0.16)] overflow-hidden bg-[#F3E8FF] rotate-3">
              <img
                src="/src/assets/images/magic_mascot_unicorn_1798110339694.jpg"
                alt="Happy baby unicorn with pastel rainbow mane"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Starter Pictures Quick Row */}
        <section className="mt-11 w-full">
          <div className="flex items-center justify-between mb-3.5 px-1">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E293B]">
              Start Coloring Right Away
            </h2>
            <button
              type="button"
              onClick={() => {
                magicAudio.playClick();
                onPlayNow();
              }}
              className="font-display font-semibold text-sm text-[#7C3AED] hover:text-[#5B21B6] cursor-pointer whitespace-nowrap"
            >
              See all {COLORING_PAGES.length} pictures →
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {featuredPages.map((page) => {
              const draft = loadDraft(page.id);
              return (
                <button
                  key={page.id}
                  type="button"
                  onClick={() => {
                    magicAudio.playSelectColor(1);
                    onQuickStartPage(page);
                  }}
                  className="tactile-btn group rounded-[26px] bg-white border-2 border-[#E2E8F0] shadow-[0_6px_0_#CBD5E1] hover:border-[#8B5CF6] hover:shadow-[0_6px_0_#C4B5FD] p-3 text-left cursor-pointer"
                >
                  <div className="aspect-square rounded-2xl bg-[#FFFDF8] border border-[#F1F5F9] overflow-hidden p-1.5 group-hover:scale-[1.03] transition-transform">
                    <ColoringSvg
                      page={page}
                      regionFills={draft?.regionFills}
                      outlineWidth={5.5}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="mt-2.5 px-1 flex items-center justify-between gap-2">
                    <span className="font-display font-bold text-sm sm:text-base text-[#1E293B] truncate">
                      {page.title}
                    </span>
                    <span className="text-xs font-bold text-[#64748B] shrink-0">
                      {page.difficulty}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
}
