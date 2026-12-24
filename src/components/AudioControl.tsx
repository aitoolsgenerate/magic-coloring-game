import { useEffect, useRef, useState } from 'react';
import { MessageSquare, Music, Volume2, VolumeX, Sparkles } from 'lucide-react';
import { AudioSettings } from '../types';
import { magicAudio } from '../utils/audio';

interface AudioControlProps {
  settings: AudioSettings;
  onChange: (next: AudioSettings) => void;
  compact?: boolean;
}

export function AudioControl({ settings, onChange, compact = false }: AudioControlProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (ev: MouseEvent) => {
      if (wrapRef.current && !wrapRef.current.contains(ev.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    return () => document.removeEventListener('mousedown', onDocClick);
  }, [open]);

  const isMuted = !settings.musicOn && !settings.sfxOn && !settings.voiceOn;

  const update = (partial: Partial<AudioSettings>) => {
    const next = { ...settings, ...partial };
    onChange(next);
    if (partial.voiceOn === true) {
      magicAudio.speak('Voice helper is on! Have fun coloring!');
    } else if (partial.sfxOn === true) {
      magicAudio.playSelectColor(2);
    }
  };

  return (
    <div className="relative" ref={wrapRef}>
      <button
        type="button"
        onClick={() => {
          setOpen((v) => !v);
          magicAudio.playClick();
        }}
        className={`tactile-btn inline-flex items-center gap-2 rounded-2xl bg-white border-2 border-[#E2E8F0] shadow-[0_3px_0_#CBD5E1] text-[#1E293B] font-semibold cursor-pointer whitespace-nowrap shrink-0 hover:bg-[#F8FAFC] ${
          compact ? 'h-10 px-3 text-sm' : 'h-11 px-4 text-sm'
        }`}
        aria-label="Sound and music settings"
      >
        {isMuted ? (
          <VolumeX className="w-4 h-4 text-[#94A3B8]" />
        ) : (
          <Volume2 className="w-4 h-4 text-[#8B5CF6]" />
        )}
        {!compact && <span>Sound</span>}
      </button>

      {open && (
        <div className="absolute right-0 mt-2.5 w-64 rounded-3xl bg-white border-2 border-[#E2E8F0] shadow-[0_14px_34px_rgba(30,41,59,0.16)] p-4 z-50 animate-pop-in">
          <div className="font-display text-base font-bold text-[#1E293B] mb-3">
            Sound & Voice
          </div>

          <div className="space-y-2.5">
            <button
              type="button"
              onClick={() => update({ musicOn: !settings.musicOn })}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-semibold text-sm transition-colors cursor-pointer ${
                settings.musicOn
                  ? 'bg-[#EDE9FE] text-[#6D28D9] border-2 border-[#C4B5FD]'
                  : 'bg-[#F8FAFC] text-[#64748B] border-2 border-[#E2E8F0]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Music className="w-4 h-4" />
                Music
              </span>
              <span className="font-bold">{settings.musicOn ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => update({ sfxOn: !settings.sfxOn })}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-semibold text-sm transition-colors cursor-pointer ${
                settings.sfxOn
                  ? 'bg-[#FEF3C7] text-[#B45309] border-2 border-[#FCD34D]'
                  : 'bg-[#F8FAFC] text-[#64748B] border-2 border-[#E2E8F0]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <Sparkles className="w-4 h-4" />
                Sound Effects
              </span>
              <span className="font-bold">{settings.sfxOn ? 'On' : 'Off'}</span>
            </button>

            <button
              type="button"
              onClick={() => update({ voiceOn: !settings.voiceOn })}
              className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl font-semibold text-sm transition-colors cursor-pointer ${
                settings.voiceOn
                  ? 'bg-[#DCFCE7] text-[#15803D] border-2 border-[#86EFAC]'
                  : 'bg-[#F8FAFC] text-[#64748B] border-2 border-[#E2E8F0]'
              }`}
            >
              <span className="inline-flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                Friendly Voice
              </span>
              <span className="font-bold">{settings.voiceOn ? 'On' : 'Off'}</span>
            </button>
          </div>

          <div className="mt-4 pt-3 border-t border-[#F1F5F9]">
            <div className="flex items-center justify-between text-xs font-bold text-[#64748B] mb-1.5">
              <span>Volume</span>
              <span className="tabular-nums">{Math.round(settings.volume * 100)}%</span>
            </div>
            <input
              type="range"
              min={0}
              max={1}
              step={0.05}
              value={settings.volume}
              onChange={(e) => update({ volume: parseFloat(e.target.value) })}
              className="w-full accent-[#8B5CF6] cursor-pointer h-2 rounded-lg"
              aria-label="Master volume"
            />
          </div>
        </div>
      )}
    </div>
  );
}
