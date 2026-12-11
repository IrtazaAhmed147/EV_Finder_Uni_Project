import { useEffect } from 'react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import { Box } from '@mui/material';
import 'leaflet/dist/leaflet.css';
// import '../../utils/leafletIcon';

const DEFAULT_CENTER = [24.8607, 67.0011]; // Karachi

// Services ya layout badalne par map size aur bounds ko sync karta hai
function FitToServices({ services }) {
  const map = useMap();

  useEffect(() => {
    const timer = setTimeout(() => {
      map.invalidateSize();

      if (services.length === 1) {
        map.setView([services[0].lat, services[0].lng], 14);
      } else if (services.length > 1) {
        map.fitBounds(
          services.map((s) => [s.lat, s.lng]),
          { padding: [40, 40] }
        );
      } else {
        map.setView(DEFAULT_CENTER, 12);
      }
    }, 150);

    return () => clearTimeout(timer);
  }, [services, map]);

  return null;
}

export default function ServiceMap({ services = [], height = 500, scrollWheelZoom = true }) {
  const center = services.length ? [services[0].lat, services[0].lng] : DEFAULT_CENTER;

  return (
    <Box
      sx={{
        height,
        width: '100%',
        minWidth: 0,
        flexShrink: 0,
        borderRadius: 3,
        overflow: 'hidden',
        border: '1px solid var(--color-border, #E2E8F0)',
        bgcolor: 'var(--color-background, #F8FAFC)',
        '& .leaflet-container': {
          height: '100%',
          width: '100%',
          zIndex: 1,
          fontFamily: 'var(--font-family, "Inter", sans-serif)',
        },
      }}
    >
      <MapContainer
        center={center}
        zoom={13}
        scrollWheelZoom={scrollWheelZoom}
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <FitToServices services={services} />
        {services.map((s) => (
          <Marker key={s.id} position={[s.lat, s.lng]}>
            <Popup>
              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 0.4 }}>
                <strong>{s.title}</strong>
                <span>{s.address}</span>
              </Box>
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </Box>
  );
}