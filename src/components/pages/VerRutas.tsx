import { Search, Filter, MapPin, Clock, Truck, MoreVertical } from 'lucide-react';

export function VerRutas() {
  const routes = [
    {
      id: 'RT-001',
      name: 'Ruta Norte - Entregas',
      vehicle: 'ABC-123',
      driver: 'Juan Pérez',
      status: 'En progreso',
      progress: 65,
      stops: 8,
      completed: 5,
      distance: '45 km',
      estimatedTime: '2.5h',
    },
    {
      id: 'RT-002',
      name: 'Ruta Sur - Distribución',
      vehicle: 'DEF-456',
      driver: 'María González',
      status: 'Completado',
      progress: 100,
      stops: 12,
      completed: 12,
      distance: '67 km',
      estimatedTime: '3.2h',
    },
    {
      id: 'RT-003',
      name: 'Ruta Este - Express',
      vehicle: 'GHI-789',
      driver: 'Carlos Rodríguez',
      status: 'En progreso',
      progress: 42,
      stops: 6,
      completed: 2,
      distance: '32 km',
      estimatedTime: '1.8h',
    },
    {
      id: 'RT-004',
      name: 'Ruta Oeste - Recolección',
      vehicle: 'JKL-012',
      driver: 'Ana Martínez',
      status: 'Planificado',
      progress: 0,
      stops: 10,
      completed: 0,
      distance: '54 km',
      estimatedTime: '2.9h',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Rutas Registradas</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Administra y monitorea todas las rutas del sistema
          </p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#9ca3af]" />
            <input
              type="text"
              placeholder="Buscar por ID, nombre, conductor o vehículo..."
              className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded pl-10 pr-4 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#d1d5db] text-[#4a5568] rounded hover:bg-[#f9fafb] hover:border-[#4a9eff] transition-colors font-medium">
            <Filter className="w-4 h-4" />
            Filtros
          </button>
        </div>
      </div>

      {/* Routes Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {routes.map((route) => (
          <div
            key={route.id}
            className="bg-white border border-[#e0e4e8] rounded-lg hover:border-[#4a9eff] hover:shadow-md transition-all"
          >
            {/* Card Header */}
            <div className="flex items-center justify-between p-4 border-b border-[#e0e4e8]">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded bg-[#dbeafe] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#1e40af]" />
                </div>
                <div>
                  <h3 className="font-semibold text-[#1a2332]">{route.name}</h3>
                  <p className="text-xs text-[#6b7280] font-mono">
                    {route.id}
                  </p>
                </div>
              </div>
              <button className="p-2 text-[#6b7280] hover:text-[#1a2332] hover:bg-[#f9fafb] rounded transition-colors">
                <MoreVertical className="w-4 h-4" />
              </button>
            </div>

            {/* Card Content */}
            <div className="p-4 space-y-4">
              {/* Status and Progress */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <span
                    className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                      route.status === 'Completado'
                        ? 'bg-[#d1fae5] text-[#065f46]'
                        : route.status === 'En progreso'
                        ? 'bg-[#dbeafe] text-[#1e40af]'
                        : 'bg-[#f3f4f6] text-[#4a5568]'
                    }`}
                  >
                    {route.status}
                  </span>
                  <span className="text-sm text-[#6b7280] font-medium">
                    {route.completed}/{route.stops} paradas
                  </span>
                </div>
                <div className="h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#4a9eff] transition-all"
                    style={{ width: `${route.progress}%` }}
                  />
                </div>
              </div>

              {/* Route Details */}
              <div className="grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-sm">
                  <Truck className="w-4 h-4 text-[#6b7280]" />
                  <div>
                    <p className="text-[#6b7280] text-xs font-medium">Vehículo</p>
                    <p className="text-[#1a2332] font-semibold">{route.vehicle}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <Clock className="w-4 h-4 text-[#6b7280]" />
                  <div>
                    <p className="text-[#6b7280] text-xs font-medium">Tiempo Est.</p>
                    <p className="text-[#1a2332] font-semibold">{route.estimatedTime}</p>
                  </div>
                </div>
              </div>

              {/* Driver and Distance */}
              <div className="flex items-center justify-between pt-3 border-t border-[#e0e4e8]">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-[#d1fae5] flex items-center justify-center">
                    <span className="text-xs text-[#065f46] font-bold">
                      {route.driver.split(' ').map((n) => n[0]).join('')}
                    </span>
                  </div>
                  <div>
                    <p className="text-xs text-[#6b7280] font-medium">Conductor</p>
                    <p className="text-sm text-[#1a2332] font-semibold">{route.driver}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-xs text-[#6b7280] font-medium">Distancia</p>
                  <p className="text-sm text-[#1a2332] font-bold">
                    {route.distance}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}