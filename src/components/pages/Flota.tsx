import { Truck, AlertCircle, CheckCircle, Clock, Search, Plus } from 'lucide-react';

export function Flota() {
  const vehicles = [
    {
      id: 'ABC-123',
      type: 'Camión',
      model: 'Volvo FH16',
      capacity: '18 ton',
      status: 'Disponible',
      location: 'Centro Distribución A',
      lastMaintenance: '2026-01-10',
      nextMaintenance: '2026-02-10',
      mileage: '45,234 km',
    },
    {
      id: 'DEF-456',
      type: 'Camión',
      model: 'Mercedes Actros',
      capacity: '20 ton',
      status: 'En ruta',
      location: 'Zona Norte',
      lastMaintenance: '2026-01-05',
      nextMaintenance: '2026-02-05',
      mileage: '38,921 km',
    },
    {
      id: 'GHI-789',
      type: 'Camioneta',
      model: 'Ford Transit',
      capacity: '3 ton',
      status: 'En ruta',
      location: 'Zona Este',
      lastMaintenance: '2025-12-28',
      nextMaintenance: '2026-01-28',
      mileage: '62,145 km',
    },
    {
      id: 'JKL-012',
      type: 'Camión',
      model: 'Scania R450',
      capacity: '16 ton',
      status: 'Mantenimiento',
      location: 'Taller Principal',
      lastMaintenance: '2026-01-14',
      nextMaintenance: '2026-02-14',
      mileage: '52,678 km',
    },
    {
      id: 'MNO-345',
      type: 'Camioneta',
      model: 'Iveco Daily',
      capacity: '4 ton',
      status: 'Disponible',
      location: 'Centro Distribución B',
      lastMaintenance: '2026-01-08',
      nextMaintenance: '2026-02-08',
      mileage: '29,543 km',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Disponible':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'En ruta':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'Mantenimiento':
        return 'bg-[#fef3c7] text-[#92400e]';
      default:
        return 'bg-[#f3f4f6] text-[#4a5568]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Disponible':
        return <CheckCircle className="w-4 h-4" />;
      case 'En ruta':
        return <Clock className="w-4 h-4" />;
      case 'Mantenimiento':
        return <AlertCircle className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Gestión de Flota</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Administra y monitorea todos los vehículos
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
          <Plus className="w-4 h-4" />
          Agregar Vehículo
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#dbeafe]">
              <Truck className="w-5 h-5 text-[#1e40af]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Total Vehículos</p>
              <p className="text-2xl font-semibold text-[#1a2332]">5</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#d1fae5]">
              <CheckCircle className="w-5 h-5 text-[#065f46]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Disponibles</p>
              <p className="text-2xl font-semibold text-[#1a2332]">2</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#dbeafe]">
              <Clock className="w-5 h-5 text-[#1e40af]" />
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
              <AlertCircle className="w-5 h-5 text-[#92400e]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Mantenimiento</p>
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
            placeholder="Buscar por placa, modelo, tipo..."
            className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded pl-10 pr-4 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
          />
        </div>
      </div>

      {/* Vehicles Table */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e0e4e8] text-xs uppercase text-[#6b7280] bg-[#f9fafb]">
                <th className="text-left px-6 py-3 font-semibold">Placa</th>
                <th className="text-left px-6 py-3 font-semibold">Tipo</th>
                <th className="text-left px-6 py-3 font-semibold">Modelo</th>
                <th className="text-left px-6 py-3 font-semibold">Capacidad</th>
                <th className="text-left px-6 py-3 font-semibold">Estado</th>
                <th className="text-left px-6 py-3 font-semibold">Ubicación</th>
                <th className="text-left px-6 py-3 font-semibold">Kilometraje</th>
                <th className="text-left px-6 py-3 font-semibold">Próximo Mant.</th>
              </tr>
            </thead>
            <tbody>
              {vehicles.map((vehicle) => (
                <tr
                  key={vehicle.id}
                  className="border-b border-[#e0e4e8] hover:bg-[#f9fafb] transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4 text-sm text-[#1a2332] font-mono font-semibold">
                    {vehicle.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {vehicle.type}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {vehicle.model}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {vehicle.capacity}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs w-fit font-semibold ${getStatusColor(
                        vehicle.status
                      )}`}
                    >
                      {getStatusIcon(vehicle.status)}
                      {vehicle.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {vehicle.location}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {vehicle.mileage}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {new Date(vehicle.nextMaintenance).toLocaleDateString('es-ES')}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}