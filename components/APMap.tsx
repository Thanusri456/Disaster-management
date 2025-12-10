import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Circle, useMap } from 'react-leaflet';
import { District, Severity, DisasterType } from '../types';
import { AP_CENTER, AP_BOUNDS, MOCK_DISTRICTS } from '../constants';
import L from 'leaflet';
import { Icons } from './Icons';

// Fix for Leaflet default icons in some bundlers
const iconPerson = new L.Icon({
    iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-gold.png",
    shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41]
});

const iconDanger = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-red.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

const iconSafe = new L.Icon({
  iconUrl: "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-green.png",
  shadowUrl: "https://cdnjs.cloudflare.com/ajax/libs/leaflet/0.7.7/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41]
});

interface APMapProps {
  districts: District[];
  sosLocations?: Array<{lat: number, lng: number, message: string}>;
  onDistrictSelect?: (district: District) => void;
}

const MapController = () => {
  const map = useMap();
  useEffect(() => {
    map.setMaxBounds(AP_BOUNDS);
    map.setMinZoom(6);
  }, [map]);
  return null;
};

const APMap: React.FC<APMapProps> = ({ districts, sosLocations = [], onDistrictSelect }) => {
  return (
    <div className="h-full w-full rounded-xl overflow-hidden shadow-lg border border-slate-200 z-0">
      <MapContainer 
        center={AP_CENTER} 
        zoom={7} 
        style={{ height: '100%', width: '100%' }}
        scrollWheelZoom={true}
      >
        <MapController />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        
        {/* District Markers */}
        {districts.map((district) => (
          <React.Fragment key={district.id}>
            <Marker 
              position={[district.coordinates.lat, district.coordinates.lng]}
              icon={district.riskLevel === Severity.CRITICAL || district.riskLevel === Severity.HIGH ? iconDanger : iconSafe}
              eventHandlers={{
                click: () => onDistrictSelect && onDistrictSelect(district),
              }}
            >
              <Popup>
                <div className="p-2 min-w-[200px]">
                  <h3 className="font-bold text-lg">{district.name}</h3>
                  <div className={`text-sm font-semibold mb-2 ${
                    district.riskLevel === Severity.CRITICAL ? 'text-red-600' : 
                    district.riskLevel === Severity.HIGH ? 'text-orange-500' : 'text-green-600'
                  }`}>
                    Risk: {district.riskLevel}
                  </div>
                  <div className="text-xs text-slate-600 space-y-1">
                    <p>Rainfall: {district.rainfall} mm</p>
                    <p>Wind: {district.windSpeed} km/h</p>
                    {district.activeDisasters.length > 0 && (
                      <p className="text-red-500 font-bold">
                        Active: {district.activeDisasters.join(', ')}
                      </p>
                    )}
                  </div>
                </div>
              </Popup>
            </Marker>

            {/* Visual Danger Zones */}
            {(district.riskLevel === Severity.CRITICAL || district.riskLevel === Severity.HIGH) && (
              <Circle 
                center={[district.coordinates.lat, district.coordinates.lng]}
                pathOptions={{ 
                  color: district.riskLevel === Severity.CRITICAL ? 'red' : 'orange', 
                  fillColor: district.riskLevel === Severity.CRITICAL ? '#ef4444' : '#f97316', 
                  fillOpacity: 0.2 
                }}
                radius={35000} // 35km radius visual
              />
            )}
          </React.Fragment>
        ))}

        {/* SOS Markers */}
        {sosLocations.map((sos, idx) => (
          <Marker 
            key={`sos-${idx}`}
            position={[sos.lat, sos.lng]}
            icon={iconPerson}
          >
             <Popup>
                <div className="text-red-600 font-bold">SOS SIGNAL!</div>
                <div className="text-sm">{sos.message}</div>
             </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default APMap;
