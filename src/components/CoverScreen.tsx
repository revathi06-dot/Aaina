import React, { useState, useRef, useEffect } from 'react';
import { Wordmark } from './Wordmark';
import { SupportedLanguage } from '../types/i18n';
import land from '../data/land.json';
import { ALL_PLACES } from '../data/places';

interface Props {
  onProceed: () => void;
  currentLanguage: SupportedLanguage;
  onLanguageChange: (l: SupportedLanguage) => void;
  totalPlacesCount: number;
}

const project = (lat: number, lng: number) => ({ x: (lng - 66) * 20, y: (37 - lat) * 20 });
const paths = (land as any).features
  .flatMap((f: any) => (f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates))
  .map((poly: any) =>
    poly
      .map((ring: number[][]) =>
        ring
          .map(([lng, lat], i) => {
            const p = project(lat, lng);
            return `${i ? 'L' : 'M'}${p.x},${p.y}`;
          })
          .join(' ') + 'Z'
      )
      .join(' ')
  );

export const CoverScreen: React.FC<Props> = ({ onProceed, totalPlacesCount }) => {
  const [revealed, setRevealed] = useState(false);
  const [entering, setEntering] = useState(false);
  const [light, setLight] = useState({ x: 50, y: 50 });
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const enteringRef = useRef(false);

  useEffect(() => {
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  const enter = () => {
    if (enteringRef.current || entering) return;
    enteringRef.current = true;
    setRevealed(true);

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      onProceed();
      return;
    }

    setEntering(true);
    timer.current = setTimeout(() => {
      onProceed();
    }, 700);
  };

  return (
    <main className={`lens-entry ${revealed ? 'lens-awake' : ''} ${entering ? 'lens-entering' : ''}`}>
      <div className="stamp-collage-background" aria-hidden="true" />
      <div className="lens-stage">
        <div className="lens-copy">
          <div className="headline-wordmark">
            <Wordmark size="lg" />
          </div>
          <p className="lens-kicker">Look past the familiar.</p>
          <h1>
            India, seen
            <br />
            a little closer.
          </h1>
          <p>
            Aaina connects understanding a place with contributing to it. Discover what matters to its people, what needs to change, and where your skills or support could be useful.
          </p>
          <button type="button" onClick={enter} className="lens-enter-button cursor-pointer">
            Look inside <span aria-hidden="true">↗</span>
          </button>
          <small>{totalPlacesCount} places. Many ways of seeing.</small>
        </div>

        <div className="lens-object">
          <svg className="lens-orbit-type" viewBox="-60 -90 780 840" aria-label="India from within. Tap to have a closer look">
            <defs>
              <path id="lens-title-arc" d="M70 100 A330 330 0 0 1 590 100" />
              <path id="lens-invite-arc" d="M60 560 A360 360 0 0 0 600 560" />
            </defs>
            <text className="orbit-title">
              <textPath href="#lens-title-arc" startOffset="50%" textAnchor="middle">
                India from within
              </textPath>
            </text>
            <text className="orbit-invite">
              <textPath href="#lens-invite-arc" startOffset="50%" textAnchor="middle">
                Tap to have a closer look
              </textPath>
            </text>
          </svg>
          <span className="lens-handle cursor-pointer" aria-hidden="true" onClick={enter} />
          <button
            type="button"
            aria-label="Look inside: Open atlas map of India"
            aria-pressed={revealed}
            className="aaina-lens cursor-pointer touch-manipulation focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#8C2D19] focus-visible:ring-offset-4 focus-visible:ring-offset-[#ede3ce]"
            style={
              {
                '--light-x': light.x + '%',
                '--light-y': light.y + '%',
                cursor: 'pointer',
              } as React.CSSProperties
            }
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              setLight({
                x: ((e.clientX - r.left) / r.width) * 100,
                y: ((e.clientY - r.top) / r.height) * 100,
              });
              if (e.pointerType === 'mouse' || e.buttons) setRevealed(true);
            }}
            onClick={enter}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                enter();
              }
            }}
            onFocus={() => setRevealed(true)}
          >
            <svg viewBox="0 0 660 660" aria-hidden="true">
              <defs>
                <clipPath id="entry-lens-circle">
                  <circle cx="330" cy="330" r="328" />
                </clipPath>
                <clipPath id="lens-land-clip">
                  {paths.map((d: string, i: number) => (
                    <path key={i} d={d} />
                  ))}
                </clipPath>
                <pattern id="engraved-sea" width="42" height="24" patternUnits="userSpaceOnUse">
                  <path
                    d="M-8 8Q3 1 14 8T36 8T58 8M-8 20Q3 13 14 20T36 20T58 20"
                    stroke="#9bb2a6"
                    strokeWidth=".75"
                    fill="none"
                    opacity=".35"
                  />
                </pattern>
                <pattern id="land-hatch" width="6" height="6" patternUnits="userSpaceOnUse">
                  <path d="M0 6L6 0" stroke="#725a36" strokeWidth=".6" opacity=".12" />
                </pattern>
              </defs>
              <g clipPath="url(#entry-lens-circle)">
                <rect width="660" height="660" fill="#173e51" />
                <rect width="660" height="660" fill="url(#engraved-sea)" />
                {[10, 20, 30].map((lat) => (
                  <line
                    key={lat}
                    x1="0"
                    x2="660"
                    y1={project(lat, 66).y}
                    y2={project(lat, 66).y}
                    stroke="#cbbd9235"
                    strokeDasharray="2 9"
                  />
                ))}
                <g className="lens-map-drawing">
                  {paths.map((d: string, i: number) => (
                    <path key={i} d={d} fill="#e1cfa3" stroke="#f7e4b1" strokeWidth="2" />
                  ))}
                  <g clipPath="url(#lens-land-clip)">
                    <rect width="660" height="660" fill="url(#land-hatch)" />
                  </g>
                  {paths.map((d: string, i: number) => (
                    <path key={i} d={d} fill="none" stroke="#e9d1a0" strokeWidth="2" />
                  ))}
                  {ALL_PLACES.map((p) => {
                    const q = project(p.coordinates.lat, p.coordinates.lng);
                    return (
                      <g key={p.id}>
                        <circle cx={q.x} cy={q.y} r="10" fill="#6d293bcc" stroke="#f9e5b4" strokeWidth="1.2" />
                        <circle cx={q.x} cy={q.y} r="3" fill="#f9e5b4" />
                      </g>
                    );
                  })}
                  {['delhi', 'mumbai', 'jaipur', 'kochi', 'kolkata'].map((id) => {
                    const p = ALL_PLACES.find((p) => p.id === id);
                    if (!p) return null;
                    const q = project(p.coordinates.lat, p.coordinates.lng);
                    return (
                      <text
                        key={'label-' + id}
                        x={q.x + 14}
                        y={q.y - 10}
                        fontFamily="Georgia"
                        fontSize="15"
                        fill="#493f32"
                        paintOrder="stroke"
                        stroke="#e1cfa3"
                        strokeWidth="3"
                      >
                        {p.name}
                      </text>
                    );
                  })}
                </g>
                <g transform="translate(575 150)" fill="none" stroke="#dcc99b" opacity=".8">
                  <circle r="27" strokeWidth=".8" />
                  <path d="M0-38V38M-38 0H38M0-30L7 0L0 30L-7 0Z" strokeWidth="1" />
                  <text y="-45" textAnchor="middle" fill="#eadbb9" stroke="none" fontSize="13" fontFamily="Georgia">
                    N
                  </text>
                </g>
                <text x="65" y="435" transform="rotate(-78 65 435)" fill="#d6d3b2" fontSize="13" fontFamily="Georgia" letterSpacing="4">
                  ARABIAN SEA
                </text>
                <text x="440" y="515" fill="#d6d3b2" fontSize="12" fontFamily="Georgia" letterSpacing="2">
                  BAY OF BENGAL
                </text>
              </g>
            </svg>
            <span className="lens-glint" aria-hidden="true" />
          </button>
        </div>
      </div>
    </main>
  );
};
