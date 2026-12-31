import React, { useState, useMemo } from 'react';
import { PlaceRecord, SettlementTier, GeographicZone } from '../types/place';
import { PlacePreviewCard } from './PlacePreviewCard';
import { SupportedLanguage } from '../types/i18n';
import { TRANSLATIONS } from '../data/i18n';
import { Activity, Mountain, Compass, Waves, Filter, Globe2 } from 'lucide-react';

interface EditorialDiscoveryProps {
  places: PlaceRecord[];
  onSelectPlace: (place: PlaceRecord) => void;
  savedPlaceIds: string[];
  onToggleSave: (e: React.MouseEvent, placeId: string) => void;
  currentLanguage: SupportedLanguage;
}

export const EditorialDiscovery: React.FC<EditorialDiscoveryProps> = ({
  places,
  onSelectPlace,
  savedPlaceIds,
  onToggleSave,
  currentLanguage,
}) => {
  const t = TRANSLATIONS[currentLanguage] || TRANSLATIONS.en;

  const [selectedTier, setSelectedTier] = useState<string>('all');
  const [selectedZone, setSelectedZone] = useState<string>('all');

  const tiers: { id: string; label: string; count: number }[] = [
    { id: 'all', label: 'All settlements', count: places.length },
    { id: 'Tier 1', label: 'Metros (Tier 1)', count: places.filter((p) => p.tier === 'Tier 1').length },
    { id: 'Tier 2', label: 'Regional hubs (Tier 2)', count: places.filter((p) => p.tier === 'Tier 2').length },
    { id: 'Tier 3', label: 'Historic towns (Tier 3)', count: places.filter((p) => p.tier === 'Tier 3').length },
    { id: 'Village', label: 'Villages', count: places.filter((p) => p.tier === 'Village').length },
  ];

  const zones: { id: string; label: string }[] = [
    { id: 'all', label: 'All India' },
    { id: 'North', label: 'North' },
    { id: 'South', label: 'South' },
    { id: 'East', label: 'East' },
    { id: 'West', label: 'West' },
    { id: 'North-East', label: 'North-East' },
    { id: 'Central', label: 'Central' },
  ];

  const filteredPlaces = useMemo(() => {
    return places.filter((p) => {
      const matchTier = selectedTier === 'all' || p.tier === selectedTier;
      const matchZone = selectedZone === 'all' || p.zone === selectedZone;
      return matchTier && matchZone;
    });
  }, [places, selectedTier, selectedZone]);

  const sections = [
    {
      id: 'cities_in_motion',
      title: t.citiesInMotion,
      icon: Activity,
      tagline: 'Rapid growth, infrastructure race, and dense human resilience',
      collection: 'cities_in_motion' as const,
    },
    {
      id: 'living_with_landscape',
      title: t.livingWithLandscape,
      icon: Mountain,
      tagline: 'Places in valleys, planned cities and mountain landscapes',
      collection: 'living_with_landscape' as const,
    },
    {
      id: 'places_shaped_by_tourism',
      title: t.placesShapedByTourism,
      icon: Compass,
      tagline: 'Places where visitors and residents share space',
      collection: 'places_shaped_by_tourism' as const,
    },
    {
      id: 'beyond_cities',
      title: t.beyondCities,
      icon: Waves,
      tagline: 'River islands, salt deserts, and estuarine backwaters',
      collection: 'beyond_cities' as const,
    },
  ];

  const isFilterActive = selectedTier !== 'all' || selectedZone !== 'all';

  return (
    <div id="places-editorial-grid" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      {/* Editorial Filter Console */}
      <div className="bg-white rounded-2xl border border-[#E8DFC8] p-5 shadow-2xs">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[#F3EFEA]">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-[#8C2D19]/10 text-[#8C2D19]">
              <Filter className="w-4 h-4" />
            </span>
            <div>
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#191816] font-bold">
                Choose a region or settlement
              </h3>
              <p className="text-xs text-[#736B5E] mt-0.5">
                Browse all 25 places, or narrow the collection.
              </p>
            </div>
          </div>

          <div className="text-xs font-mono text-[#8C2D19] font-medium">
            Showing {filteredPlaces.length} of {places.length} places
          </div>
        </div>

        {/* Filter Rows */}
        <div className="pt-4 space-y-3">
          {/* Settlement Tiers */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#736B5E] min-w-[70px] font-medium">Tier:</span>
            {tiers.map((t) => (
              <button
                key={t.id}
                aria-pressed={selectedTier === t.id}
                type="button"
                onClick={() => setSelectedTier(t.id)}
                className={`px-3 py-1.5 rounded-xl text-xs font-mono transition-all flex items-center gap-1.5 ${
                  selectedTier === t.id
                    ? 'bg-[#8C2D19] text-white font-semibold shadow-2xs'
                    : 'bg-[#FAF8F5] text-[#554C3F] border border-[#E8DFC8] hover:border-[#736B5E]'
                }`}
              >
                <span>{t.label}</span>
                <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                  selectedTier === t.id ? 'bg-white/20 text-white' : 'bg-white text-[#736B5E] border border-[#E8DFC8]'
                }`}>
                  {t.count}
                </span>
              </button>
            ))}
          </div>

          {/* Geographic Zones */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-mono text-[#736B5E] min-w-[70px] font-medium">Zone:</span>
            {zones.map((z) => (
              <button
                key={z.id}
                aria-pressed={selectedZone === z.id}
                type="button"
                onClick={() => setSelectedZone(z.id)}
                className={`px-3 py-1 rounded-xl text-xs font-mono transition-all ${
                  selectedZone === z.id
                    ? 'bg-[#191816] text-[#FAF8F5] font-semibold shadow-2xs'
                    : 'bg-[#FAF8F5] text-[#554C3F] border border-[#E8DFC8] hover:border-[#736B5E]'
                }`}
              >
                {z.label}
              </button>
            ))}

            {isFilterActive && (
              <button
                type="button"
                onClick={() => {
                  setSelectedTier('all');
                  setSelectedZone('all');
                }}
                className="text-xs font-mono text-[#8C2D19] hover:underline ml-2"
              >
                Reset filters
              </button>
            )}
          </div>
        </div>
      </div>

      {/* When a specific filter is active, display a unified clean grid */}
      {isFilterActive ? (
        <section>
          <div className="flex items-center justify-between gap-4 mb-6 pb-3 border-b border-[#E8DFC8]">
            <h2 className="text-2xl font-serif text-[#191816] tracking-tight">
              Filtered places
              <span className="text-sm font-sans font-normal text-[#736B5E] ml-2">
                ({filteredPlaces.length} matching places)
              </span>
            </h2>
          </div>

          {filteredPlaces.length === 0 ? (
            <div className="p-12 text-center bg-white rounded-2xl border border-[#E8DFC8]">
              <p className="text-sm font-serif italic text-[#736B5E]">
                No places found matching the selected tier and zone criteria.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedTier('all');
                  setSelectedZone('all');
                }}
                className="mt-3 text-xs font-mono text-[#8C2D19] underline"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredPlaces.map((place) => (
                <PlacePreviewCard
                  key={place.id}
                  place={place}
                  onSelect={onSelectPlace}
                  isSaved={savedPlaceIds.includes(place.id)}
                  onToggleSave={onToggleSave}
                />
              ))}
            </div>
          )}
        </section>
      ) : (
        /* Thematic Collections View */
        sections.map((sec) => {
          const matchingPlaces = filteredPlaces.filter((p) => p.thematicCollection === sec.collection);
          if (matchingPlaces.length === 0) return null;

          const IconComponent = sec.icon;

          return (
            <section key={sec.id} className="relative">
              {/* Section Header */}
              <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6 pb-3 border-b border-[#E8DFC8]">
                <div className="flex items-center gap-2.5">
                  <span className="p-1.5 rounded-md bg-[#8C2D19]/10 text-[#8C2D19]">
                    <IconComponent className="w-4 h-4" />
                  </span>
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight">
                      {sec.title}
                    </h2>
                    <p className="text-xs sm:text-sm font-sans text-[#736B5E] mt-0.5">
                      {sec.tagline}
                    </p>
                  </div>
                </div>

                <span className="text-xs font-mono uppercase tracking-wider text-[#736B5E]">
                  {matchingPlaces.length} {matchingPlaces.length === 1 ? 'place' : 'places'}
                </span>
              </div>

              {/* Editorial Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {matchingPlaces.map((place) => (
                  <PlacePreviewCard
                    key={place.id}
                    place={place}
                    onSelect={onSelectPlace}
                    isSaved={savedPlaceIds.includes(place.id)}
                    onToggleSave={onToggleSave}
                    featured={place.id === 'mumbai'}
                  />
                ))}
              </div>
            </section>
          );
        })
      )}
    </div>
  );
};
