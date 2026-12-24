import { Download, PaintBucket, Paintbrush, Rainbow, Sparkles, Volume2, X } from 'lucide-react';
import { magicAudio } from '../utils/audio';

interface HowToPlayModalProps {
  onClose: () => void;
}

const STEPS = [
  {
    icon: <PaintBucket className="w-6 h-6 text-[#FF5E7E]" />,
    bg: '#FFF1F2',
    title: '1. Tap to Fill',
    body: 'Choose the Fill bucket and tap inside any shape to fill it cleanly without leaking outside the lines.',
  },
  {
    icon: <Paintbrush className="w-6 h-6 text-[#3B82F6]" />,
    bg: '#EFF6FF',
    title: '2. Paint with Brushes',
    body: 'Use Brush, Glitter, Rainbow, or Magic Stars to draw freely. The black outlines always stay crisp on top!',
  },
  {
    icon: <Rainbow className="w-6 h-6 text-[#8B5CF6]" />,
    bg: '#F5F3FF',
    title: '3. Try Magic Colors',
    body: 'Open the Magic & Gradients tab for glowing sunset fades and shimmering rainbow fills.',
  },
  {
    icon: <Sparkles className="w-6 h-6 text-[#F59E0B]" />,
    bg: '#FFFBEB',
    title: '4. Fill Everything to Celebrate',
    body: 'When every part of your picture is colored, stars and confetti pop to celebrate your masterpiece!',
  },
  {
    icon: <Download className="w-6 h-6 text-[#10B981]" />,
    bg: '#ECFDF5',
    title: '5. Save, Download & Print',
    body: 'Save pictures to My Artwork to finish later, download a PNG, or print your coloring creation.',
  },
];

export function HowToPlayModal({ onClose }: HowToPlayModalProps) {
  const handleReadAloud = () => {
    magicAudio.speak(
      'Welcome to Magic Coloring! Step 1: Pick a color and tap inside a shape to fill it. Step 2: Use the brush, glitter, rainbow, or star wand to paint freely. Step 3: Fill every shape for a fun confetti surprise! Save or download your artwork anytime.'
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#1E1B4B]/45 backdrop-blur-sm">
      <div className="w-full max-w-lg rounded-[32px] bg-white border-4 border-[#EDE9FE] shadow-[0_24px_60px_rgba(30,27,75,0.24)] p-6 max-h-[90vh] overflow-y-auto nice-scroll animate-pop-in">
        <div className="flex items-center justify-between gap-3 mb-4">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#1E293B]">
            How to Play
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 rounded-2xl bg-[#F1F5F9] hover:bg-[#E2E8F0] inline-flex items-center justify-center text-[#334155] cursor-pointer"
            aria-label="Close how to play"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {STEPS.map((s) => (
            <div
              key={s.title}
              className="flex items-start gap-3.5 p-3.5 rounded-2xl"
              style={{ backgroundColor: s.bg }}
            >
              <div className="w-11 h-11 rounded-2xl bg-white shadow-sm flex items-center justify-center shrink-0">
                {s.icon}
              </div>
              <div>
                <h3 className="font-display font-bold text-base text-[#1E293B]">{s.title}</h3>
                <p className="text-sm font-semibold text-[#475569] leading-snug mt-0.5">{s.body}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-5 flex items-center gap-3">
          <button
            type="button"
            onClick={handleReadAloud}
            className="tactile-btn inline-flex items-center justify-center gap-2 h-12 px-4 rounded-2xl bg-[#EDE9FE] text-[#6D28D9] font-display font-semibold text-sm cursor-pointer"
          >
            <Volume2 className="w-4 h-4" />
            Read Aloud
          </button>
          <button
            type="button"
            onClick={onClose}
            className="tactile-btn flex-1 h-12 rounded-2xl bg-[#FF5E7E] hover:bg-[#F43F5E] text-white font-display font-bold text-base shadow-[0_4px_0_#BE123C] cursor-pointer"
          >
            Got It!
          </button>
        </div>
      </div>
    </div>
  );
}
