import { MapPin, Plus, Search, Edit2, Trash2, Eye, Circle, Square, Hexagon } from 'lucide-react';
import { useState } from 'react';
import { GoogleMapComponent } from '@/components/molecules';

export function Geozonas() {
  const [selectedCity, setSelectedCity] = useState<'medellin' | 'bogota'>('medellin');
  const [viewMode, setViewMode] = useState<'list' | 'map'>('map');

  const geozonas = {
    medellin: [
      {
        id: 'GZ-MDL-001',
        name: 'Zona Centro - El Poblado',
        type: 'Polígono',
        addresses: 12,
        color: '#4a9eff',
        status: 'Activa',
        area: '15.2 km²',
      },
      {
        id: 'GZ-MDL-002',
        name: 'Zona Industrial - Itagüí',
        type: 'Círculo',
        addresses: 8,
        color: '#10b981',
        status: 'Activa',
        area: '8.5 km²',
      },
      {
        id: 'GZ-MDL-003',
        name: 'Zona Norte - Bello',
        type: 'Polígono',
        addresses: 15,
        color: '#f59e0b',
        status: 'Activa',
        area: '12.8 km²',
      },
      {
        id: 'GZ-MDL-004',
        name: 'Zona Sur - Envigado',
        type: 'Círculo',
        addresses: 6,
        color: '#8b5cf6',
        status: 'Inactiva',
        area: '6.3 km²',
      },
    ],
    bogota: [
      {
        id: 'GZ-BOG-001',
        name: 'Zona Centro - Chapinero',
        type: 'Polígono',
        addresses: 25,
        color: '#4a9eff',
        status: 'Activa',
        area: '22.5 km²',
      },
      {
        id: 'GZ-BOG-002',
        name: 'Zona Norte - Usaquén',
        type: 'Polígono',
        addresses: 18,
        color: '#10b981',
        status: 'Activa',
        area: '18.7 km²',
      },
      {
        id: 'GZ-BOG-003',
        name: 'Zona Sur - Kennedy',
        type: 'Círculo',
        addresses: 20,
        color: '#f59e0b',
        status: 'Activa',
        area: '16.4 km²',
      },
      {
        id: 'GZ-BOG-004',
        name: 'Zona Industrial - Fontibón',
        type: 'Rectángulo',
        addresses: 10,
        color: '#ef4444',
        status: 'Activa',
        area: '10.2 km²',
      },
    ],
  };

  const direcciones = {
    medellin: [
      { id: 1, address: 'Calle 10 #43-23, El Poblado', zona: 'GZ-MDL-001', lat: 6.2, lng: -75.5 },
      { id: 2, address: 'Carrera 70 #50-15, Itagüí', zona: 'GZ-MDL-002', lat: 6.17, lng: -75.61 },
      { id: 3, address: 'Calle 77 #65-12, Bello', zona: 'GZ-MDL-003', lat: 6.33, lng: -75.55 },
      { id: 4, address: 'Carrera 43A #5 Sur-110, Envigado', zona: 'GZ-MDL-004', lat: 6.17, lng: -75.58 },
      { id: 5, address: 'Calle 33 #80-50, Laureles', zona: 'GZ-MDL-001', lat: 6.24, lng: -75.59 },
      { id: 6, address: 'Carrera 80 #32-115, Belén', zona: 'GZ-MDL-002', lat: 6.23, lng: -75.60 },
      { id: 7, address: 'Calle 51 #45-80, La Candelaria', zona: 'GZ-MDL-001', lat: 6.25, lng: -75.56 },
      { id: 8, address: 'Carrera 65 #8B-91, Sabaneta', zona: 'GZ-MDL-004', lat: 6.15, lng: -75.61 },
    ],
    bogota: [
      { id: 1, address: 'Carrera 15 #85-23, Chapinero', zona: 'GZ-BOG-001', lat: 4.67, lng: -74.05 },
      { id: 2, address: 'Calle 127 #15A-32, Usaquén', zona: 'GZ-BOG-002', lat: 4.70, lng: -74.03 },
      { id: 3, address: 'Carrera 78K #41A Sur-45, Kennedy', zona: 'GZ-BOG-003', lat: 4.62, lng: -74.15 },
      { id: 4, address: 'Calle 26 #92-32, Fontibón', zona: 'GZ-BOG-004', lat: 4.68, lng: -74.13 },
      { id: 5, address: 'Carrera 7 #72-50, Chapinero Alto', zona: 'GZ-BOG-001', lat: 4.65, lng: -74.06 },
      { id: 6, address: 'Calle 140 #9-80, Cedritos', zona: 'GZ-BOG-002', lat: 4.73, lng: -74.04 },
      { id: 7, address: 'Carrera 86 #47C Sur-12, Tintal', zona: 'GZ-BOG-003', lat: 4.65, lng: -74.16 },
      { id: 8, address: 'Avenida El Dorado #103-52, Engativá', zona: 'GZ-BOG-004', lat: 4.70, lng: -74.11 },
    ],
  };

  const currentGeozonas = geozonas[selectedCity];
  const currentDirecciones = direcciones[selectedCity];

  // Centros de mapa por ciudad
  const mapCenters = {
    medellin: { lat: 6.2442, lng: -75.5812 },
    bogota: { lat: 4.6533, lng: -74.0836 },
  };

  const getZoneIcon = (type: string) => {
    switch (type) {
      case 'Círculo':
        return <Circle className="w-4 h-4" />;
      case 'Rectángulo':
        return <Square className="w-4 h-4" />;
      case 'Polígono':
        return <Hexagon className="w-4 h-4" />;
      default:
        return <MapPin className="w-4 h-4" />;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Gestión de Geozonas</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Define y administra zonas geográficas para optimizar rutas
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
          <Plus className="w-4 h-4" />
          Nueva Geozona
        </button>
      </div>

      {/* City Selector & View Toggle */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <label className="text-sm text-[#6b7280] font-medium">Ciudad:</label>
          <div className="flex bg-white border border-[#e0e4e8] rounded-lg p-1 shadow-sm">
            <button
              onClick={() => setSelectedCity('medellin')}
              className={`px-4 py-2 text-sm rounded-md transition-colors font-medium ${
                selectedCity === 'medellin'
                  ? 'bg-[#4a9eff] text-white shadow-sm'
                  : 'text-[#6b7280] hover:text-[#1a2332]'
              }`}
            >
              Medellín
            </button>
            <button
              onClick={() => setSelectedCity('bogota')}
              className={`px-4 py-2 text-sm rounded-md transition-colors font-medium ${
                selectedCity === 'bogota'
                  ? 'bg-[#4a9eff] text-white shadow-sm'
                  : 'text-[#6b7280] hover:text-[#1a2332]'
              }`}
            >
              Bogotá
            </button>
          </div>
        </div>

        <div className="flex bg-white border border-[#e0e4e8] rounded-lg p-1 shadow-sm">
          <button
            onClick={() => setViewMode('map')}
            className={`px-4 py-2 text-sm rounded-md transition-colors font-medium ${
              viewMode === 'map'
                ? 'bg-[#4a9eff] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#1a2332]'
            }`}
          >
            Vista Mapa
          </button>
          <button
            onClick={() => setViewMode('list')}
            className={`px-4 py-2 text-sm rounded-md transition-colors font-medium ${
              viewMode === 'list'
                ? 'bg-[#4a9eff] text-white shadow-sm'
                : 'text-[#6b7280] hover:text-[#1a2332]'
            }`}
          >
            Vista Lista
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#dbeafe]">
              <MapPin className="w-5 h-5 text-[#1e40af]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Total Geozonas</p>
              <p className="text-2xl font-semibold text-[#1a2332]">
                {currentGeozonas.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#d1fae5]">
              <Circle className="w-5 h-5 text-[#065f46]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Zonas Activas</p>
              <p className="text-2xl font-semibold text-[#1a2332]">
                {currentGeozonas.filter((z) => z.status === 'Activa').length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#fef3c7]">
              <MapPin className="w-5 h-5 text-[#92400e]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Direcciones</p>
              <p className="text-2xl font-semibold text-[#1a2332]">
                {currentDirecciones.length}
              </p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#e0e7ff]">
              <Hexagon className="w-5 h-5 text-[#4338ca]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Área Total</p>
              <p className="text-2xl font-semibold text-[#1a2332]">
                {currentGeozonas
                  .reduce((acc, z) => acc + parseFloat(z.area), 0)
                  .toFixed(1)}{' '}
                km²
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Map Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Map Placeholder */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Mapa de Geozonas - {selectedCity === 'medellin' ? 'Medellín' : 'Bogotá'}
              </h2>
              <div className="flex items-center gap-2">
                <button className="p-2 text-[#6b7280] hover:text-[#1a2332] hover:bg-[#f9fafb] rounded transition-colors">
                  <Eye className="w-4 h-4" />
                </button>
                <button className="p-2 text-[#6b7280] hover:text-[#1a2332] hover:bg-[#f9fafb] rounded transition-colors">
                  <Edit2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="bg-[#f9fafb] border-2 border-dashed border-[#d1d5db] rounded-lg overflow-hidden">
              <GoogleMapComponent
                geozonas={currentGeozonas}
                direcciones={currentDirecciones}
                center={mapCenters[selectedCity]}
              />
            </div>
          </div>

          {/* Direcciones Registradas */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg shadow-sm">
            <div className="px-6 py-4 border-b border-[#e0e4e8] flex items-center justify-between">
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Direcciones Registradas
              </h2>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
                <input
                  type="text"
                  placeholder="Buscar dirección..."
                  className="w-64 bg-[#f9fafb] border border-[#d1d5db] rounded pl-10 pr-4 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-[#e0e4e8] text-xs uppercase text-[#6b7280] bg-[#f9fafb]">
                    <th className="text-left px-6 py-3 font-semibold">Dirección</th>
                    <th className="text-left px-6 py-3 font-semibold">Geozona</th>
                    <th className="text-left px-6 py-3 font-semibold">Coordenadas</th>
                    <th className="text-left px-6 py-3 font-semibold">Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {currentDirecciones.map((dir) => {
                    const zona = currentGeozonas.find((z) => z.id === dir.zona);
                    return (
                      <tr
                        key={dir.id}
                        className="border-b border-[#e0e4e8] hover:bg-[#f9fafb] transition-colors"
                      >
                        <td className="px-6 py-4 text-sm text-[#1a2332]">
                          {dir.address}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full"
                              style={{ backgroundColor: zona?.color }}
                            />
                            <span className="text-[#4a5568] font-medium">
                              {zona?.name.split(' - ')[1]}
                            </span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-[#6b7280] font-mono">
                          {dir.lat}, {dir.lng}
                        </td>
                        <td className="px-6 py-4 text-sm">
                          <div className="flex items-center gap-2">
                            <button className="p-1 text-[#4a9eff] hover:bg-[#dbeafe] rounded transition-colors">
                              <Eye className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-[#6b7280] hover:bg-[#f9fafb] rounded transition-colors">
                              <Edit2 className="w-4 h-4" />
                            </button>
                            <button className="p-1 text-[#ef4444] hover:bg-[#fee2e2] rounded transition-colors">
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Geozonas List */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm sticky top-6">
            <h2 className="text-lg font-semibold text-[#1a2332] mb-4">
              Geozonas Definidas
            </h2>

            <div className="space-y-3">
              {currentGeozonas.map((zona) => (
                <div
                  key={zona.id}
                  className="bg-[#f9fafb] border border-[#e0e4e8] rounded-lg p-4 hover:border-[#4a9eff] hover:bg-white transition-all cursor-pointer"
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-start gap-3">
                      <div
                        className="w-10 h-10 rounded-lg flex items-center justify-center"
                        style={{ backgroundColor: `${zona.color}20` }}
                      >
                        <div style={{ color: zona.color }}>
                          {getZoneIcon(zona.type)}
                        </div>
                      </div>
                      <div className="flex-1">
                        <h3 className="font-semibold text-[#1a2332] text-sm mb-1">
                          {zona.name}
                        </h3>
                        <p className="text-xs text-[#6b7280] font-mono">
                          {zona.id}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-1 rounded-full text-xs font-semibold ${
                        zona.status === 'Activa'
                          ? 'bg-[#d1fae5] text-[#065f46]'
                          : 'bg-[#f3f4f6] text-[#6b7280]'
                      }`}
                    >
                      {zona.status}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-2 mb-3">
                    <div className="bg-white rounded p-2 border border-[#e0e4e8]">
                      <p className="text-xs text-[#6b7280] font-medium">Tipo</p>
                      <p className="text-sm text-[#1a2332] font-semibold">
                        {zona.type}
                      </p>
                    </div>
                    <div className="bg-white rounded p-2 border border-[#e0e4e8]">
                      <p className="text-xs text-[#6b7280] font-medium">Área</p>
                      <p className="text-sm text-[#1a2332] font-semibold">
                        {zona.area}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-3 border-t border-[#e0e4e8]">
                    <div className="flex items-center gap-2 text-sm">
                      <MapPin className="w-4 h-4 text-[#6b7280]" />
                      <span className="text-[#1a2332] font-semibold">
                        {zona.addresses}
                      </span>
                      <span className="text-[#6b7280]">direcciones</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <button className="p-1.5 text-[#6b7280] hover:text-[#1a2332] hover:bg-white rounded transition-colors">
                        <Edit2 className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1.5 text-[#ef4444] hover:bg-[#fee2e2] rounded transition-colors">
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <button className="w-full mt-4 px-4 py-2.5 bg-white border-2 border-dashed border-[#d1d5db] text-[#6b7280] rounded-lg hover:border-[#4a9eff] hover:text-[#4a9eff] hover:bg-[#f9fafb] transition-colors font-medium">
              <Plus className="w-4 h-4 inline mr-2" />
              Crear Nueva Geozona
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}