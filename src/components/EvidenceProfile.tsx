import React, { useState, useEffect } from 'react';
import {DimensionAnalysis} from './DimensionAnalysis';
import {LivePanel} from './LivePanel';
import atmosphere from '../data/place-atmosphere.json';
import {PlaceAtmosphere} from './PlaceAtmosphere';
import {Wordmark} from './Wordmark';
import {PlaceIdentityOpening,hasIdentityOpening} from './PlaceIdentityOpening';
import kochiPhoto from '../assets/images/kochi-ferry.jpg';
import majuliPhoto from '../assets/images/majuli-mask.jpg';
import { ArrowLeft, Bookmark, ExternalLink, BookOpen, ArrowRightLeft } from 'lucide-react';
import { PlaceRecord } from '../types/place';
import { PlaceEvidence, EvidenceSource, publicClaims } from '../types/evidence';

interface Props { place: PlaceRecord; evidence: PlaceEvidence; onBack: () => void; isSaved: boolean; onOpenCompareWith: (place: PlaceRecord) => void; onToggleSave: (e: React.MouseEvent, id: string) => void; }
const SECTIONS = [
  ['orientation', 'Place and people'], ['history', 'How it became this way'],
  ['people', 'People and everyday life'], ['livelihoods', 'How people make a living'],
  ['tensions', 'What holds the place back'], ['existingResponses', 'What people are already doing'],
  ['contribution', 'Choose how to engage'], ['widerContext', 'Wider context, not a village result'],
] as const;
export const EvidenceProfile: React.FC<Props> = ({ place, evidence, onBack, isSaved, onOpenCompareWith, onToggleSave }) => {
  const [deepRead, setDeepRead] = useState(false);
  const [speaking,setSpeaking]=useState(false);
  const tone=(atmosphere as Record<string,{caption:string;ink:string;shape:string;sourceUrl:string;surface:string;invitation:string}>)[place.id];
  const [canSpeak,setCanSpeak]=useState(false);
  useEffect(()=>{setCanSpeak('speechSynthesis' in window);return()=>{window.speechSynthesis?.cancel()}},[place.id]);
  const narrate=()=>{if(speaking){window.speechSynthesis.cancel();setSpeaking(false);return}const intro=tone?.invitation||evidence.sections.history?.split(/\n\s*\n/)[0]||evidence.sections.orientation;const u=new SpeechSynthesisUtterance(place.name+'. '+intro.replace(/\[[^\]]+\]/g,''));u.lang='en-IN';u.rate=.9;u.onend=()=>setSpeaking(false);u.onerror=()=>setSpeaking(false);window.speechSynthesis.cancel();window.speechSynthesis.speak(u);setSpeaking(true)};
  const accepted = publicClaims(evidence);
  const acceptedIds = new Set(accepted.map(c => c.id));
  const sourceById = new Map<string, EvidenceSource>(evidence.sources.map(s => [s.id, s]));
  const visible = SECTIONS.filter(([key]) => evidence.sections[key]?.trim() && evidence.sectionClaimIds[key]?.length && evidence.sectionClaimIds[key].every(id => acceptedIds.has(id)));
  const usedIds = new Set(visible.flatMap(([key]) => evidence.sectionClaimIds[key].flatMap(id => accepted.find(c => c.id === id)?.sourceIds || [])));
  const hasLongSections = visible.some(([key]) => evidence.sections[key].split(/\n\s*\n/).filter(Boolean).length > 2);
  const checkedAt = [...new Set(accepted.map(c => c.checkedAt).filter(d => typeof d === 'string'))].sort().at(-1);
  const usedSources = evidence.sources.filter(s => usedIds.has(s.id));
  return <main className={`min-h-screen bg-[#FAF8F5] text-[#1F2421] place-world world-${place.id}`} style={{'--place-ink':tone?.ink,'--place-surface':tone?.surface,'--place-photo':place.id==='kochi'?`url(${kochiPhoto})`:place.id==='majuli'?`url(${majuliPhoto})`:'none'} as React.CSSProperties}>
    {tone&&<div className="place-background-lines" aria-hidden="true"><PlaceAtmosphere shape={tone.shape} ink={tone.ink}/></div>}
    <header className="world-header border-b border-[#E8DFC8] bg-white px-5 sm:px-8 py-4 flex justify-between items-center gap-4">
      <button onClick={onBack} className="flex items-center gap-2 text-sm text-[#554C3F]"><ArrowLeft size={16} /> Back to atlas</button>
      <div className="internal-wordmark"><Wordmark size="sm"/></div>
      <button onClick={e => onToggleSave(e, place.id)} aria-label={isSaved ? 'Remove bookmark' : 'Bookmark place'} className="flex items-center gap-2 text-sm"><Bookmark size={16} fill={isSaved ? '#8C2D19' : 'none'} />{isSaved ? 'Saved' : 'Save'}</button>
    </header>
    <div className="world-content max-w-5xl mx-auto px-5 sm:px-8 pt-10 pb-20">
      {hasIdentityOpening(place.id)?<PlaceIdentityOpening id={place.id} name={place.name} state={place.state} invitation={tone?.invitation||''}/>:['kochi','majuli'].includes(place.id)?<section className="mb-8">
        {place.id==='kochi'?<div className="relative overflow-hidden rounded-xl bg-[#294D59]"><img src={kochiPhoto} alt="Fort Kochi waterfront photographed from the water" className="w-full h-[480px] sm:h-[440px] object-cover object-bottom opacity-85"/><div className="absolute inset-0 bg-gradient-to-t from-[#102D37]/95 via-transparent to-transparent"/><div className="absolute left-6 right-6 bottom-7 sm:left-9 text-white"><p className="text-xs tracking-[.2em] uppercase mb-3">Kerala · On the water</p><h1 className="font-serif text-5xl sm:text-7xl mb-4">Kochi <span className="text-2xl opacity-85">കൊച്ചി</span></h1><p className="max-w-xl text-base sm:text-lg leading-7">Between shore, harbour and backwater, the city is read through the people who work with water.</p></div></div>:<div className="grid md:grid-cols-[1fr_1.05fr] bg-[#753C26] text-[#FFF1CF] rounded-xl overflow-hidden"><div className="p-7 sm:p-10 flex flex-col justify-center"><p className="text-xs uppercase tracking-[.18em] text-[#F1C990]">Assam · Craft and continuity</p><h1 className="font-serif text-5xl sm:text-7xl mt-5 mb-6">Majuli</h1><p className="text-lg leading-8 text-[#FFF1CF]">Bamboo, river clay and skilled hands become masks. Begin with that living craft, then follow the island's changing ground.</p><p className="text-xs mt-7 text-[#F1C990]">This opening shows one tradition, not the whole island.</p></div><img src={majuliPhoto} alt="Masks documented at Samaguri Satra, Majuli" className="w-full h-[340px] sm:h-[440px] object-cover"/></div>}
        <p className="text-[10px] text-[#736B5E] mt-3">{place.id==='kochi'?<>Fort Kochi waterfront, 2024 · <a href="https://commons.wikimedia.org/wiki/File:Fort_kochi_ferry_01.jpg" className="underline">Ganesh Mohan T</a></>:<>Mask art at Samaguri Satra, 2019 · <a href="https://commons.wikimedia.org/wiki/File:MUKHA_SILPA,_Majuli,_Assam.jpg" className="underline">JyotiPN</a></>} · <a href="https://creativecommons.org/licenses/by-sa/4.0" className="underline">CC BY-SA 4.0</a> · cropped for this layout.</p>
        <div className="flex flex-wrap items-center gap-4 mt-6 border-b border-[#DACEB9] pb-5"><button onClick={narrate} disabled={!canSpeak} className="bg-[#2C5E4C] text-white rounded-full px-5 py-2.5 text-xs">{speaking?'Stop narration':'Hear this place'}</button><span className="text-[10px] text-[#736B5E]">Synthetic narration prototype · no autoplay</span><a href="#history" className="text-xs underline text-[#8C2D19]">Start with its story ↓</a></div>
      </section>:
      <div className="relative rounded-2xl px-5 sm:px-8 py-9 mb-7 overflow-hidden" style={{backgroundColor:tone?.surface}}>
        {tone&&<PlaceAtmosphere shape={tone.shape} ink={tone.ink}/>}
      <p className="font-mono text-xs uppercase tracking-widest text-[#736B5E]">India from within · {place.state}</p>
      <h1 className="font-serif text-4xl sm:text-5xl mt-3 mb-3 leading-tight break-words relative max-w-full">{place.name} <span className="text-[#736B5E] text-2xl sm:text-3xl">{place.hindiName}</span></h1>
      <p className="text-base sm:text-lg text-[#554C3F] max-w-2xl leading-7 relative mt-6">{tone?.invitation}</p>
        {canSpeak&&<div className="mt-5 relative"><button onClick={narrate} className="text-xs border rounded-full px-4 py-2 bg-white border-[#DDD5C8]">{speaking?'Stop narration':'Hear this place'}</button><span className="text-[10px] text-[#736B5E] ml-3">Synthetic narration prototype</span></div>}
        <details className="relative text-[10px] text-[#736B5E] mt-5"><summary className="cursor-pointer">About the artwork, narration and evidence</summary><p className="mt-2">{tone?.caption}. <a href={tone?.sourceUrl} target="_blank" rel="noopener noreferrer" className="underline">Inspiration source</a>. Original abstract lines, not a traditional motif or a factual site drawing.</p><p className="mt-1">Narration reads this introduction using your device's synthetic voice. No autoplay or local testimony; spoken quality is not yet reviewed.</p><p className="mt-1">Figures keep their own dates and boundaries. Expand the evidence under each section for sources.</p></details>
      </div>
      }
      <div className="world-tools flex flex-wrap gap-3 items-center my-7 border-y border-[#E8DFC8] py-4">
        {hasIdentityOpening(place.id)&&canSpeak&&<><button onClick={narrate} className="text-sm border rounded px-3 py-2">{speaking?'Stop narration':'Hear this place'}</button><span className="text-xs">Synthetic voice prototype · no autoplay · spoken quality not yet reviewed</span></>}
        {hasLongSections && <button onClick={() => setDeepRead(!deepRead)} className="flex items-center gap-2 px-4 py-2 border border-[#8C2D19] rounded-lg text-sm text-[#8C2D19]"><BookOpen size={16} />{deepRead ? 'Short reading' : 'Full reading'}</button>}
        <button onClick={() => onOpenCompareWith(place)} className="inline-flex items-center gap-2 text-sm text-[#554C3F]"><ArrowRightLeft size={16}/>Compare places</button>
        <span className="text-xs text-[#736B5E]">Latest source check {checkedAt}</span>
      </div>
      <LivePanel place={place}/>
      <DimensionAnalysis placeId={place.id} evidence={evidence}/>
      {usedSources.length > 0 && <section className="world-sources mt-9 pt-6 border-t border-[#E8DFC8]"><h2 className="font-serif text-2xl mb-4">Sources</h2><ul className="space-y-3 text-sm">{usedSources.map(s => <li key={s.id}><a href={s.url} target="_blank" rel="noopener noreferrer" className="text-[#8C2D19] underline">{s.title}</a><p className="text-xs text-[#736B5E] mt-1">{s.publisher}{s.publishedAt ? ' · '+s.publishedAt : ''} · checked {s.checkedAt}</p></li>)}</ul></section>}
    </div>
  </main>;
};
