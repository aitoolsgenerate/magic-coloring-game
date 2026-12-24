import { AudioSettings, CanvasSnapshot, SavedArtwork } from '../types';

const GALLERY_KEY = 'magic_coloring_gallery_v1';
const DRAFT_PREFIX = 'magic_coloring_draft_v1_';
const AUDIO_KEY = 'magic_coloring_audio_v1';
const COMPLETED_KEY = 'magic_coloring_completed_v1';

export function loadAudioSettings(): AudioSettings {
  try {
    const raw = localStorage.getItem(AUDIO_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        musicOn: Boolean(parsed.musicOn),
        sfxOn: parsed.sfxOn !== false,
        voiceOn: Boolean(parsed.voiceOn),
        volume: typeof parsed.volume === 'number' ? parsed.volume : 0.65,
      };
    }
  } catch {
    // Ignore storage read errors
  }
  return { musicOn: false, sfxOn: true, voiceOn: false, volume: 0.65 };
}

export function saveAudioSettings(settings: AudioSettings): void {
  try {
    localStorage.setItem(AUDIO_KEY, JSON.stringify(settings));
  } catch {
    // Ignore storage write errors
  }
}

export function loadCompletedIds(): string[] {
  try {
    const raw = localStorage.getItem(COMPLETED_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function markPageCompleted(pageId: string): string[] {
  const current = new Set(loadCompletedIds());
  current.add(pageId);
  const arr = Array.from(current);
  try {
    localStorage.setItem(COMPLETED_KEY, JSON.stringify(arr));
  } catch {
    // Ignore
  }
  return arr;
}

export function saveDraft(pageId: string, snapshot: CanvasSnapshot): void {
  try {
    localStorage.setItem(DRAFT_PREFIX + pageId, JSON.stringify(snapshot));
  } catch {
    // Storage quota full — silently keep in memory
  }
}

export function loadDraft(pageId: string): CanvasSnapshot | null {
  try {
    const raw = localStorage.getItem(DRAFT_PREFIX + pageId);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    return {
      regionFills: parsed.regionFills || {},
      strokes: Array.isArray(parsed.strokes) ? parsed.strokes : [],
    };
  } catch {
    return null;
  }
}

export function clearDraft(pageId: string): void {
  try {
    localStorage.removeItem(DRAFT_PREFIX + pageId);
  } catch {
    // Ignore
  }
}

export function loadGallery(): SavedArtwork[] {
  try {
    const raw = localStorage.getItem(GALLERY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveArtworkToGallery(item: SavedArtwork): SavedArtwork[] {
  const existing = loadGallery();
  const idx = existing.findIndex((x) => x.id === item.id);
  const next =
    idx >= 0
      ? [item, ...existing.filter((x) => x.id !== item.id)]
      : [item, ...existing];
  // Cap at 24 artworks so thumbnails stay safely inside localStorage quota
  const trimmed = next.slice(0, 24);
  try {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(trimmed));
  } catch {
    // Try dropping oldest thumbnail if near quota
    try {
      const reduced = trimmed.slice(0, Math.max(1, trimmed.length - 4));
      localStorage.setItem(GALLERY_KEY, JSON.stringify(reduced));
      return reduced;
    } catch {
      return existing;
    }
  }
  return trimmed;
}

export function deleteArtworkFromGallery(id: string): SavedArtwork[] {
  const next = loadGallery().filter((item) => item.id !== id);
  try {
    localStorage.setItem(GALLERY_KEY, JSON.stringify(next));
  } catch {
    // Ignore
  }
  return next;
}
