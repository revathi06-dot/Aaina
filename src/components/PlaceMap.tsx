import React, { useEffect, useRef, useState } from 'react';
import { setOptions, importLibrary } from '@googlemaps/js-api-loader';
import { PlaceRecord, MapPoint } from '../types/place';
import { Layers, MapPin, ExternalLink, Navigation } from 'lucide-react';

interface PlaceMapProps {
  place: PlaceRecord;
}

export const PlaceMap: React.FC<PlaceMapProps> = ({ place }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const [googleMapLoaded, setGoogleMapLoaded] = useState<boolean>(false);
  const [selectedPoint, setSelectedPoint] = useState<MapPoint | null>(place.mapPoints[0] || null);
  const [activeLayer, setActiveLayer] = useState<'all' | 'infrastructure' | 'ecology' | 'economy' | 'heritage'>('all');

  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Custom Aaina Map Style (Calm, muted, editorial, warm sand neutrals)
  const aainaMapStyle = [
    { elementType: 'geometry', stylers: [{ color: '#f7f4ef' }] },
    { elementType: 'labels.text.fill', stylers: [{ color: '#4a4439' }] },
    { elementType: 'labels.text.stroke', stylers: [{ color: '#faf8f5' }] },
    {
      featureType: 'water',
      elementType: 'geometry',
      stylers: [{ color: '#dbe5e5' }],
    },
    {
      featureType: 'water',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#688484' }],
    },
    {
      featureType: 'landscape.natural',
      elementType: 'geometry',
      stylers: [{ color: '#ede7de' }],
    },
    {
      featureType: 'road',
      elementType: 'geometry',
      stylers: [{ color: '#ffffff' }],
    },
    {
      featureType: 'road.highway',
      elementType: 'geometry',
      stylers: [{ color: '#e8dfc8' }],
    },
    {
      featureType: 'road',
      elementType: 'labels.text.fill',
      stylers: [{ color: '#736b5e' }],
    },
    {
      featureType: 'poi',
      elementType: 'geometry',
      stylers: [{ color: '#e8efe9' }],
    },
    {
      featureType: 'poi.park',
      elementType: 'geometry',
      stylers: [{ color: '#dde8df' }],
    },
    {
      featureType: 'transit.line',
      elementType: 'geometry',
      stylers: [{ color: '#d8cfbf' }],
    },
    {
      featureType: 'administrative',
      elementType: 'geometry.stroke',
      stylers: [{ color: '#c9bfae' }],
    },
  ];

  useEffect(() => {
    if (!apiKey || !mapRef.current) return;

    try {
      setOptions({
        key: apiKey,
        v: 'weekly',
      });

      Promise.all([importLibrary('maps'), importLibrary('marker')])
        .then(([mapsLib]) => {
          if (!mapRef.current) return;
          const map = new mapsLib.Map(mapRef.current, {
            center: { lat: place.coordinates.lat, lng: place.coordinates.lng },
            zoom: place.coordinates.zoom || 12,
            styles: aainaMapStyle,
            disableDefaultUI: true,
            zoomControl: true,
            mapTypeControl: false,
            streetViewControl: false,
          });

          // Add markers for thematic points
          place.mapPoints.forEach((point) => {
            const markerColor =
              point.category === 'infrastructure'
                ? '#B35C1E'
                : point.category === 'ecology'
                ? '#2C5E4C'
                : point.category === 'economy'
                ? '#8C2D19'
                : '#736B5E';

            const marker = new google.maps.Marker({
              position: { lat: point.lat, lng: point.lng },
              map,
              title: point.title,
              icon: {
                path: google.maps.SymbolPath.CIRCLE,
                scale: 7,
                fillColor: markerColor,
                fillOpacity: 0.9,
                strokeWeight: 2,
                strokeColor: '#FAF8F5',
              },
            });

            marker.addListener('click', () => {
              setSelectedPoint(point);
            });
          });

          setGoogleMapLoaded(true);
        })
        .catch(() => {
          setGoogleMapLoaded(false);
        });
    } catch {
      setGoogleMapLoaded(false);
    }
  }, [place, apiKey]);

  const filteredPoints =
    activeLayer === 'all'
      ? place.mapPoints
      : place.mapPoints.filter((p) => p.category === activeLayer);

  return (
    <div className="bg-white rounded-3xl border border-[#E8DFC8] overflow-hidden shadow-xs my-8">
      {/* Map Control Bar */}
      <div className="p-4 sm:p-6 border-b border-[#E8DFC8] flex flex-col md:flex-row md:items-center justify-between gap-4 bg-[#FAF8F5]/60">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8C2D19] font-medium">
              Geographic Intelligence
            </span>
            <span className="text-xs font-mono text-[#736B5E]">
              {place.coordinates.lat.toFixed(4)}°N, {place.coordinates.lng.toFixed(4)}°E
            </span>
          </div>
          <h4 className="text-lg font-serif text-[#191816] mt-0.5">
            Spatial Landscape of {place.name}
          </h4>
        </div>

        {/* Filter Layers */}
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="text-xs font-mono text-[#736B5E] mr-1 flex items-center gap-1">
            <Layers className="w-3.5 h-3.5" />
            Layers:
          </span>
          {(['all', 'infrastructure', 'ecology', 'economy', 'heritage'] as const).map((layer) => (
            <button
              key={layer}
              type="button"
              onClick={() => setActiveLayer(layer)}
              className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize transition-colors ${
                activeLayer === layer
                  ? 'bg-[#191816] text-[#FAF8F5]'
                  : 'bg-white border border-[#E8DFC8] text-[#736B5E] hover:text-[#191816]'
              }`}
            >
              {layer}
            </button>
          ))}
        </div>
      </div>

      {/* Map Body: Google Maps when key provided, or graceful interactive cartographic model */}
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div className="lg:col-span-8 relative min-h-[380px] bg-[#FAF8F5]">
          {apiKey ? (
            <div ref={mapRef} className="w-full h-full min-h-[380px]" />
          ) : (
            /* Graceful Fallback Interactive Cartography */
            <div className="w-full h-full min-h-[380px] p-6 flex flex-col justify-between relative bg-gradient-to-br from-[#FAF8F5] via-[#F3EFEA] to-[#E8DFC8]/40 overflow-hidden">
              {/* Radial contour grid */}
              <div className="absolute inset-0 opacity-20 pointer-events-none">
                <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="50%" cy="50%" r="80" fill="none" stroke="#736B5E" strokeWidth="1" strokeDasharray="2 4" />
                  <circle cx="50%" cy="50%" r="160" fill="none" stroke="#736B5E" strokeWidth="1" strokeDasharray="3 6" />
                  <circle cx="50%" cy="50%" r="240" fill="none" stroke="#736B5E" strokeWidth="1" strokeDasharray="4 8" />
                  <line x1="50%" y1="0" x2="50%" y2="100%" stroke="#736B5E" strokeWidth="0.5" strokeDasharray="4 4" />
                  <line x1="0" y1="50%" x2="100%" y2="50%" stroke="#736B5E" strokeWidth="0.5" strokeDasharray="4 4" />
                </svg>
              </div>

              {/* Geographic Orientation Header */}
              <div className="relative z-10 flex items-center justify-between">
                <div className="bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-[#E8DFC8] text-xs font-mono text-[#3E382E]">
                  <span>Terrain: </span>
                  <span className="font-medium text-[#8C2D19]">{place.region}</span>
                </div>
                <div className="bg-white/90 backdrop-blur-xs px-3 py-1.5 rounded-lg border border-[#E8DFC8] text-xs font-mono text-[#736B5E]">
                  N ↑
                </div>
              </div>

              {/* Interactive Points on Cartographic Canvas */}
              <div className="relative z-10 py-6 grid grid-cols-1 sm:grid-cols-2 gap-3 my-auto">
                {filteredPoints.map((point) => {
                  const isSelected = selectedPoint?.title === point.title;
                  return (
                    <div
                      key={point.title}
                      onClick={() => setSelectedPoint(point)}
                      className={`p-3 rounded-xl border cursor-pointer transition-all duration-200 ${
                        isSelected
                          ? 'bg-white border-[#8C2D19] shadow-sm ring-1 ring-[#8C2D19]/20'
                          : 'bg-white/80 border-[#E8DFC8] hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className={`w-2 h-2 rounded-full ${
                            point.category === 'infrastructure'
                              ? 'bg-[#B35C1E]'
                              : point.category === 'ecology'
                              ? 'bg-[#2C5E4C]'
                              : point.category === 'economy'
                              ? 'bg-[#8C2D19]'
                              : 'bg-[#736B5E]'
                          }`}
                        />
                        <span className="text-xs font-semibold text-[#191816] truncate">
                          {point.title}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#736B5E] line-clamp-2">
                        {point.description}
                      </p>
                    </div>
                  );
                })}
              </div>

              {/* Footnote */}
              <div className="relative z-10 flex items-center justify-between text-[11px] font-mono text-[#736B5E] pt-2 border-t border-[#E8DFC8]/60">
                <span>Coordinates: {place.coordinates.lat}°N, {place.coordinates.lng}°E</span>
                <span className="italic">Spatial Intelligence Model</span>
              </div>
            </div>
          )}
        </div>

        {/* Side Point Inspector */}
        <div className="lg:col-span-4 p-6 bg-[#FAF8F5]/40 flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-[#E8DFC8]">
          {selectedPoint ? (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono uppercase tracking-wider text-[#8C2D19] font-medium capitalize">
                  {selectedPoint.category} node
                </span>
                <span className="text-[11px] font-mono text-[#736B5E]">
                  {selectedPoint.lat.toFixed(3)}°N, {selectedPoint.lng.toFixed(3)}°E
                </span>
              </div>

              <div>
                <h5 className="text-xl font-serif text-[#191816]">
                  {selectedPoint.title}
                </h5>
                <p className="text-xs text-[#736B5E] mt-1">
                  Location in {place.name}, {place.state}
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-white border border-[#E8DFC8] text-xs text-[#3E382E] leading-relaxed">
                {selectedPoint.description}
              </div>

              <div className="pt-2 text-[11px] text-[#736B5E] leading-relaxed">
                <strong>Why geography matters:</strong> In {place.name}, infrastructure and settlement boundaries are strictly dictated by natural topographical barriers (coastline, ridge slopes, and flood-prone drainage basins).
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-xs text-[#736B5E]">
              Select a location on the map to inspect its spatial and economic role.
            </div>
          )}

          <div className="pt-4 mt-6 border-t border-[#E8DFC8] flex items-center justify-between text-xs text-[#736B5E]">
            <span className="flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#8C2D19]" />
              <span>{place.mapPoints.length} verified coordinates</span>
            </span>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${place.coordinates.lat},${place.coordinates.lng}`}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 hover:text-[#8C2D19] transition-colors"
            >
              <span>Satellite View</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};
