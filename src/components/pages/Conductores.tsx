import { Users, Phone, Mail, MapPin, Search, Plus, Star } from 'lucide-react';

export function Conductores() {
  const drivers = [
    {
      id: '001',
      name: 'Juan Pérez',
      phone: '+34 612 345 678',
      email: 'juan.perez@empresa.com',
      license: 'C1-E',
      status: 'En ruta',
      currentVehicle: 'ABC-123',
      currentRoute: 'RT-001',
      rating: 4.8,
      completedRoutes: 245,
    },
    {
      id: '002',
      name: 'María González',
      phone: '+34 623 456 789',
      email: 'maria.gonzalez@empresa.com',
      license: 'C',
      status: 'Disponible',
      currentVehicle: '-',
      currentRoute: '-',
      rating: 4.9,
      completedRoutes: 312,
    },
    {
      id: '003',
      name: 'Carlos Rodríguez',
      phone: '+34 634 567 890',
      email: 'carlos.rodriguez@empresa.com',
      license: 'C1',
      status: 'En ruta',
      currentVehicle: 'GHI-789',
      currentRoute: 'RT-003',
      rating: 4.7,
      completedRoutes: 189,
    },
    {
      id: '004',
      name: 'Ana Martínez',
      phone: '+34 645 678 901',
      email: 'ana.martinez@empresa.com',
      license: 'C-E',
      status: 'Descanso',
      currentVehicle: '-',
      currentRoute: '-',
      rating: 4.9,
      completedRoutes: 278,
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disponible':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'En ruta':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'Descanso':
        return 'bg-[#fef3c7] text-[#92400e]';
      default:
        return 'bg-[#f3f4f6] text-[#4a5568]';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">
            Gestión de Conductores
          </h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Administra el personal de conducción
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
          <Plus className="w-4 h-4" />
          Agregar Conductor
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#dbeafe]">
              <Users className="w-5 h-5 text-[#1e40af]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Total Conductores</p>
              <p className="text-2xl font-semibold text-[#1a2332]">4</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#d1fae5]">
              <MapPin className="w-5 h-5 text-[#065f46]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Disponibles</p>
              <p className="text-2xl font-semibold text-[#1a2332]">1</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#dbeafe]">
              <MapPin className="w-5 h-5 text-[#1e40af]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">En Ruta</p>
              <p className="text-2xl font-semibold text-[#1a2332]">2</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#fef3c7]">
              <Users className="w-5 h-5 text-[#92400e]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">En Descanso</p>
              <p className="text-2xl font-semibold text-[#1a2332]">1</p>
            </div>
          </div>
        </div>
      </div>

      {/* Search Bar */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
          <input
            type="text"
            placeholder="Buscar por nombre, licencia, vehículo..."
            className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded pl-10 pr-4 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Drivers Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {drivers.map((driver) => (
          <div
            key={driver.id}
            className="bg-white border border-[#e0e4e8] rounded-lg hover:border-[#4a9eff] hover:shadow-md transition-all"
          >
            <div className="p-5">
              {/* Header */}
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#dbeafe] flex items-center justify-center">
                    <span className="text-lg text-[#1e40af] font-semibold">
                      {driver.name
                        .split(' ')
                        .map((n) => n[0])
                        .join('')}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-[#1a2332]">{driver.name}</h3>
                    <p className="text-xs text-[#6b7280] font-mono">
                      ID: {driver.id}
                    </p>
                  </div>
                </div>
                <span className={`px-2.5 py-1 rounded-full text-xs font-semibold ${getStatusColor(driver.status)}`}>
                  {driver.status}
                </span>
              </div>

              {/* Contact Info */}
              <div className="space-y-2 mb-4 pb-4 border-b border-[#e0e4e8]">
                <div className="flex items-center gap-2 text-sm">
                  <Phone className="w-4 h-4 text-[#6b7280]" />
                  <span className="text-[#4a5568]">{driver.phone}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="w-4 h-4 text-[#6b7280]" />
                  <span className="text-[#4a5568]">{driver.email}</span>
                </div>
              </div>

              {/* Details Grid */}
              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <p className="text-xs text-[#6b7280] mb-1 font-medium">Licencia</p>
                  <p className="text-sm text-[#1a2332] font-semibold">
                    {driver.license}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6b7280] mb-1 font-medium">Vehículo Actual</p>
                  <p className="text-sm text-[#1a2332] font-mono font-semibold">
                    {driver.currentVehicle}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6b7280] mb-1 font-medium">Ruta Actual</p>
                  <p className="text-sm text-[#1a2332] font-mono font-semibold">
                    {driver.currentRoute}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#6b7280] mb-1 font-medium">Rutas Completadas</p>
                  <p className="text-sm text-[#1a2332] font-semibold">
                    {driver.completedRoutes}
                  </p>
                </div>
              </div>

              {/* Rating */}
              <div className="flex items-center gap-2 pt-3 border-t border-[#e0e4e8]">
                <Star className="w-4 h-4 text-[#f59e0b] fill-[#f59e0b]" />
                <span className="text-sm text-[#1a2332] font-semibold">
                  {driver.rating}
                </span>
                <span className="text-xs text-[#6b7280]">/ 5.0</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}