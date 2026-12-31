import React from 'react';
export const PlaceAtmosphere=({shape,ink}:{shape:string;ink:string})=>{
let paths:string[]=[];
if(shape==='mountain')paths=['M0 130L70 55L130 112L210 22L320 140','M50 126L128 78L200 128L265 82L340 134'];
else if(shape==='arches')paths=[...Array(6)].map((_,i)=>`M${i*60} 165V80Q${i*60+25} ${35+i*4} ${i*60+50} 80V165`);
else if(shape==='net')paths=['M15 170L125 30L270 125L15 170','M125 30L145 170','M15 170L270 125','M75 140L170 61','M104 153L212 88','M55 115L218 157'];
else if(shape==='weave')paths=[...Array(8)].flatMap((_,i)=>[`M${i*45} 0q12 50 0 100t0 100`,`M0 ${i*30}q85 15 170 0t170 0`]);
else if(shape==='bamboo'||shape==='grid')paths=[...Array(7)].flatMap((_,i)=>[`M${i*48} 0L${i*48+(shape==='bamboo'?22:0)} 200`,`M0 ${i*32}L340 ${i*32}`]);
else if(shape==='terrace')paths=[...Array(6)].map((_,i)=>`M-20 ${40+i*28}Q70 ${i*25} 150 ${40+i*25}T370 ${30+i*25}`);
else if(shape==='ponds')paths=[...Array(5)].map((_,i)=>`M${i*70-20} 70q35 -45 65 0q30 40 -8 56q-65 5 -57 -56Z`);
else if(shape==='round')paths=['M50 130A65 65 0 1 1 180 130Z','M75 130V96H100V130','M115 130V96H142V130','M35 78L115 24L195 78'];
else if(shape==='flower')paths=[...Array(6)].map((_,i)=>{let a=i*Math.PI/3,x=170+Math.cos(a)*44,y=95+Math.sin(a)*44;return`M170 95Q${x+30} ${y-25} ${x} ${y}Q${x-20} ${y+25} 170 95`});
else if(shape==='tree'||shape==='leaf')paths=['M175 180V40','M175 115Q75 100 105 35Q174 36 175 115','M175 145Q255 140 260 75Q183 73 175 145'];
else paths=[...Array(5)].map((_,i)=>`M-10 ${40+i*30}Q65 ${i*30} 150 ${40+i*30}T350 ${40+i*30}`);
return <svg viewBox="0 0 340 200" aria-hidden="true" className="absolute right-0 top-0 h-full w-[52%] opacity-[.12] pointer-events-none" fill="none" stroke={ink} strokeWidth="1.5">{paths.map((d,i)=><path d={d} key={i}/>)}</svg>;
};
