import { Sparkles, Play, TrendingUp, MapPin, Clock, Fuel, History, Settings, Save, FileText } from 'lucide-react';

export function Optimizacion() {
  const optimizationResults = [
    {
      metric: 'Distancia Total',
      before: '245 km',
      after: '198 km',
      improvement: '-19%',
      icon: MapPin,
      color: 'text-[#4a9eff]',
    },
    {
      metric: 'Tiempo Estimado',
      before: '8.5 hrs',
      after: '6.8 hrs',
      improvement: '-20%',
      icon: Clock,
      color: 'text-[#10b981]',
    },
    {
      metric: 'Consumo Combustible',
      before: '85 L',
      after: '68 L',
      improvement: '-20%',
      icon: Fuel,
      color: 'text-[#f59e0b]',
    },
  ];

  return (
    <div className="p-6 space-y-6">
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
        {/* Left Column - Configuration */}
        <div className="space-y-6">
          {/* Optimization Options */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-5 hover:border-[#4a9eff]/50 transition-all shadow-sm">
            <h2 className="text-base font-semibold text-[#1a2332] mb-4">
              Parámetros de Optimización
            </h2>

            <div className="space-y-4">
              <div>
                <label className="block text-xs text-[#6b7280] mb-2 font-medium">
                  Objetivo Principal
                </label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white focus:ring-1 focus:ring-[#4a9eff]/50 transition-all">
                  <option>Minimizar distancia total</option>
                  <option>Minimizar tiempo de viaje</option>
                  <option>Minimizar consumo de combustible</option>
                  <option>Balancear carga entre vehículos</option>
                </select>
              </div>

              <div>
                <label className="block text-xs text-[#6b7280] mb-2 font-medium">
                  Algoritmo de Optimización
                </label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white focus:ring-1 focus:ring-[#4a9eff]/50 transition-all">
                  <option>Genetic Algorithm (Recomendado)</option>
                  <option>Simulated Annealing</option>
                  <option>Ant Colony Optimization</option>
                  <option>Nearest Neighbor Heuristic</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-[#6b7280] mb-2 font-medium">
                    Número de Vehículos
                  </label>
                  <input
                    type="number"
                    defaultValue="4"
                    min="1"
                    className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white focus:ring-1 focus:ring-[#4a9eff]/50 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-xs text-[#6b7280] mb-2 font-medium">
                    Puntos de Entrega
                  </label>
                  <input
                    type="number"
                    defaultValue="24"
                    min="1"
                    className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white focus:ring-1 focus:ring-[#4a9eff]/50 transition-all"
                  />
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label className="flex items-center gap-3 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                  />
                  Considerar ventanas de tiempo
                </label>
                <label className="flex items-center gap-3 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
                  <input
                    type="checkbox"
                    defaultChecked
                    className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                  />
                  Respetar capacidad de vehículos
                </label>
                <label className="flex items-center gap-3 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
                  <input
                    type="checkbox"
                    className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                  />
                  Evitar rutas con peaje
                </label>
              </div>
            </div>

            <button className="mt-6 w-full flex items-center justify-center gap-2 px-6 py-3 bg-gradient-to-r from-[#4a9eff] to-[#357abd] text-white rounded-lg hover:from-[#3a8eef] hover:to-[#2a6aad] transition-all shadow-lg shadow-[#4a9eff]/20 hover:shadow-xl hover:shadow-[#4a9eff]/30 font-medium">
              <Play className="w-5 h-5" />
              Ejecutar Optimización
            </button>
          </div>

          {/* Info Panel */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-5 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 rounded bg-[#dbeafe]">
                <Sparkles className="w-5 h-5 text-[#1e40af]" />
              </div>
              <h2 className="text-base font-semibold text-[#1a2332]">
                Información
              </h2>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="text-sm text-[#1a2332] font-semibold mb-2">
                  ¿Cómo funciona?
                </h3>
                <p className="text-xs text-[#6b7280] leading-relaxed">
                  El sistema utiliza algoritmos avanzados para encontrar la
                  mejor combinación de rutas que minimice costos operativos.
                </p>
              </div>

              <div className="border-t border-[#e0e4e8] pt-4">
                <h3 className="text-sm text-[#1a2332] font-semibold mb-3">
                  Factores considerados
                </h3>
                <ul className="space-y-2 text-xs text-[#6b7280]">
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4a9eff]"></span>
                    <span>Distancias entre puntos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4a9eff]"></span>
                    <span>Capacidad de vehículos</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4a9eff]"></span>
                    <span>Ventanas horarias</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#4a9eff]"></span>
                    <span>Tráfico en tiempo real</span>
                  </li>
                </ul>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div className="bg-[#d1fae5] rounded p-3 border border-[#a7f3d0]">
                  <p className="text-[#065f46] text-xs font-bold mb-1">
                    AHORRO
                  </p>
                  <p className="text-[#1a2332] text-xs font-semibold">
                    Hasta 25%
                  </p>
                </div>
                <div className="bg-[#dbeafe] rounded p-3 border border-[#bfdbfe]">
                  <p className="text-[#1e40af] text-xs font-bold mb-1">
                    EFICIENCIA
                  </p>
                  <p className="text-[#1a2332] text-xs font-semibold">
                    +30% velocidad
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right Column - Results */}
        <div className="space-y-6">
          {/* Results Comparison */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-5 shadow-sm">
            <h2 className="text-base font-semibold text-[#1a2332] mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-[#10b981]" />
              Resultados de Optimización
            </h2>

            <div className="space-y-3">
              {optimizationResults.map((result) => (
                <div
                  key={result.metric}
                  className="bg-[#f9fafb] border border-[#e0e4e8] rounded p-4 hover:border-[#4a9eff] hover:bg-white transition-colors"
                >
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="p-2 rounded bg-white border border-[#e0e4e8]">
                        <result.icon className={`w-4 h-4 ${result.color}`} />
                      </div>
                      <div>
                        <p className="text-sm text-[#1a2332] font-semibold">
                          {result.metric}
                        </p>
                        <p className="text-xs text-[#9ca3af] mt-0.5 font-medium">
                          Antes / Después
                        </p>
                      </div>
                    </div>
                    <span className="px-2.5 py-1 rounded-full text-xs bg-[#d1fae5] text-[#065f46] font-bold">
                      {result.improvement}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-white rounded p-3 border border-[#e0e4e8]">
                      <p className="text-xs text-[#6b7280] mb-1 font-medium">Antes</p>
                      <p className="text-base text-[#1a2332] font-bold">
                        {result.before}
                      </p>
                    </div>
                    <div className="bg-white rounded p-3 border-2 border-[#4a9eff]">
                      <p className="text-xs text-[#6b7280] mb-1 font-medium">Después</p>
                      <p className="text-base text-[#1a2332] font-bold">
                        {result.after}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-5 shadow-sm">
            <h2 className="text-base font-semibold text-[#1a2332] mb-4">
              Vista Previa de Rutas
            </h2>
            <div className="bg-[#f9fafb] border border-[#e0e4e8] rounded aspect-video flex items-center justify-center">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-3 rounded-full bg-[#dbeafe] flex items-center justify-center">
                  <MapPin className="w-8 h-8 text-[#1e40af]" />
                </div>
                <p className="text-sm text-[#1a2332] font-medium">
                  Mapa de rutas optimizadas
                </p>
                <p className="text-xs text-[#9ca3af] mt-1">
                  Se mostrará después de la optimización
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Exportar las herramientas del panel derecho
export const optimizacionRightPanelTools = [
  {
    id: 'history',
    label: 'Historial',
    icon: History,
    content: (
      <div className="space-y-3">
        <p className="text-xs text-[#6b7280] uppercase tracking-wide mb-4 font-semibold">Optimizaciones Recientes</p>
        {[
          { date: '2026-01-16 14:32', routes: 24, improvement: '22%' },
          { date: '2026-01-15 09:15', routes: 18, improvement: '18%' },
          { date: '2026-01-14 16:48', routes: 32, improvement: '25%' },
          { date: '2026-01-13 11:20', routes: 21, improvement: '19%' },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-[#f9fafb] border border-[#e0e4e8] rounded p-3 hover:border-[#4a9eff] hover:bg-white transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs text-[#6b7280] font-medium">{item.date}</span>
              <span className="text-xs text-[#065f46] bg-[#d1fae5] px-2 py-0.5 rounded font-bold">
                {item.improvement}
              </span>
            </div>
            <p className="text-sm text-[#1a2332] font-semibold">{item.routes} rutas optimizadas</p>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'presets',
    label: 'Configuraciones',
    icon: Settings,
    content: (
      <div className="space-y-3">
        <p className="text-xs text-[#6b7280] uppercase tracking-wide mb-4 font-semibold">Presets Guardados</p>
        {[
          { name: 'Entrega Rápida', desc: 'Minimiza tiempo' },
          { name: 'Ahorro Combustible', desc: 'Minimiza distancia' },
          { name: 'Balanceado', desc: 'Optimización mixta' },
          { name: 'Zona Norte', desc: 'Configuración regional' },
        ].map((preset, index) => (
          <button
            key={index}
            className="w-full bg-[#f9fafb] border border-[#e0e4e8] rounded p-3 hover:border-[#4a9eff] hover:bg-white transition-colors text-left"
          >
            <p className="text-sm text-[#1a2332] font-semibold mb-1">{preset.name}</p>
            <p className="text-xs text-[#6b7280]">{preset.desc}</p>
          </button>
        ))}
        <button className="w-full mt-4 px-3 py-2 bg-[#4a9eff] text-white text-sm rounded hover:bg-[#3a8eef] transition-colors font-medium shadow-sm">
          + Nuevo Preset
        </button>
      </div>
    ),
  },
  {
    id: 'templates',
    label: 'Plantillas',
    icon: FileText,
    content: (
      <div className="space-y-3">
        <p className="text-xs text-[#6b7280] uppercase tracking-wide mb-4 font-semibold">Plantillas de Ruta</p>
        {[
          { name: 'Ruta Diaria Estándar', routes: 12 },
          { name: 'Zona Industrial', routes: 8 },
          { name: 'Entrega Express', routes: 6 },
          { name: 'Recorrido Completo', routes: 24 },
        ].map((template, index) => (
          <div
            key={index}
            className="bg-[#f9fafb] border border-[#e0e4e8] rounded p-3 hover:border-[#4a9eff] hover:bg-white transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#1a2332] font-semibold">{template.name}</p>
                <p className="text-xs text-[#6b7280] mt-1">{template.routes} puntos</p>
              </div>
              <button className="text-xs text-white bg-[#4a9eff] hover:bg-[#3a8eef] px-2 py-1 rounded font-medium">
                Aplicar
              </button>
            </div>
          </div>
        ))}
      </div>
    ),
  },
  {
    id: 'export',
    label: 'Exportar',
    icon: Save,
    content: (
      <div className="space-y-4">
        <p className="text-xs text-[#6b7280] uppercase tracking-wide mb-4 font-semibold">Exportar Resultados</p>
        
        <div>
          <label className="block text-xs text-[#6b7280] mb-2 font-medium">Formato</label>
          <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] transition-colors">
            <option>PDF - Reporte Completo</option>
            <option>Excel - Datos Tabulares</option>
            <option>CSV - Datos Crudos</option>
            <option>JSON - Configuración</option>
          </select>
        </div>

        <div>
          <label className="block text-xs text-[#6b7280] mb-3 font-medium">Incluir</label>
          <div className="space-y-2">
            <label className="flex items-center gap-2 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff]"
              />
              Parámetros de optimización
            </label>
            <label className="flex items-center gap-2 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
              <input
                type="checkbox"
                defaultChecked
                className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff]"
              />
              Métricas antes/después
            </label>
            <label className="flex items-center gap-2 text-sm text-[#4a5568] cursor-pointer hover:text-[#1a2332] transition-colors font-medium">
              <input
                type="checkbox"
                className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff]"
              />
              Mapa de rutas
            </label>
          </div>
        </div>

        <button className="w-full px-4 py-2 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors font-medium shadow-sm">
          Exportar
        </button>
      </div>
    ),
  },
];
