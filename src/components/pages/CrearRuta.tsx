import { useState, useRef, useImperativeHandle, forwardRef } from 'react';
import { MapPin, Calendar, Clock, Truck, Save, X, Plus } from 'lucide-react';
import * as XLSX from 'xlsx';

interface WaypointData {
  id: number;
  address: string;
  referencia?: string;
  contacto?: string;
  telefono?: string;
}

export interface CrearRutaRef {
  triggerImport: () => void;
}

export const CrearRuta = forwardRef<CrearRutaRef>((props, ref) => {
  const [waypoints, setWaypoints] = useState<WaypointData[]>([
    { id: 1, address: '' },
    { id: 2, address: '' },
  ]);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useImperativeHandle(ref, () => ({
    triggerImport: () => {
      fileInputRef.current?.click();
    }
  }));

  const addWaypoint = () => {
    setWaypoints([...waypoints, { id: waypoints.length + 1, address: '' }]);
  };

  const removeWaypoint = (id: number) => {
    if (waypoints.length > 2) {
      setWaypoints(waypoints.filter((wp) => wp.id !== id));
    }
  };

  const handleFileImport = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const data = e.target?.result;
        const workbook = XLSX.read(data, { type: 'binary' });
        const sheetName = workbook.SheetNames[0];
        const sheet = workbook.Sheets[sheetName];
        const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 }) as any[][];

        // Asumimos que la primera fila son los encabezados
        const headers = jsonData[0];
        const rows = jsonData.slice(1);

        // Encontrar índices de columnas relevantes
        const addressIndex = headers.findIndex((h: string) => 
          h?.toLowerCase().includes('direcci') || 
          h?.toLowerCase().includes('direccion') ||
          h?.toLowerCase().includes('address')
        );
        const referenciaIndex = headers.findIndex((h: string) => 
          h?.toLowerCase().includes('referencia') || 
          h?.toLowerCase().includes('reference')
        );
        const contactoIndex = headers.findIndex((h: string) => 
          h?.toLowerCase().includes('contacto') || 
          h?.toLowerCase().includes('contact') ||
          h?.toLowerCase().includes('nombre')
        );
        const telefonoIndex = headers.findIndex((h: string) => 
          h?.toLowerCase().includes('telefono') || 
          h?.toLowerCase().includes('phone') ||
          h?.toLowerCase().includes('tel')
        );

        if (addressIndex === -1) {
          alert('El archivo Excel debe contener una columna de dirección (Dirección, Address, etc.)');
          return;
        }

        // Convertir las filas a waypoints
        const importedWaypoints: WaypointData[] = rows
          .filter(row => row[addressIndex]) // Solo filas con dirección
          .map((row, index) => ({
            id: index + 1,
            address: String(row[addressIndex] || ''),
            referencia: referenciaIndex !== -1 ? String(row[referenciaIndex] || '') : undefined,
            contacto: contactoIndex !== -1 ? String(row[contactoIndex] || '') : undefined,
            telefono: telefonoIndex !== -1 ? String(row[telefonoIndex] || '') : undefined,
          }));

        if (importedWaypoints.length > 0) {
          setWaypoints(importedWaypoints);
          alert(`${importedWaypoints.length} puntos de parada importados correctamente`);
        } else {
          alert('No se encontraron datos válidos en el archivo');
        }
      } catch (error) {
        console.error('Error al procesar el archivo:', error);
        alert('Error al procesar el archivo. Asegúrate de que sea un archivo Excel válido.');
      }
    };
    reader.readAsBinaryString(file);
    
    // Resetear el input para permitir cargar el mismo archivo nuevamente
    if (event.target) {
      event.target.value = '';
    }
  };

  return (
    <div className="p-6 space-y-6">
      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".xlsx,.xls"
        onChange={handleFileImport}
        className="hidden"
      />
      
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-semibold text-[#1a2332]">Crear Nueva Ruta</h1>
          <p className="text-sm text-[#6b7280] mt-1">
            Configura los puntos de parada y detalles de la ruta
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Form Section */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info Card */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1a2332] mb-4">
              Información Básica
            </h2>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Nombre de Ruta
                </label>
                <input
                  type="text"
                  placeholder="Ej: Ruta Norte - Entregas"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  Vehículo Asignado
                </label>
                <select className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors">
                  <option>Camión - ABC-123</option>
                  <option>Camión - DEF-456</option>
                  <option>Camioneta - GHI-789</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  Fecha
                </label>
                <input
                  type="date"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>
              <div>
                <label className="block text-sm text-[#4a5568] mb-2 font-medium">
                  <Clock className="w-4 h-4 inline mr-1" />
                  Hora de Inicio
                </label>
                <input
                  type="time"
                  className="w-full bg-[#f9fafb] border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] focus:outline-none focus:border-[#4a9eff] focus:bg-white transition-colors"
                />
              </div>
            </div>
          </div>

          {/* Waypoints Card */}
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 shadow-sm">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-lg font-semibold text-[#1a2332]">
                Puntos de Parada
              </h2>
              <button
                onClick={addWaypoint}
                className="flex items-center gap-2 px-3 py-1.5 bg-[#4a9eff] text-white text-sm rounded hover:bg-[#3a8eef] transition-colors shadow-sm"
              >
                <Plus className="w-4 h-4" />
                Agregar Punto
              </button>
            </div>

            <div className="space-y-3">
              {waypoints.map((waypoint, index) => (
                <div key={waypoint.id} className="border border-[#e0e4e8] rounded-lg p-3 bg-[#f9fafb]">
                  <div className="flex items-start gap-3">
                    <div className="flex items-center justify-center w-8 h-8 rounded-full bg-[#dbeafe] text-[#1e40af] text-sm font-semibold flex-shrink-0 mt-1">
                      {index + 1}
                    </div>
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        value={waypoint.address}
                        onChange={(e) => {
                          const newWaypoints = [...waypoints];
                          newWaypoints[index].address = e.target.value;
                          setWaypoints(newWaypoints);
                        }}
                        placeholder={
                          index === 0
                            ? 'Dirección de origen'
                            : index === waypoints.length - 1
                            ? 'Dirección de destino'
                            : 'Punto intermedio'
                        }
                        className="w-full bg-white border border-[#d1d5db] rounded px-3 py-2 text-sm text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] transition-colors"
                      />
                      
                      {/* Mostrar campos adicionales si existen */}
                      {(waypoint.referencia || waypoint.contacto || waypoint.telefono) && (
                        <div className="grid grid-cols-3 gap-2">
                          {waypoint.referencia && (
                            <input
                              type="text"
                              value={waypoint.referencia}
                              onChange={(e) => {
                                const newWaypoints = [...waypoints];
                                newWaypoints[index].referencia = e.target.value;
                                setWaypoints(newWaypoints);
                              }}
                              placeholder="Referencia"
                              className="w-full bg-white border border-[#d1d5db] rounded px-2 py-1.5 text-xs text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] transition-colors"
                            />
                          )}
                          {waypoint.contacto && (
                            <input
                              type="text"
                              value={waypoint.contacto}
                              onChange={(e) => {
                                const newWaypoints = [...waypoints];
                                newWaypoints[index].contacto = e.target.value;
                                setWaypoints(newWaypoints);
                              }}
                              placeholder="Contacto"
                              className="w-full bg-white border border-[#d1d5db] rounded px-2 py-1.5 text-xs text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] transition-colors"
                            />
                          )}
                          {waypoint.telefono && (
                            <input
                              type="text"
                              value={waypoint.telefono}
                              onChange={(e) => {
                                const newWaypoints = [...waypoints];
                                newWaypoints[index].telefono = e.target.value;
                                setWaypoints(newWaypoints);
                              }}
                              placeholder="Teléfono"
                              className="w-full bg-white border border-[#d1d5db] rounded px-2 py-1.5 text-xs text-[#1a2332] placeholder-[#9ca3af] focus:outline-none focus:border-[#4a9eff] transition-colors"
                            />
                          )}
                        </div>
                      )}
                    </div>
                    {waypoints.length > 2 && (
                      <button
                        onClick={() => removeWaypoint(waypoint.id)}
                        className="p-2 text-[#6b7280] hover:text-[#ef4444] hover:bg-[#fef2f2] rounded transition-colors flex-shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3">
            <button className="flex items-center gap-2 px-6 py-2.5 bg-[#4a9eff] text-white rounded hover:bg-[#3a8eef] transition-colors shadow-sm font-medium">
              <Save className="w-4 h-4" />
              Guardar Ruta
            </button>
            <button className="px-6 py-2.5 bg-white text-[#6b7280] border border-[#d1d5db] rounded hover:bg-[#f9fafb] hover:text-[#4a5568] transition-colors font-medium">
              Cancelar
            </button>
          </div>
        </div>

        {/* Map Placeholder Section */}
        <div className="lg:col-span-1">
          <div className="bg-white border border-[#e0e4e8] rounded-lg p-6 sticky top-6 shadow-sm">
            <h2 className="text-lg font-semibold text-[#1a2332] mb-4">
              Vista Previa del Mapa
            </h2>
            <div className="bg-[#f9fafb] border border-[#e0e4e8] rounded-lg h-96 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-[#9ca3af] mx-auto mb-3" />
                <p className="text-sm text-[#6b7280] font-medium">
                  El mapa se mostrará aquí
                </p>
                <p className="text-xs text-[#9ca3af] mt-1">
                  Agrega puntos de parada para visualizar la ruta
                </p>
              </div>
            </div>

            {/* Route Summary */}
            <div className="mt-4 space-y-3">
              <div className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded">
                <span className="text-sm text-[#6b7280] font-medium">Distancia Total</span>
                <span className="text-sm text-[#1a2332] font-semibold">--</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded">
                <span className="text-sm text-[#6b7280] font-medium">Tiempo Estimado</span>
                <span className="text-sm text-[#1a2332] font-semibold">--</span>
              </div>
              <div className="flex items-center justify-between p-3 bg-[#f9fafb] border border-[#e0e4e8] rounded">
                <span className="text-sm text-[#6b7280] font-medium">Paradas</span>
                <span className="text-sm text-[#1a2332] font-semibold">
                  {waypoints.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});