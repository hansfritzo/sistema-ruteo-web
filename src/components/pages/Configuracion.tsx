import { Settings, User, Bell, Shield, Palette, Save } from 'lucide-react';

export function Configuracion() {
  return (
    <div className="p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Configuración</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Personaliza el sistema según tus preferencias
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Settings Sections */}
        <div className="lg:col-span-2 space-y-6">
          {/* User Profile */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <User className="w-5 h-5 text-[#4a9eff]" />
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Perfil de Usuario
              </h2>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                    Nombre
                  </label>
                  <input
                    type="text"
                    defaultValue="Administrador"
                    className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                    Apellido
                  </label>
                  <input
                    type="text"
                    defaultValue="Sistema"
                    className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Email
                </label>
                <input
                  type="email"
                  defaultValue="admin@sistema-ruteo.com"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">Rol</label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
                  <option>Administrador</option>
                  <option>Supervisor</option>
                  <option>Operador</option>
                </select>
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Bell className="w-5 h-5 text-[#4a9eff]" />
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Notificaciones
              </h2>
            </div>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded hover:bg-white hover:border-[#4a9eff] transition-colors cursor-pointer">
                <div>
                  <p className="text-sm text-[#1a2332] font-medium">
                    Rutas completadas
                  </p>
                  <p className="text-xs text-[#6b7280] mt-1">
                    Notificar cuando una ruta se complete
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded hover:bg-white hover:border-[#4a9eff] transition-colors cursor-pointer">
                <div>
                  <p className="text-sm text-[#1a2332] font-medium">
                    Alertas de mantenimiento
                  </p>
                  <p className="text-xs text-[#6b7280] mt-1">
                    Recordatorios de mantenimiento próximo
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded hover:bg-white hover:border-[#4a9eff] transition-colors cursor-pointer">
                <div>
                  <p className="text-sm text-[#1a2332] font-medium">
                    Optimización disponible
                  </p>
                  <p className="text-xs text-[#6b7280] mt-1">
                    Cuando haya mejoras de ruta posibles
                  </p>
                </div>
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                />
              </label>

              <label className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded hover:bg-white hover:border-[#4a9eff] transition-colors cursor-pointer">
                <div>
                  <p className="text-sm text-[#1a2332] font-medium">
                    Reportes semanales
                  </p>
                  <p className="text-xs text-[#6b7280] mt-1">
                    Resumen semanal por email
                  </p>
                </div>
                <input
                  type="checkbox"
                  defaultChecked
                  className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                />
              </label>
            </div>
          </div>

          {/* Appearance */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Palette className="w-5 h-5 text-[#4a9eff]" />
              <h2 className="text-lg font-semibold text-[#1a2332]">Apariencia</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Tema
                </label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
                  <option>Oscuro (actual)</option>
                  <option>Claro</option>
                  <option>Automático</option>
                </select>
              </div>

              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Color de acento
                </label>
                <div className="grid grid-cols-6 gap-2">
                  {['#4a9eff', '#10b981', '#f59e0b', '#ef4444', '#14b8a6', '#8b5cf6'].map((color) => (
                    <button
                      key={color}
                      className="w-full h-10 rounded border-2 border-[#e0e4e8] hover:border-[#1a2332] transition-colors shadow-sm"
                      style={{ backgroundColor: color }}
                    />
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Tamaño de fuente
                </label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
                  <option>Pequeño</option>
                  <option>Normal</option>
                  <option>Grande</option>
                </select>
              </div>
            </div>
          </div>

          {/* Security */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-6">
              <Shield className="w-5 h-5 text-[#4a9eff]" />
              <h2 className="text-lg font-semibold text-[#1a2332]">Seguridad</h2>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Cambiar Contraseña
                </label>
                <input
                  type="password"
                  placeholder="Nueva contraseña"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>

              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Confirmar Contraseña
                </label>
                <input
                  type="password"
                  placeholder="Confirmar contraseña"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>

              <label className="flex items-center gap-3 text-sm text-[#4a5568] cursor-pointer pt-2 font-medium">
                <input
                  type="checkbox"
                  className="w-4 h-4 rounded border-[#d1d5db] bg-[#f9fafb] text-[#4a9eff] focus:ring-[#4a9eff] focus:ring-offset-0"
                />
                Requerir autenticación de dos factores
              </label>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
              <Save className="w-4 h-4" />
              Guardar Cambios
            </button>
            <button className="px-6 py-2.5 bg-white border border-[#d1d5db] text-[#6b7280] rounded hover:bg-[#f9fafb] hover:text-[#4a5568] transition-colors font-medium">
              Cancelar
            </button>
          </div>
        </div>

        {/* Info Panel */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 sticky top-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-6 h-6 text-[#4a9eff]" />
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Información del Sistema
              </h2>
            </div>

            <div className="space-y-4 text-sm">
              <div className="pb-4 border-b border-[#e0e4e8]">
                <p className="text-[#6b7280] text-xs mb-1 font-medium">Versión</p>
                <p className="text-[#1a2332] font-mono font-semibold">v2.4.1</p>
              </div>

              <div className="pb-4 border-b border-[#e0e4e8]">
                <p className="text-[#6b7280] text-xs mb-1 font-medium">Última actualización</p>
                <p className="text-[#1a2332] font-semibold">15 Enero 2026</p>
              </div>

              <div className="pb-4 border-b border-[#e0e4e8]">
                <p className="text-[#6b7280] text-xs mb-1 font-medium">Licencia</p>
                <p className="text-[#1a2332] font-semibold">Empresarial Pro</p>
              </div>

              <div className="pb-4 border-b border-[#e0e4e8]">
                <p className="text-[#6b7280] text-xs mb-1 font-medium">Usuarios activos</p>
                <p className="text-[#1a2332] font-semibold">12 / 25</p>
              </div>

              <div>
                <p className="text-[#6b7280] text-xs mb-2 font-medium">Almacenamiento</p>
                <div className="h-2 bg-[#e5e7eb] rounded-full overflow-hidden mb-2">
                  <div
                    className="h-full bg-[#4a9eff]"
                    style={{ width: '45%' }}
                  />
                </div>
                <p className="text-[#1a2332] text-xs font-semibold">4.5 GB / 10 GB</p>
              </div>
            </div>

            <div className="mt-6 p-4 bg-[#f9fafb] border border-[#e0e4e8] rounded">
              <p className="text-xs text-[#6b7280] mb-2 font-medium">Soporte Técnico</p>
              <p className="text-sm text-[#1a2332] font-semibold">soporte@sistema-ruteo.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
