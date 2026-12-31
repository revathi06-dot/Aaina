import React from 'react';
import atmosphere from '../data/place-atmosphere.json';
import { PlaceRecord } from '../types/place';
import { ArrowUpRight, Bookmark, MapPin } from 'lucide-react';

interface PlacePreviewCardProps {
  place: PlaceRecord;
  onSelect: (place: PlaceRecord) => void;
  isSaved?: boolean;
  onToggleSave?: (e: React.MouseEvent, placeId: string) => void;
  featured?: boolean;
}

export const PlacePreviewCard: React.FC<PlacePreviewCardProps> = ({
  place,
  onSelect,
  isSaved = false,
  onToggleSave,
  featured = false,
}) => {
  const tone=(atmosphere as Record<string,{surface:string;ink:string;invitation:string}>)[place.id];
  return (
    <div
      onClick={() => onSelect(place)}
      role="button" tabIndex={0} aria-label={`Open ${place.name} dossier`}
      onKeyDown={e=>{if(e.target===e.currentTarget&&(e.key==='Enter'||e.key===' ')){e.preventDefault();onSelect(place)}}}
      style={{backgroundColor:tone?.surface,borderTop:`3px solid ${tone?.ink}`}}
      className={`group cursor-pointer bg-white rounded-2xl border transition-all duration-300 relative flex flex-col justify-between overflow-hidden ${
        featured
          ? 'p-7 border-[#8C2D19]/30 hover:border-[#8C2D19] shadow-sm hover:shadow-md md:col-span-2 bg-gradient-to-br from-white to-[#FDFCFA]'
          : 'p-5 sm:p-6 border-[#E8DFC8] hover:border-[#736B5E] shadow-2xs hover:shadow-sm'
      }`}
    >
      <div>
        {/* Geographic header */}
        <div className="flex items-start justify-between gap-4 mb-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#8C2D19]" />
            <span className="text-xs font-mono tracking-wider text-[#736B5E] uppercase">
              {place.state} · {place.region.split(',')[0]}
            </span>
            {place.tier && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#8C2D19]/10 text-[#8C2D19] font-medium">
                {place.tier}
              </span>
            )}
            {place.zone && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-[#E8DFC8]/40 text-[#554C3F]">
                {place.zone}
              </span>
            )}
          </div>

          <div className="flex items-center gap-2">
            {onToggleSave && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  onToggleSave(e, place.id);
                }}
                className={`p-1.5 rounded-lg border transition-colors ${
                  isSaved
                    ? 'bg-[#8C2D19] text-white border-[#8C2D19]'
                    : 'bg-white/80 text-[#736B5E] hover:text-[#191816] border-[#E8DFC8] hover:border-[#736B5E]'
                }`}
                title={isSaved ? 'Saved to bookmarks' : 'Bookmark place'}
              >
                <Bookmark className="w-3.5 h-3.5" />
              </button>
            )}
            <span className="p-1.5 rounded-lg bg-[#FAF8F5] text-[#736B5E] group-hover:text-[#8C2D19] group-hover:bg-[#E8DFC8]/30 transition-colors">
              <ArrowUpRight className="w-4 h-4" />
            </span>
          </div>
        </div>

        {/* Name and Hindi counterpart */}
        <div className="flex items-baseline gap-2.5 mb-2">
          <h3 className="text-2xl sm:text-3xl font-serif text-[#191816] tracking-tight group-hover:text-[#8C2D19] transition-colors">
            {place.name}
          </h3>
          <span className="font-devanagari text-lg text-[#736B5E]/80">
            {place.hindiName}
          </span>
        </div>

        {/* Metric Narrative Bar (18.4M people · $140B metro economy) */}
        <div className="text-xs font-sans font-semibold text-[#8C2D19] mb-3 tracking-wide">
          {place.type.replaceAll("_", " ")}
        </div>

        {/* Curiosity Hook */}
        <p className="text-sm font-serif text-[#3E382E] leading-relaxed mb-4">
          {tone?.invitation}
        </p>
      </div>

      {/* Footer Insight preview */}
      <div className="pt-4 border-t border-[#F3EFEA] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-xs text-[#736B5E]">
          <MapPin className="w-3.5 h-3.5 text-[#8C2D19]" />
          <span>Open the connected dossier</span>
        </div>
        <span className="text-[11px] font-mono text-[#8C2D19] font-medium group-hover:underline">
          Look closer →
        </span>
      </div>
    </div>
  );
};
