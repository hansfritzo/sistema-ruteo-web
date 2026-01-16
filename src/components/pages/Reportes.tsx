import { FileText, Download, Calendar, TrendingUp, BarChart3 } from 'lucide-react';

export function Reportes() {
  const reports = [
    {
      title: 'Resumen Mensual de Rutas',
      description: 'Estadísticas completas de todas las rutas del mes',
      period: 'Enero 2026',
      type: 'PDF',
      size: '2.4 MB',
      date: '2026-01-15',
    },
    {
      title: 'Análisis de Eficiencia de Flota',
      description: 'Métricas de rendimiento por vehículo',
      period: 'Enero 2026',
      type: 'Excel',
      size: '1.8 MB',
      date: '2026-01-15',
    },
    {
      title: 'Reporte de Combustible',
      description: 'Consumo y costos de combustible por ruta',
      period: 'Diciembre 2025',
      type: 'PDF',
      size: '1.2 MB',
      date: '2025-12-31',
    },
    {
      title: 'Desempeño de Conductores',
      description: 'Evaluación y métricas de conductores',
      period: 'Q4 2025',
      type: 'Excel',
      size: '3.1 MB',
      date: '2025-12-31',
    },
  ];

  const quickStats = [
    { label: 'Rutas Completadas', value: '1,234', change: '+8%' },
    { label: 'Km Recorridos', value: '45,678', change: '+12%' },
    { label: 'Tiempo Total', value: '2,345h', change: '-5%' },
    { label: 'Ahorro Estimado', value: '$12,450', change: '+15%' },
  ];

  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Reportes</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Genera y descarga reportes analíticos
          </p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
          <FileText className="w-4 h-4" />
          Generar Nuevo Reporte
        </button>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <div
            key={stat.label}
            className="bg-white border border-[#e0e4e8] rounded-lg p-4 shadow-sm"
          >
            <div className="flex items-center justify-between mb-2">
              <p className="text-xs text-[#6b7280] uppercase font-medium">{stat.label}</p>
              <TrendingUp className="w-4 h-4 text-[#10b981]" />
            </div>
            <p className="text-2xl font-semibold text-[#1a2332] mb-1">
              {stat.value}
            </p>
            <p className="text-xs text-[#10b981] font-semibold">{stat.change} este mes</p>
          </div>
        ))}
      </div>

      {/* Report Generation */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
        <h2 className="text-lg font-semibold text-[#1a2332] mb-4">
          Generar Reporte Personalizado
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div>
            <label className="block text-sm text-[#4a5568] mb-2 font-medium">
              Tipo de Reporte
            </label>
            <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
              <option>Resumen de Rutas</option>
              <option>Análisis de Flota</option>
              <option>Consumo de Combustible</option>
              <option>Desempeño de Conductores</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#4a5568] mb-2 font-medium">
              Período
            </label>
            <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
              <option>Último mes</option>
              <option>Últimos 3 meses</option>
              <option>Último año</option>
              <option>Personalizado</option>
            </select>
          </div>
          <div>
            <label className="block text-sm text-[#4a5568] mb-2 font-medium">Formato</label>
            <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
              <option>PDF</option>
              <option>Excel</option>
              <option>CSV</option>
            </select>
          </div>
          <div className="flex items-end">
            <button className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
              <BarChart3 className="w-4 h-4" />
              Generar
            </button>
          </div>
        </div>
      </div>

      {/* Reports List */}
      <div className="bg-white border border-[#e0e4e8] rounded-lg shadow-sm">
        <div className="px-6 py-4 border-b border-[#e0e4e8]">
          <h2 className="text-lg font-semibold text-[#1a2332]">
            Reportes Generados
          </h2>
        </div>

        <div className="divide-y divide-[#e0e4e8]">
          {reports.map((report, index) => (
            <div
              key={index}
              className="p-6 hover:bg-[#f9fafb] transition-colors cursor-pointer"
            >
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-4 flex-1">
                  <div className="p-3 rounded bg-[#dbeafe]">
                    <FileText className="w-6 h-6 text-[#1e40af]" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-[#1a2332] mb-1">
                      {report.title}
                    </h3>
                    <p className="text-sm text-[#6b7280] mb-3">
                      {report.description}
                    </p>
                    <div className="flex items-center gap-4 text-xs text-[#6b7280]">
                      <span className="flex items-center gap-1 font-medium">
                        <Calendar className="w-3 h-3" />
                        {report.period}
                      </span>
                      <span className="px-2 py-0.5 bg-[#f3f4f6] text-[#4a5568] rounded font-semibold">
                        {report.type}
                      </span>
                      <span className="font-medium">{report.size}</span>
                      <span className="font-medium">
                        Generado:{' '}
                        {new Date(report.date).toLocaleDateString('es-ES')}
                      </span>
                    </div>
                  </div>
                </div>
                <button className="flex items-center gap-2 px-4 py-2 bg-white border border-[#d1d5db] text-[#4a5568] rounded hover:bg-[#4a9eff] hover:text-white hover:border-[#4a9eff] transition-colors ml-4 font-medium">
                  <Download className="w-4 h-4" />
                  Descargar
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}