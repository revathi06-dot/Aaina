import {Wordmark} from './components/Wordmark';
import React, { useState } from 'react';
import { PlaceRecord } from './types/place';
import { SupportedLanguage } from './types/i18n';
import { ALL_PLACES, getPlaceById, searchPlaces } from './data/places';
import { CoverScreen } from './components/CoverScreen';
import { VintageLandingEntry } from './components/VintageLandingEntry';
import { EditorialDiscovery } from './components/EditorialDiscovery';
import { IndiaMapExplorer } from './components/IndiaMapExplorer';
import { EvidenceProfile } from './components/EvidenceProfile';
import { PLACE_EVIDENCE } from './data/evidence';
import { CompareModal } from './components/CompareModal';
import { SavedDrawer } from './components/SavedDrawer';
import { Footer } from './components/Footer';

export default function App() {
  // First screen should be just आina until user proceeds
  const [hasProceeded, setHasProceeded] = useState<boolean>(false);

  // Language state: persisted in localStorage
  const [currentLanguage, setCurrentLanguage] = useState<SupportedLanguage>(() => {
    const saved = localStorage.getItem('aaina_lang');
    return (saved as SupportedLanguage) || 'en';
  });

  // Navigation and active view
  const [selectedPlaceId, setSelectedPlaceId] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [isCompareOpen, setIsCompareOpen] = useState<boolean>(false);
  const [compareInitialPlace, setCompareInitialPlace] = useState<PlaceRecord | undefined>(undefined);
  const [isSavedDrawerOpen, setIsSavedDrawerOpen] = useState<boolean>(false);

  // Saved/bookmarked places: persisted in localStorage
  const [savedPlaceIds, setSavedPlaceIds] = useState<string[]>(() => {
    try {
      const stored = localStorage.getItem('aaina_saved_places');
      return stored ? JSON.parse(stored) : ['mumbai'];
    } catch {
      return ['mumbai'];
    }
  });

  // Persist language changes
  const handleLanguageChange = (lang: SupportedLanguage) => {
    setCurrentLanguage(lang);
    localStorage.setItem('aaina_lang', lang);
  };

  // Toggle saving places
  const handleToggleSave = (e: React.MouseEvent, placeId: string) => {
    e.stopPropagation();
    setSavedPlaceIds((prev) => {
      const updated = prev.includes(placeId)
        ? prev.filter((id) => id !== placeId)
        : [...prev, placeId];
      localStorage.setItem('aaina_saved_places', JSON.stringify(updated));
      return updated;
    });
  };

  const handleRemoveSaved = (placeId: string) => {
    setSavedPlaceIds((prev) => {
      const updated = prev.filter((id) => id !== placeId);
      localStorage.setItem('aaina_saved_places', JSON.stringify(updated));
      return updated;
    });
  };

  const handleSelectPlace = (place: PlaceRecord) => {
    setSelectedPlaceId(place.id);
    window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };

  const handleSelectPlaceById = (id: string) => {
    const place = getPlaceById(id);
    if (place) {
      handleSelectPlace(place);
    }
  };

  const handleOpenCompareWith = (place: PlaceRecord) => {
    setCompareInitialPlace(place);
    setIsCompareOpen(true);
  };

  const handleEnterAtlas = () => {
    const target = document.getElementById('subcontinent-map-section') || document.getElementById('places-editorial-grid');
    if (target) {
      target.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    } else {
      window.scrollTo({ top: 800, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  };

  // Filtered places based on search query
  const displayedPlaces = searchPlaces(searchQuery);
  const activePlace = selectedPlaceId ? getPlaceById(selectedPlaceId) : null;

  // Initial Entry Screen: Purely "आina" until the user clicks Proceed
  if (!hasProceeded) {
    return (
      <CoverScreen
        onProceed={() => {
          setHasProceeded(true);
          window.scrollTo({ top: 0, behavior: 'auto' });
        }}
        currentLanguage={currentLanguage}
        onLanguageChange={handleLanguageChange}
        totalPlacesCount={ALL_PLACES.length}
      />
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F5] text-[#1F2421] selection:bg-[#E8DFC8]">
      {/* Primary View Router */}
      <div className="flex-1">
        {activePlace ? (
          /* Place Deep Profile (Mumbai Benchmark Architecture) */
          <EvidenceProfile
            place={activePlace}
            onOpenCompareWith={handleOpenCompareWith}
            evidence={PLACE_EVIDENCE[activePlace.id] || { placeId: activePlace.id, claims: [], sources: [], sections: {}, sectionClaimIds: {}, privateGaps: [] }}
            onBack={() => {
              setSelectedPlaceId(null);
              window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
            }}
            isSaved={savedPlaceIds.includes(activePlace.id)}
            onToggleSave={handleToggleSave}
          />
        ) : (
          /* Discover India Editorial Homepage with Vintage Inspired Entry */
          <main className="atlas-second-page">
            <header className="atlas-page-header"><button onClick={()=>setHasProceeded(false)} aria-label="Back to Aaina"><Wordmark size="md"/></button><span>India from within</span><div><button onClick={()=>setIsCompareOpen(true)}>Compare</button><button onClick={()=>setIsSavedDrawerOpen(true)}>Saved {savedPlaceIds.length}</button></div></header>
            {/* If search query entered, show filtered results prominently */}
            {searchQuery.trim() !== '' ? (
              <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                <div className="mb-6 flex items-center justify-between pb-3 border-b border-[#E8DFC8]">
                  <h2 className="text-2xl font-serif text-[#191816]">
                    Search Results for "{searchQuery}"
                  </h2>
                  <span className="text-xs font-mono text-[#736B5E]">
                    {displayedPlaces.length} matching places
                  </span>
                </div>

                {displayedPlaces.length === 0 ? (
                  <div className="text-center py-16 bg-white rounded-2xl border border-[#E8DFC8]">
                    <p className="text-base font-serif text-[#191816]">
                      No place found matching "{searchQuery}"
                    </p>
                    <p className="text-xs text-[#736B5E] mt-1">
                      Try searching by place name, state (e.g. Maharashtra, Assam), or geography (e.g. plateau, valley, island).
                    </p>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {displayedPlaces.map((place) => (
                      <div key={place.id} className="h-full">
                        <EditorialDiscovery
                          places={[place]}
                          onSelectPlace={handleSelectPlace}
                          savedPlaceIds={savedPlaceIds}
                          onToggleSave={handleToggleSave}
                          currentLanguage={currentLanguage}
                        />
                      </div>
                    ))}
                  </div>
                )}
              </section>
            ) : (
              /* Thematic Editorial Curations & Map Layer: Map first, then cities below */
              <>
                {/* Explore India Geographic Context Layer (Top) */}
                <IndiaMapExplorer
                  places={ALL_PLACES}
                  onSelectPlace={handleSelectPlace}
                  onCompare={handleOpenCompareWith}
                />

                {/* Cities & Places Editorial Discovery (Below Map) */}
                <EditorialDiscovery
                  places={ALL_PLACES}
                  onSelectPlace={handleSelectPlace}
                  savedPlaceIds={savedPlaceIds}
                  onToggleSave={handleToggleSave}
                  currentLanguage={currentLanguage}
                />
              </>
            )}
          </main>
        )}
      </div>

      {/* Global Modals & Drawers */}
      <CompareModal
        initialPlaceA={compareInitialPlace || activePlace || ALL_PLACES[0]}
        isOpen={isCompareOpen}
        onClose={() => setIsCompareOpen(false)}
        onSelectPlace={handleSelectPlace}
      />

      <SavedDrawer
        isOpen={isSavedDrawerOpen}
        onClose={() => setIsSavedDrawerOpen(false)}
        savedPlaceIds={savedPlaceIds}
        onSelectPlace={handleSelectPlace}
        onRemoveSaved={handleRemoveSaved}
      />

      {/* Editorial Footer */}
      <Footer
        currentLanguage={currentLanguage}
        onNavigateHome={() => {
          setSelectedPlaceId(null);
          setSearchQuery('');
          window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }}
        onSelectPlaceId={handleSelectPlaceById}
        onReturnToCover={() => {
          setSelectedPlaceId(null);
          setSearchQuery('');
          setHasProceeded(false);
          window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        }}
      />
    </div>
  );
}
