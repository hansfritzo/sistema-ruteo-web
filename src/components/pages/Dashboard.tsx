import { TrendingUp, TrendingDown, Truck, Users, Route, Clock } from 'lucide-react';

export function Dashboard() {
  const stats = [
    {
      label: 'Rutas Activas',
      value: '24',
      change: '+12%',
      trend: 'up',
      icon: Route,
      color: 'text-[#4a9eff]',
      bgColor: 'bg-[#4a9eff]/20',
    },
    {
      label: 'Vehículos en Ruta',
      value: '18',
      change: '+8%',
      trend: 'up',
      icon: Truck,
      color: 'text-[#5fb85f]',
      bgColor: 'bg-[#5fb85f]/20',
    },
    {
      label: 'Conductores Activos',
      value: '32',
      change: '-3%',
      trend: 'down',
      icon: Users,
      color: 'text-[#f0ad4e]',
      bgColor: 'bg-[#f0ad4e]/20',
    },
    {
      label: 'Tiempo Promedio',
      value: '2.4h',
      change: '-15%',
      trend: 'up',
      icon: Clock,
      color: 'text-[#5fc9bf]',
      bgColor: 'bg-[#5fc9bf]/20',
    },
  ];

  const recentRoutes = [
    { id: 'RT-001', origin: 'Centro Distribución A', destination: 'Zona Norte', status: 'En progreso', progress: 65 },
    { id: 'RT-002', origin: 'Centro Distribución B', destination: 'Zona Sur', status: 'Completado', progress: 100 },
    { id: 'RT-003', origin: 'Centro Distribución A', destination: 'Zona Este', status: 'En progreso', progress: 42 },
    { id: 'RT-004', origin: 'Centro Distribución C', destination: 'Zona Oeste', status: 'Planificado', progress: 0 },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
        {stats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-[#e0e4e8] rounded-lg p-5 hover:border-[#4a9eff] transition-all hover:shadow-lg hover:shadow-[#4a9eff]/20 group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-xs text-[#6b7280] mb-2 font-medium">{stat.label}</p>
                <p className="text-2xl font-bold text-[#1a2332] mb-1">{stat.value}</p>
                <p
                  className={`text-xs flex items-center gap-1 font-semibold ${
                    stat.trend === 'up' ? 'text-[#10b981]' : 'text-[#ef4444]'
                  }`}
                >
                  {stat.trend === 'up' ? (
                    <TrendingUp className="w-3 h-3" />
                  ) : (
                    <TrendingDown className="w-3 h-3" />
                  )}
                  {stat.change}
                </p>
              </div>
              <div className={`p-3 rounded-lg ${stat.bgColor} group-hover:scale-110 transition-transform duration-200`}>
                <stat.icon className={`w-5 h-5 ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Recent Routes Table */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-[#e0e4e8]">
          <h2 className="text-lg font-semibold text-[#1a2332]">Rutas Recientes</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-[#e0e4e8] text-xs uppercase text-[#6b7280] bg-[#f9fafb]">
                <th className="text-left px-6 py-3 font-semibold">ID Ruta</th>
                <th className="text-left px-6 py-3 font-semibold">Origen</th>
                <th className="text-left px-6 py-3 font-semibold">Destino</th>
                <th className="text-left px-6 py-3 font-semibold">Estado</th>
                <th className="text-left px-6 py-3 font-semibold">Progreso</th>
              </tr>
            </thead>
            <tbody>
              {recentRoutes.map((route) => (
                <tr
                  key={route.id}
                  className="border-b border-[#e0e4e8] hover:bg-[#f9fafb] transition-colors"
                >
                  <td className="px-6 py-4 text-sm text-[#1a2332] font-mono font-semibold">
                    {route.id}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {route.origin}
                  </td>
                  <td className="px-6 py-4 text-sm text-[#4a5568]">
                    {route.destination}
                  </td>
                  <td className="px-6 py-4 text-sm">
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
                  </td>
                  <td className="px-6 py-4 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex-1 h-2 bg-[#e5e7eb] rounded-full overflow-hidden">
                        <div
                          className="h-full bg-[#4a9eff] transition-all"
                          style={{ width: `${route.progress}%` }}
                        />
                      </div>
                      <span className="text-xs text-[#6b7280] w-10 text-right font-semibold">
                        {route.progress}%
                      </span>
                    </div>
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