import { useCallback, useState } from 'react';
import { GoogleMap, useJsApiLoader, Marker, Polygon, Circle } from '@react-google-maps/api';

interface Geozona {
  id: string;
  name: string;
  type: string;
  color: string;
  status: string;
}

interface Direccion {
  id: number;
  address: string;
  zona: string;
  lat: number;
  lng: number;
}

interface GoogleMapComponentProps {
  geozonas: Geozona[];
  direcciones: Direccion[];
  center: { lat: number; lng: number };
}

const mapContainerStyle = {
  width: '100%',
  height: '500px',
};

// Polígonos predefinidos para las geozonas (ejemplo)
const geozonaPaths: Record<string, Array<{ lat: number; lng: number }>> = {
  'GZ-MDL-001': [
    { lat: 6.2, lng: -75.56 },
    { lat: 6.24, lng: -75.56 },
    { lat: 6.24, lng: -75.52 },
    { lat: 6.2, lng: -75.52 },
  ],
  'GZ-MDL-002': [
    { lat: 6.16, lng: -75.62 },
    { lat: 6.18, lng: -75.62 },
    { lat: 6.18, lng: -75.60 },
    { lat: 6.16, lng: -75.60 },
  ],
  'GZ-MDL-003': [
    { lat: 6.32, lng: -75.57 },
    { lat: 6.34, lng: -75.57 },
    { lat: 6.34, lng: -75.53 },
    { lat: 6.32, lng: -75.53 },
  ],
  'GZ-BOG-001': [
    { lat: 4.65, lng: -74.07 },
    { lat: 4.68, lng: -74.07 },
    { lat: 4.68, lng: -74.03 },
    { lat: 4.65, lng: -74.03 },
  ],
  'GZ-BOG-002': [
    { lat: 4.69, lng: -74.05 },
    { lat: 4.73, lng: -74.05 },
    { lat: 4.73, lng: -74.01 },
    { lat: 4.69, lng: -74.01 },
  ],
};

export function GoogleMapComponent({ geozonas, direcciones, center }: GoogleMapComponentProps) {
  const { isLoaded, loadError } = useJsApiLoader({
    id: 'google-map-script',
    googleMapsApiKey: import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '',
  });

  const [map, setMap] = useState<google.maps.Map | null>(null);

  const onLoad = useCallback((map: google.maps.Map) => {
    setMap(map);
  }, []);

  const onUnmount = useCallback(() => {
    setMap(null);
  }, []);

  if (loadError) {
    return (
      <div className="flex items-center justify-center h-[500px] bg-red-50 border-2 border-red-200 rounded-lg">
        <p className="text-red-600 font-semibold">Error al cargar Google Maps</p>
      </div>
    );
  }

  if (!isLoaded) {
    return (
      <div className="flex items-center justify-center h-[500px] bg-gray-50 border-2 border-dashed border-gray-300 rounded-lg">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto mb-4"></div>
          <p className="text-gray-600 font-medium">Cargando mapa...</p>
        </div>
      </div>
    );
  }

  return (
    <GoogleMap
      mapContainerStyle={mapContainerStyle}
      center={center}
      zoom={12}
      onLoad={onLoad}
      onUnmount={onUnmount}
      options={{
        streetViewControl: false,
        mapTypeControl: true,
        fullscreenControl: true,
        zoomControl: true,
      }}
    >
      {/* Renderizar Geozonas */}
      {geozonas.map((zona) => {
        if (zona.type === 'Círculo') {
          // Renderizar como círculo
          const direccion = direcciones.find((d) => d.zona === zona.id);
          if (direccion) {
            return (
              <Circle
                key={zona.id}
                center={{ lat: direccion.lat, lng: direccion.lng }}
                radius={3000} // 3km de radio
                options={{
                  fillColor: zona.color,
                  fillOpacity: 0.2,
                  strokeColor: zona.color,
                  strokeOpacity: 0.8,
                  strokeWeight: 2,
                }}
              />
            );
          }
        } else if (zona.type === 'Polígono' || zona.type === 'Rectángulo') {
          // Renderizar como polígono
          const path = geozonaPaths[zona.id];
          if (path) {
            return (
              <Polygon
                key={zona.id}
                paths={path}
                options={{
                  fillColor: zona.color,
                  fillOpacity: 0.2,
                  strokeColor: zona.color,
                  strokeOpacity: 0.8,
                  strokeWeight: 2,
                }}
              />
            );
          }
        }
        return null;
      })}

      {/* Renderizar Marcadores de Direcciones */}
      {direcciones.map((dir) => {
        const zona = geozonas.find((z) => z.id === dir.zona);
        return (
          <Marker
            key={dir.id}
            position={{ lat: dir.lat, lng: dir.lng }}
            title={dir.address}
            icon={{
              path: google.maps.SymbolPath.CIRCLE,
              scale: 8,
              fillColor: zona?.color || '#4a9eff',
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            }}
          />
        );
      })}
    </GoogleMap>
  );
}
