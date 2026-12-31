import React, {useState, useEffect} from 'react';
import framework from '../data/evidence/framework.json';
import {PlaceEvidence, publicClaims} from '../types/evidence';
const dimensions=[['people','People & Culture'],['business','Business & Economy'],['environment','Environment & Geography'],['governance','Governance & Infrastructure']] as const;
const order=['Place','Evidence','Problems','Root Causes','Stakeholders','Opportunities','Interventions','Implementation','Impact'];
type Entry={text:string;claimIds:string[];kind:'sourced'|'analysis'|'proposal'|'expected'};
type Framework=Record<string,Record<string,Record<string,Entry[]>>>;
export function DimensionAnalysis({placeId,evidence}:{placeId:string;evidence:PlaceEvidence}){
 const [active,setActive]=useState('people');
 useEffect(()=>{setActive('people')},[placeId]);
 const accepted=publicClaims(evidence);const acceptedIds=new Set(accepted.map(c=>c.id));
 const data=(framework as unknown as Framework)[placeId]?.[active]||{};
 const steps=order.filter(k=>data[k]?.some(e=>e.claimIds.length&&e.claimIds.every(id=>acceptedIds.has(id))));
 return <div>
 <div role="tablist" className="dimension-tabs" aria-label="Place dimensions" style={{display:'flex',overflowX:'auto',gap:4,borderBottom:'2px solid #DACEB9',marginBottom:24}}>{dimensions.map(([id,label])=><button key={id} id={'tab-'+id} role="tab" aria-selected={active===id} aria-controls={'panel-'+id} onClick={()=>{setActive(id); document.getElementById('tab-'+id)?.scrollIntoView({block:'nearest',inline:'nearest'});}} style={{flex:'1 0 190px',minHeight:48,padding:'12px 14px',background:active===id?'#8C2D19':'transparent',color:active===id?'white':'#554C3F',borderRadius:'8px 8px 0 0',fontSize:14,border:'none'}}>{label}</button>)}</div>
 <p className="dimension-hint text-xs text-[#736B5E] mb-4">Choose a dimension above. On a narrow screen, swipe the tab row to see all four.</p>
 <section role="tabpanel" id={'panel-'+active} aria-labelledby={'tab-'+active}>
 <h2 className="font-serif text-2xl sm:text-3xl mb-4">{dimensions.find(d=>d[0]===active)?.[1]}</h2>
 <nav aria-label="Analysis steps" className="dimension-steps flex flex-wrap gap-x-4 gap-y-2 mb-8 text-xs text-[#8C2D19]">{steps.map(k=><a href={'#analysis-'+k.replaceAll(' ','-')} key={k} className="underline">{k}</a>)}</nav>
 {steps.map(k=><section key={k} id={'analysis-'+k.replaceAll(' ','-')} className="world-reading scroll-mt-6 py-7 border-t border-[#E8DFC8]">
 <h3 className="font-serif text-2xl mb-4"><span className="font-mono text-xs text-[#8C2D19] mr-4">{String(order.indexOf(k)+1).padStart(2,'0')}</span>{k}</h3>
 {data[k].filter(e=>e.claimIds.length&&e.claimIds.every(id=>acceptedIds.has(id))).map((e,i)=>{const claims=accepted.filter(c=>e.claimIds.includes(c.id));const sourceIds=new Set(claims.flatMap(c=>c.sourceIds));return <article key={i} className="mb-5">
 {e.kind!=='sourced'&&<p className="text-xs font-semibold text-[#8C2D19] mb-2">{e.kind==='analysis'?'Our reading · inferred from the evidence below':e.kind==='expected'?'Expected impact · not measured':'Idea to consider · not an advertised role or proven intervention'}</p>}
 <p className="text-[15px] leading-7 max-w-3xl">{e.text.replace(/\s*\[[A-Za-z0-9_, \-]+\]/g,'')}</p>
 <details className="mt-3 text-xs bg-white border border-[#E8DFC8] rounded-lg p-3"><summary className="cursor-pointer">{e.kind==='sourced'?'Evidence and boundaries':e.kind==='analysis'?'Evidence behind this reading':'Evidence behind this proposal'}</summary>
 {claims.map(c=><p key={c.id} className="mt-3 leading-5">{c.boundary} · {c.period} · {c.kind.replaceAll('_',' ')}<br/>{c.text}</p>)}
 <div className="flex flex-col gap-2 mt-3">{evidence.sources.filter(s=>sourceIds.has(s.id)).map(s=><a key={s.id} href={s.url} target="_blank" rel="noopener noreferrer" className="underline text-[#8C2D19] break-words">{s.publisher}: {s.title}</a>)}</div>
 </details></article>})}</section>)}
 </section></div>;
}
