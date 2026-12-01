// ============================================================================
// Interactive Artisan Geographic Discovery Map
// React-Leaflet GIS component displaying artisan clusters across India
// ============================================================================

import React, { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { Link } from 'react-router-dom';
import { MapPin, Award, Star, ArrowRight } from 'lucide-react';

// Custom Map Controller to smoothly fly to selected artisan or pan across India
const MapController = ({ selectedArtisan, defaultCenter, defaultZoom }) => {
  const map = useMap();

  useEffect(() => {
    if (selectedArtisan && selectedArtisan.latitude && selectedArtisan.longitude) {
      map.flyTo([selectedArtisan.latitude, selectedArtisan.longitude], 9, {
        duration: 1.4,
        easeLinearity: 0.25
      });
    } else if (defaultCenter) {
      map.flyTo(defaultCenter, defaultZoom || 5, {
        duration: 1.4
      });
    }
  }, [selectedArtisan, defaultCenter, defaultZoom, map]);

  return null;
};

// Custom SVG Artisan Pin Factory to avoid missing standard Leaflet PNG assets
const createPinIcon = (isSelected) => {
  return L.divIcon({
    className: 'custom-artisan-pin-container',
    html: `
      <div style="
        position: relative;
        width: ${isSelected ? '40px' : '32px'};
        height: ${isSelected ? '40px' : '32px'};
        display: flex;
        align-items: center;
        justify-content: center;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      ">
        <div style="
          width: ${isSelected ? '36px' : '28px'};
          height: ${isSelected ? '36px' : '28px'};
          background: ${isSelected ? '#993a17' : '#c85a32'};
          border: ${isSelected ? '3px solid #fef3c7' : '2px solid #ffffff'};
          border-radius: 50% 50% 50% 0;
          transform: rotate(-45deg);
          box-shadow: 0 4px 12px rgba(0,0,0,0.35);
          display: flex;
          align-items: center;
          justify-content: center;
        ">
          <div style="
            width: ${isSelected ? '12px' : '9px'};
            height: ${isSelected ? '12px' : '9px'};
            background: #ffffff;
            border-radius: 50%;
            transform: rotate(45deg);
          "></div>
        </div>
      </div>
    `,
    iconSize: [isSelected ? 40 : 32, isSelected ? 40 : 32],
    iconAnchor: [isSelected ? 20 : 16, isSelected ? 40 : 32],
    popupAnchor: [0, isSelected ? -38 : -30]
  });
};

export const ArtisanMap = ({
  artisans = [],
  selectedArtisan = null,
  onSelectArtisan = () => {},
  center = [22.5937, 78.9629], // Geographic center of India
  zoom = 5,
  height = '600px'
}) => {
  return (
    <div
      className="relative rounded-2xl overflow-hidden shadow-lg border border-stone-200 z-0 bg-stone-100"
      style={{ height }}
    >
      <MapContainer
        center={center}
        zoom={zoom}
        scrollWheelZoom={true}
        className="w-full h-full"
        style={{ background: '#f5f5f4' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />

        <MapController
          selectedArtisan={selectedArtisan}
          defaultCenter={center}
          defaultZoom={zoom}
        />

        {artisans.map((artisan) => {
          if (!artisan.latitude || !artisan.longitude) return null;
          const isSelected = selectedArtisan?.id === artisan.id;

          return (
            <Marker
              key={artisan.id}
              position={[artisan.latitude, artisan.longitude]}
              icon={createPinIcon(isSelected)}
              eventHandlers={{
                click: () => onSelectArtisan(artisan)
              }}
            >
              <Popup className="artisan-leaflet-popup">
                <div className="p-1 max-w-[240px]">
                  {artisan.profile_image && (
                    <img
                      src={artisan.profile_image}
                      alt={artisan.name}
                      className="w-full h-28 object-cover rounded-xl mb-2.5 shadow-sm"
                    />
                  )}
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                      {artisan.state}
                    </span>
                    <div className="flex items-center text-xs font-bold text-stone-800">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500 mr-0.5" />
                      {artisan.average_rating || 4.9}
                    </div>
                  </div>

                  <h4 className="font-serif text-base font-bold text-stone-900 leading-tight">
                    {artisan.name}
                  </h4>
                  <p className="text-xs font-semibold text-terracotta-700 mt-0.5">
                    {artisan.craft_type}
                  </p>

                  <div className="flex items-center text-xs text-stone-500 mt-1.5">
                    <MapPin className="w-3.5 h-3.5 mr-1 text-stone-400 shrink-0" />
                    <span className="truncate">{artisan.location}</span>
                  </div>

                  <div className="flex items-center text-xs text-stone-500 mt-1">
                    <Award className="w-3.5 h-3.5 mr-1 text-stone-400 shrink-0" />
                    <span>{artisan.experience} yrs master practice</span>
                  </div>

                  <Link
                    to={`/artisans/${artisan.id}`}
                    className="mt-3 w-full inline-flex items-center justify-center px-3 py-1.5 rounded-lg bg-terracotta-600 hover:bg-terracotta-700 text-white text-xs font-semibold shadow-sm transition-all group"
                  >
                    <span>View Workshop & Crafts</span>
                    <ArrowRight className="w-3.5 h-3.5 ml-1.5 group-hover:translate-x-0.5 transition-transform" />
                  </Link>
                </div>
              </Popup>
            </Marker>
          );
        })}
      </MapContainer>
    </div>
  );
};

export default ArtisanMap;
