import { Wrench, Calendar, AlertCircle, CheckCircle, Clock, Plus } from 'lucide-react';

export function Mantenimiento() {
  const maintenanceRecords = [
    {
      vehicle: 'ABC-123',
      type: 'Preventivo',
      description: 'Cambio de aceite y filtros',
      status: 'Completado',
      date: '2026-01-10',
      nextDate: '2026-04-10',
      cost: '€ 250',
      technician: 'Taller Central',
    },
    {
      vehicle: 'DEF-456',
      type: 'Correctivo',
      description: 'Reparación sistema de frenos',
      status: 'En proceso',
      date: '2026-01-14',
      nextDate: '-',
      cost: '€ 680',
      technician: 'Taller Central',
    },
    {
      vehicle: 'GHI-789',
      type: 'Preventivo',
      description: 'Revisión general 50,000 km',
      status: 'Programado',
      date: '2026-01-20',
      nextDate: '2026-07-20',
      cost: '€ 450',
      technician: 'Taller Autorizado',
    },
    {
      vehicle: 'JKL-012',
      type: 'Preventivo',
      description: 'Cambio de neumáticos',
      status: 'Completado',
      date: '2026-01-08',
      nextDate: '2026-07-08',
      cost: '€ 890',
      technician: 'Neumáticos Express',
    },
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Completado':
        return 'bg-[#d1fae5] text-[#065f46]';
      case 'En proceso':
        return 'bg-[#dbeafe] text-[#1e40af]';
      case 'Programado':
        return 'bg-[#fef3c7] text-[#92400e]';
      default:
        return 'bg-[#f3f4f6] text-[#4a5568]';
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'Completado':
        return <CheckCircle className="w-4 h-4" />;
      case 'En proceso':
        return <Clock className="w-4 h-4" />;
      case 'Programado':
        return <Calendar className="w-4 h-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">
            Historial de Mantenimiento
          </h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Registra y programa el mantenimiento de vehículos
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
          <Plus className="w-4 h-4" />
          Programar Mantenimiento
        </button>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#d1fae5]">
              <CheckCircle className="w-5 h-5 text-[#065f46]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Completados</p>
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
              <p className="text-xs text-[#6b7280] font-medium">En Proceso</p>
              <p className="text-2xl font-semibold text-[#1a2332]">1</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#fef3c7]">
              <Calendar className="w-5 h-5 text-[#92400e]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Programados</p>
              <p className="text-2xl font-semibold text-[#1a2332]">1</p>
            </div>
          </div>
        </div>
        <div className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded bg-[#fee2e2]">
              <AlertCircle className="w-5 h-5 text-[#991b1b]" />
            </div>
            <div>
              <p className="text-xs text-[#6b7280] font-medium">Próximos (7 días)</p>
              <p className="text-2xl font-semibold text-[#1a2332]">3</p>
            </div>
          </div>
        </div>
      </div>

      {/* Maintenance Table */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-[#e0e4e8]">
          <h2 className="text-lg font-semibold text-[#1a2332]">
            Registros de Mantenimiento
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e0e4e8] text-xs uppercase text-[#6b7280] bg-[#f9fafb]">
                <th className="text-left px-6 py-3 font-semibold">Vehículo</th>
                <th className="text-left px-6 py-3 font-semibold">Tipo</th>
                <th className="text-left px-6 py-3 font-semibold">Descripción</th>
                <th className="text-left px-6 py-3 font-semibold">Estado</th>
                <th className="text-left px-6 py-3 font-semibold">Fecha</th>
                <th className="text-left px-6 py-3 font-semibold">
                  Próximo Mant.
                </th>
                <th className="text-left px-6 py-3 font-semibold">Costo</th>
                <th className="text-left px-6 py-3 font-semibold">Taller</th>
              </tr>
            </thead>
            <tbody>
              {maintenanceRecords.map((record, index) => (
                <tr
                  key={index}
                  className="border-b border-[#e0e4e8] hover:bg-[#f9fafb] transition-colors cursor-pointer"
                >
                  <td className="px-6 py-4 text-sm text-[#1a2332] font-mono font-semibold">
                    {record.vehicle}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`px-2.5 py-1 rounded-full text-xs font-semibold ${
                        record.type === 'Preventivo'
                          ? 'bg-[#dbeafe] text-[#1e40af]'
                          : 'bg-[#fef3c7] text-[#92400e]'
                      }`}
                    >
                      {record.type}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {record.description}
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <span
                      className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs w-fit font-semibold ${getStatusColor(
                        record.status
                      )}`}
                    >
                      {getStatusIcon(record.status)}
                      {record.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {new Date(record.date).toLocaleDateString('es-ES')}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {record.nextDate !== '-'
                      ? new Date(record.nextDate).toLocaleDateString('es-ES')
                      : '-'}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#1a2332] font-semibold">
                    {record.cost}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {record.technician}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Upcoming Maintenance Alert */}
      <div className="bg-[#fef3c7] border border-[#fcd34d] rounded-lg p-4 shadow-sm">
        <div className="flex items-start gap-3">
          <AlertCircle className="w-5 h-5 text-[#92400e] mt-0.5" />
          <div>
            <h3 className="text-sm font-semibold text-[#1a2332] mb-1">
              Mantenimientos Próximos
            </h3>
            <p className="text-sm text-[#4a5568]">
              Hay 3 vehículos que requieren mantenimiento en los próximos 7 días.
              Revisa el calendario para programar las citas.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}