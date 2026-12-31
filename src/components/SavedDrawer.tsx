import React from 'react';
import { PlaceRecord } from '../types/place';
import { ALL_PLACES } from '../data/places';
import { X, Bookmark, ArrowRight, Trash2 } from 'lucide-react';

interface SavedDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  savedPlaceIds: string[];
  onSelectPlace: (place: PlaceRecord) => void;
  onRemoveSaved: (placeId: string) => void;
}

export const SavedDrawer: React.FC<SavedDrawerProps> = ({
  isOpen,
  onClose,
  savedPlaceIds,
  onSelectPlace,
  onRemoveSaved,
}) => {
  if (!isOpen) return null;

  const savedPlaces = ALL_PLACES.filter((p) => savedPlaceIds.includes(p.id));

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      <div
        className="absolute inset-0 bg-[#191816]/40 backdrop-blur-2xs transition-opacity"
        onClick={onClose}
      />

      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="shared-saved-surface w-screen max-w-md bg-[#FAF8F5] border-l border-[#E8DFC8] p-6 shadow-xl flex flex-col justify-between">
          <div>
            {/* Header */}
            <div className="flex items-center justify-between pb-4 border-b border-[#E8DFC8] mb-6">
              <div className="flex items-center gap-2">
                <Bookmark className="w-5 h-5 text-[#8C2D19]" />
                <h3 className="text-xl font-serif text-[#191816]">Saved places</h3>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close saved places" className="p-1.5 rounded-full hover:bg-[#E8DFC8]/50 text-[#736B5E]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List */}
            {savedPlaces.length === 0 ? (
              <div className="text-center py-16 px-4 text-[#736B5E]">
                <Bookmark className="w-10 h-10 mx-auto text-[#E8DFC8] mb-3" />
                <p className="text-sm font-medium text-[#191816]">No places saved yet</p>
                <p className="text-xs mt-1 leading-relaxed">
                  Click the bookmark icon on any place card or profile to save it for quick reference.
                </p>
              </div>
            ) : (
              <div className="space-y-3 overflow-y-auto max-h-[calc(100vh-180px)] pr-1">
                {savedPlaces.map((place) => (
                  <div
                    key={place.id}
                    className="saved-place-card p-4 rounded-xl bg-white border border-[#E8DFC8] hover:border-[#8C2D19] transition-all flex items-center justify-between gap-3 group"
                  >
                    <div
                      className="cursor-pointer flex-1"
                      onClick={() => {
                        onSelectPlace(place);
                        onClose();
                      }}
                    >
                      <div className="text-[10px] font-mono uppercase tracking-wider text-[#8C2D19]">
                        {place.state}
                      </div>
                      <div className="text-base font-serif font-bold text-[#191816] group-hover:text-[#8C2D19]">
                        {place.name}
                      </div>
                      <div className="text-xs text-[#736B5E] line-clamp-1 italic font-serif">
                        {place.state} · {place.district}
                      </div>
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => onRemoveSaved(place.id)}
                        className="p-1.5 rounded-lg text-[#736B5E] hover:text-[#8C2D19] hover:bg-[#FAF8F5]"
                        title="Remove bookmark"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onSelectPlace(place);
                          onClose();
                        }}
                        className="p-1.5 rounded-lg text-[#736B5E] hover:text-[#8C2D19] hover:bg-[#FAF8F5]"
                        title="Open place"
                      >
                        <ArrowRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-4 border-t border-[#E8DFC8] text-center text-xs font-mono text-[#736B5E]">
            Saved on this device
          </div>
        </div>
      </div>
    </div>
  );
};
