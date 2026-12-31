import React, { useState, useEffect } from 'react';
import { PlaceRecord } from '../types/place';
import { ALL_PLACES } from '../data/places';
import { PLACE_EVIDENCE } from '../data/evidence';
import { publicClaims } from '../types/evidence';
import { X, ArrowRightLeft } from 'lucide-react';

interface CompareModalProps {
  initialPlaceA?: PlaceRecord;
  isOpen: boolean;
  onClose: () => void;
  onSelectPlace: (place: PlaceRecord) => void;
}

export const CompareModal: React.FC<CompareModalProps> = ({
  initialPlaceA,
  isOpen,
  onClose,
  onSelectPlace,
}) => {
  const [placeAId, setPlaceAId] = useState<string>(initialPlaceA?.id || 'mumbai');
  const [placeBId, setPlaceBId] = useState<string>('bengaluru');

  useEffect(() => { if (isOpen && initialPlaceA) setPlaceAId(initialPlaceA.id); }, [isOpen, initialPlaceA?.id]);

  if (!isOpen) return null;

  const placeA = ALL_PLACES.find((p) => p.id === placeAId) || ALL_PLACES[0];
  const placeB = ALL_PLACES.find((p) => p.id === placeBId) || ALL_PLACES[1];

  const excerpt = (place: PlaceRecord, key: string) => {
    const evidence=PLACE_EVIDENCE[place.id];
    if (!evidence) return '';
    const valid=new Set(publicClaims(evidence).map(c=>c.id));
    const ids=evidence.sectionClaimIds[key] || [];
    if (!ids.length || !ids.every(id=>valid.has(id))) return '';
    return (evidence.sections[key] || '').split(/\n\s*\n/)[0].replace(/\s*\[[A-Za-z0-9_, \-]+\]/g,'');
  };
  const contentDimensions = [['How people make a living','livelihoods'],['Present tensions','tensions'],['Existing responses','existingResponses']].map(([label,key])=>({label,valA:excerpt(placeA,key),valB:excerpt(placeB,key)})).filter(row=>row.valA || row.valB);
  const dimensions = [
    { label: 'Settlement type', valA: placeA.type.replace('_', ' '), valB: placeB.type.replace('_', ' ') },
    { label: 'State and region', valA: `${placeA.state} (${placeA.region.split(',')[0]})`, valB: `${placeB.state} (${placeB.region.split(',')[0]})` },
    ...contentDimensions,
  ];

  return (
    <div className="fixed inset-0 z-50 bg-[#191816]/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto">
      <div className="shared-compare-surface bg-[#FAF8F5] rounded-3xl border border-[#E8DFC8] w-full max-w-5xl max-h-[90vh] overflow-y-auto shadow-2xl p-6 sm:p-8">
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-[#E8DFC8] mb-6">
          <div className="flex items-center gap-2.5">
            <span className="p-2 rounded-xl bg-[#8C2D19]/10 text-[#8C2D19]">
              <ArrowRightLeft className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-2xl font-serif text-[#191816]">
                Places, side by side
              </h3>
              <p className="text-xs text-[#736B5E]">
                Read sourced livelihoods, tensions and responses side by side. Figures keep their own dates and boundaries; open each dossier for evidence.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison" className="p-2 rounded-full hover:bg-[#E8DFC8]/40 text-[#736B5E] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Place Selectors */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div className="p-4 bg-white rounded-2xl border border-[#E8DFC8]">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#736B5E] mb-2 font-semibold">
              First place
            </label>
            <select
              value={placeAId}
              onChange={(e) => setPlaceAId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-[#E8DFC8] bg-[#FAF8F5] text-sm font-serif font-bold text-[#191816] outline-hidden focus:border-[#8C2D19]"
            >
              {ALL_PLACES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.state}) - {p.type.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>

          <div className="p-4 bg-white rounded-2xl border border-[#E8DFC8]">
            <label className="block text-xs font-mono uppercase tracking-wider text-[#736B5E] mb-2 font-semibold">
              Second place
            </label>
            <select
              value={placeBId}
              onChange={(e) => setPlaceBId(e.target.value)}
              className="w-full p-2.5 rounded-xl border border-[#E8DFC8] bg-[#FAF8F5] text-sm font-serif font-bold text-[#191816] outline-hidden focus:border-[#8C2D19]"
            >
              {ALL_PLACES.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.state}) - {p.type.replace('_', ' ')}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Comparative Table */}
        <div className="md:hidden space-y-6">{dimensions.map(dim=><section key={dim.label} className="border-t border-[#E8DFC8] pt-4"><h4 className="font-mono text-xs uppercase text-[#736B5E] mb-3">{dim.label}</h4><div className="space-y-4">{[[placeA.name,dim.valA],[placeB.name,dim.valB]].map(([name,value])=><div key={name}><p className="font-serif text-lg text-[#8C2D19] mb-1">{name}</p><p className="text-sm leading-6">{value}</p></div>)}</div></section>)}</div>
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-[#E8DFC8] text-xs font-mono uppercase tracking-wider text-[#736B5E]">
                <th className="py-3 px-4 w-1/4">Dimension</th>
                <th className="py-3 px-4 w-3/8 text-[#8C2D19] font-bold text-base font-serif">{placeA.name}</th>
                <th className="py-3 px-4 w-3/8 text-[#191816] font-bold text-base font-serif">{placeB.name}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E8DFC8]/60 text-xs">
              {dimensions.map((dim, idx) => (
                <tr key={idx} className="hover:bg-white/60 transition-colors">
                  <td className="py-3.5 px-4 font-mono font-medium text-[#736B5E]">
                    {dim.label}
                  </td>
                  <td className="py-3.5 px-4 text-[#191816] leading-relaxed">
                    {dim.valA}
                  </td>
                  <td className="py-3.5 px-4 text-[#191816] leading-relaxed">
                    {dim.valB}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Actions */}
        <div className="mt-8 pt-4 border-t border-[#E8DFC8] flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={() => {
              onSelectPlace(placeA);
              onClose();
            }}
            className="px-4 py-2 bg-white border border-[#E8DFC8] text-xs font-medium rounded-xl hover:bg-[#FAF8F5]"
          >
            Open {placeA.name} dossier
          </button>
          <button
            type="button"
            onClick={() => {
              onSelectPlace(placeB);
              onClose();
            }}
            className="px-4 py-2 bg-[#191816] text-white text-xs font-medium rounded-xl hover:bg-[#8C2D19] transition-colors"
          >
            Open {placeB.name} dossier
          </button>
        </div>
      </div>
    </div>
  );
};
