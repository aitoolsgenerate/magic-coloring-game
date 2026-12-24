import { useEffect, useState } from 'react';
import { CategoryPicker } from './components/CategoryPicker';
import { ColoringStudio } from './components/ColoringStudio';
import { GalleryScreen } from './components/GalleryScreen';
import { HomeScreen } from './components/HomeScreen';
import { HowToPlayModal } from './components/HowToPlayModal';
import { getPageById, registerCustomPage } from './data/pages';
import { AudioSettings, ColoringPageDef, SavedArtwork, ScreenView } from './types';
import { magicAudio } from './utils/audio';
import {
  deleteArtworkFromGallery,
  loadAudioSettings,
  loadCompletedIds,
  loadGallery,
  markPageCompleted,
  saveArtworkToGallery,
  saveAudioSettings,
} from './utils/storage';

export default function App() {
  const [view, setView] = useState<ScreenView>('home');
  const [activePage, setActivePage] = useState<ColoringPageDef | null>(null);
  const [editingArtwork, setEditingArtwork] = useState<SavedArtwork | null>(null);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const [gallery, setGallery] = useState<SavedArtwork[]>(() => loadGallery());
  const [completedIds, setCompletedIds] = useState<string[]>(() => loadCompletedIds());
  const [audioSettings, setAudioSettings] = useState<AudioSettings>(() => loadAudioSettings());

  useEffect(() => {
    magicAudio.updateSettings(audioSettings);
    saveAudioSettings(audioSettings);
  }, [audioSettings]);

  const openPageInStudio = (page: ColoringPageDef, artwork: SavedArtwork | null = null) => {
    if (page.id.startsWith('custom-')) {
      registerCustomPage(page);
    }
    setActivePage(page);
    setEditingArtwork(artwork);
    setView('studio');
  };

  const handleSaveArtwork = (item: SavedArtwork) => {
    const updated = saveArtworkToGallery(item);
    setGallery(updated);
  };

  const handleDeleteArtwork = (id: string) => {
    const updated = deleteArtworkFromGallery(id);
    setGallery(updated);
  };

  const handleCompletePage = (pageId: string) => {
    const updated = markPageCompleted(pageId);
    setCompletedIds(updated);
  };

  const handleEditArtwork = (art: SavedArtwork) => {
    const page = getPageById(art.pageId);
    if (!page) return;
    openPageInStudio(page, art);
  };

  return (
    <>
      {view === 'home' && (
        <HomeScreen
          audioSettings={audioSettings}
          onAudioChange={setAudioSettings}
          onPlayNow={() => setView('categories')}
          onOpenGallery={() => setView('gallery')}
          onOpenHowToPlay={() => setShowHowToPlay(true)}
          onQuickStartPage={(page) => openPageInStudio(page, null)}
          galleryCount={gallery.length}
          completedCount={completedIds.length}
        />
      )}

      {view === 'categories' && (
        <CategoryPicker
          audioSettings={audioSettings}
          onAudioChange={setAudioSettings}
          completedIds={completedIds}
          onBackHome={() => setView('home')}
          onOpenGallery={() => setView('gallery')}
          onSelectPage={(page) => openPageInStudio(page, null)}
        />
      )}

      {view === 'studio' && activePage && (
        <ColoringStudio
          key={editingArtwork?.id || activePage.id}
          page={activePage}
          initialArtwork={editingArtwork}
          audioSettings={audioSettings}
          onAudioChange={setAudioSettings}
          onBack={() => setView('categories')}
          onSaveArtwork={handleSaveArtwork}
          onCompletePage={handleCompletePage}
          onOpenGallery={() => setView('gallery')}
          onPickNext={() => setView('categories')}
        />
      )}

      {view === 'gallery' && (
        <GalleryScreen
          artworks={gallery}
          audioSettings={audioSettings}
          onAudioChange={setAudioSettings}
          onBackHome={() => setView('home')}
          onStartNew={() => setView('categories')}
          onEditArtwork={handleEditArtwork}
          onDeleteArtwork={handleDeleteArtwork}
        />
      )}

      {showHowToPlay && <HowToPlayModal onClose={() => setShowHowToPlay(false)} />}
    </>
  );
}
