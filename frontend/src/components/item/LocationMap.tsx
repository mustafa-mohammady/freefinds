import { divIcon } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { useEffect } from 'react';
import { MapContainer, Marker, TileLayer, useMap, useMapEvents } from 'react-leaflet';
import type { Point } from '../../api/geocode';

// Green pin like in the mockup
const pinIcon = divIcon({
  className: '',
  iconSize: [32, 40],
  iconAnchor: [16, 40],
  html: `<svg viewBox="0 0 24 30" width="32" height="40"><path fill="#206f50" d="M12 0C5.4 0 0 5.2 0 11.7 0 20.4 12 30 12 30s12-9.6 12-18.3C24 5.2 18.6 0 12 0Z"/><circle cx="12" cy="11.5" r="4.5" fill="#fff"/></svg>`,
});

const BERLIN: Point = { lat: 52.52, lng: 13.405 };

type LocationMapProps = {
  point: Point | null;
  onChange: (point: Point) => void;
};

// Small map: click or drag the pin to choose the pick-up place
export default function LocationMap({ point, onChange }: LocationMapProps) {
  return (
    <MapContainer
      center={point ?? BERLIN}
      zoom={13}
      className="z-0 h-48 rounded-lg sm:h-56"
      scrollWheelZoom={false}
    >
      <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <ClickToMove onChange={onChange} />
      {point && (
        <>
          <FollowPoint point={point} />
          <Marker
            position={point}
            icon={pinIcon}
            draggable
            eventHandlers={{ dragend: (event) => onChange(event.target.getLatLng()) }}
          />
        </>
      )}
    </MapContainer>
  );
}

function ClickToMove({ onChange }: { onChange: (point: Point) => void }) {
  useMapEvents({ click: (event) => onChange(event.latlng) });
  return null;
}

// Moves the map when the point changes (e.g. after "Use my location")
function FollowPoint({ point }: { point: Point }) {
  const map = useMap();
  useEffect(() => {
    map.panTo(point);
  }, [map, point]);
  return null;
}
