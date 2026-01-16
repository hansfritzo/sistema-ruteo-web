import { useState, useRef } from 'react';
import { Sidebar } from '@/components/organisms/Sidebar';
import { RightPanel } from '@/components/organisms/RightPanel';
import { TopBar, TopBarAction } from '@/components/organisms/TopBar';
import { Dashboard } from '@/components/pages/Dashboard';
import { CrearRuta, CrearRutaRef } from '@/components/pages/CrearRuta';
import { VerRutas } from '@/components/pages/VerRutas';
import { Optimizacion, optimizacionRightPanelTools } from '@/components/pages/Optimizacion';
import { Flota } from '@/components/pages/Flota';
import { Mantenimiento } from '@/components/pages/Mantenimiento';
import { Conductores } from '@/components/pages/Conductores';
import { Reportes } from '@/components/pages/Reportes';
import { Configuracion } from '@/components/pages/Configuracion';
import { Geozonas } from '@/components/pages/Geozonas';
import {
  Plus,
  Save,
  Download,
  Upload,
  Printer,
  Filter,
  RefreshCw,
  Settings,
  Play,
  Calendar,
  BarChart3,
} from 'lucide-react';

export default function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const crearRutaRef = useRef<CrearRutaRef>(null);

  const renderView = () => {
    switch (activeView) {
      case 'dashboard':
        return <Dashboard />;
      case 'crear-ruta':
        return <CrearRuta ref={crearRutaRef} />;
      case 'ver-rutas':
        return <VerRutas />;
      case 'optimizacion':
        return <Optimizacion />;
      case 'geozonas':
        return <Geozonas />;
      case 'flota':
        return <Flota />;
      case 'mantenimiento':
        return <Mantenimiento />;
      case 'conductores':
        return <Conductores />;
      case 'reportes':
        return <Reportes />;
      case 'configuracion':
        return <Configuracion />;
      default:
        return <Dashboard />;
    }
  };

  // Determinar si mostrar el panel derecho según la vista activa
  const showRightPanel = activeView === 'optimizacion';

  // Configurar TopBar según la vista activa
  const getTopBarConfig = (): {
    title: string;
    breadcrumbs?: string[];
    actions?: TopBarAction[];
    showSearch?: boolean;
  } => {
    switch (activeView) {
      case 'dashboard':
        return {
          title: 'Dashboard',
          breadcrumbs: ['Inicio', 'Dashboard'],
          actions: [
            {
              id: 'refresh',
              label: 'Actualizar',
              icon: RefreshCw,
              onClick: () => console.log('Refrescar datos'),
              variant: 'secondary',
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Exportar como PDF', onClick: () => console.log('Export PDF') },
                { label: 'Exportar como Excel', onClick: () => console.log('Export Excel') },
                { label: 'Exportar como CSV', onClick: () => console.log('Export CSV') },
              ],
            },
            {
              id: 'settings',
              label: 'Configurar',
              icon: Settings,
              onClick: () => console.log('Configurar dashboard'),
              variant: 'secondary',
            },
          ],
          showSearch: false,
        };

      case 'crear-ruta':
        return {
          title: 'Crear Ruta',
          breadcrumbs: ['Ruteo', 'Crear Ruta'],
          actions: [
            {
              id: 'import',
              label: 'Importar',
              icon: Upload,
              onClick: () => crearRutaRef.current?.triggerImport(),
              variant: 'secondary',
            },
            {
              id: 'save-draft',
              label: 'Borrador',
              icon: Save,
              onClick: () => console.log('Guardar borrador'),
              variant: 'secondary',
            },
            {
              id: 'sep1',
              label: '',
              type: 'separator',
            },
            {
              id: 'create',
              label: 'Crear Ruta',
              icon: Plus,
              onClick: () => console.log('Crear ruta'),
              variant: 'primary',
            },
          ],
          showSearch: false,
        };

      case 'ver-rutas':
        return {
          title: 'Ver Rutas',
          breadcrumbs: ['Ruteo', 'Ver Rutas'],
          actions: [
            {
              id: 'filter',
              label: 'Filtrar',
              icon: Filter,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Rutas Activas', onClick: () => console.log('Filter active') },
                { label: 'Rutas Completadas', onClick: () => console.log('Filter completed') },
                { label: 'Rutas Pendientes', onClick: () => console.log('Filter pending') },
                { label: 'Todas las Rutas', onClick: () => console.log('Filter all') },
              ],
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar rutas'),
              variant: 'secondary',
            },
            {
              id: 'new-route',
              label: 'Nueva Ruta',
              icon: Plus,
              onClick: () => setActiveView('crear-ruta'),
              variant: 'primary',
            },
          ],
          showSearch: true,
        };

      case 'optimizacion':
        return {
          title: 'Optimización',
          breadcrumbs: ['Ruteo', 'Optimización'],
          actions: [
            {
              id: 'load-template',
              label: 'Plantilla',
              icon: Upload,
              onClick: () => console.log('Cargar plantilla'),
              variant: 'secondary',
            },
            {
              id: 'save-config',
              label: 'Guardar',
              icon: Save,
              onClick: () => console.log('Guardar configuración'),
              variant: 'secondary',
            },
            {
              id: 'sep1',
              label: '',
              type: 'separator',
            },
            {
              id: 'optimize',
              label: 'Optimizar',
              icon: Play,
              onClick: () => console.log('Ejecutar optimización'),
              variant: 'primary',
            },
          ],
          showSearch: false,
        };

      case 'geozonas':
        return {
          title: 'Geozonas',
          breadcrumbs: ['Ruteo', 'Geozonas'],
          actions: [
            {
              id: 'import',
              label: 'Importar',
              icon: Upload,
              onClick: () => console.log('Importar geozonas'),
              variant: 'secondary',
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar geozonas'),
              variant: 'secondary',
            },
            {
              id: 'add-geozona',
              label: 'Agregar Geozona',
              icon: Plus,
              onClick: () => console.log('Agregar geozona'),
              variant: 'primary',
            },
          ],
          showSearch: true,
        };

      case 'flota':
        return {
          title: 'Flota de Vehículos',
          breadcrumbs: ['Vehículos', 'Flota'],
          actions: [
            {
              id: 'filter',
              label: 'Filtrar',
              icon: Filter,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Todos', onClick: () => console.log('All vehicles') },
                { label: 'En Ruta', onClick: () => console.log('On route') },
                { label: 'Disponibles', onClick: () => console.log('Available') },
                { label: 'En Mantenimiento', onClick: () => console.log('Maintenance') },
              ],
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar flota'),
              variant: 'secondary',
            },
            {
              id: 'add-vehicle',
              label: 'Agregar Vehículo',
              icon: Plus,
              onClick: () => console.log('Agregar vehículo'),
              variant: 'primary',
            },
          ],
          showSearch: true,
        };

      case 'mantenimiento':
        return {
          title: 'Mantenimiento',
          breadcrumbs: ['Vehículos', 'Mantenimiento'],
          actions: [
            {
              id: 'calendar',
              label: 'Calendario',
              icon: Calendar,
              onClick: () => console.log('Ver calendario'),
              variant: 'secondary',
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar mantenimientos'),
              variant: 'secondary',
            },
            {
              id: 'schedule',
              label: 'Programar',
              icon: Plus,
              onClick: () => console.log('Programar mantenimiento'),
              variant: 'primary',
            },
          ],
          showSearch: true,
        };

      case 'conductores':
        return {
          title: 'Conductores',
          breadcrumbs: ['Conductores'],
          actions: [
            {
              id: 'filter',
              label: 'Filtrar',
              icon: Filter,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Todos', onClick: () => console.log('All drivers') },
                { label: 'Activos', onClick: () => console.log('Active') },
                { label: 'En Ruta', onClick: () => console.log('On route') },
                { label: 'Disponibles', onClick: () => console.log('Available') },
              ],
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar conductores'),
              variant: 'secondary',
            },
            {
              id: 'add-driver',
              label: 'Agregar Conductor',
              icon: Plus,
              onClick: () => console.log('Agregar conductor'),
              variant: 'primary',
            },
          ],
          showSearch: true,
        };

      case 'reportes':
        return {
          title: 'Reportes',
          breadcrumbs: ['Reportes'],
          actions: [
            {
              id: 'date-range',
              label: 'Periodo',
              icon: Calendar,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Hoy', onClick: () => console.log('Today') },
                { label: 'Esta Semana', onClick: () => console.log('This week') },
                { label: 'Este Mes', onClick: () => console.log('This month') },
                { label: 'Personalizado', onClick: () => console.log('Custom') },
              ],
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              type: 'dropdown',
              variant: 'secondary',
              options: [
                { label: 'Exportar PDF', onClick: () => console.log('Export PDF') },
                { label: 'Exportar Excel', onClick: () => console.log('Export Excel') },
              ],
            },
            {
              id: 'print',
              label: 'Imprimir',
              icon: Printer,
              onClick: () => console.log('Imprimir reporte'),
              variant: 'secondary',
            },
            {
              id: 'generate',
              label: 'Generar Reporte',
              icon: BarChart3,
              onClick: () => console.log('Generar reporte'),
              variant: 'primary',
            },
          ],
          showSearch: false,
        };

      case 'configuracion':
        return {
          title: 'Configuración',
          breadcrumbs: ['Configuración'],
          actions: [
            {
              id: 'import',
              label: 'Importar',
              icon: Upload,
              onClick: () => console.log('Importar configuración'),
              variant: 'secondary',
            },
            {
              id: 'export',
              label: 'Exportar',
              icon: Download,
              onClick: () => console.log('Exportar configuración'),
              variant: 'secondary',
            },
            {
              id: 'sep1',
              label: '',
              type: 'separator',
            },
            {
              id: 'save',
              label: 'Guardar Cambios',
              icon: Save,
              onClick: () => console.log('Guardar configuración'),
              variant: 'primary',
            },
          ],
          showSearch: false,
        };

      default:
        return {
          title: 'Dashboard',
          breadcrumbs: ['Inicio'],
          actions: [],
        };
    }
  };

  const topBarConfig = getTopBarConfig();

  return (
    <div className="flex h-screen bg-[#1a2332] overflow-hidden">
      {/* Sidebar */}
      <Sidebar activeView={activeView} onViewChange={setActiveView} />

      {/* Main Content Area with TopBar */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* TopBar */}
        <TopBar
          title={topBarConfig.title}
          breadcrumbs={topBarConfig.breadcrumbs}
          actions={topBarConfig.actions}
          showSearch={topBarConfig.showSearch}
          onSearch={(query: string) => console.log('Buscar:', query)}
        />

        {/* Content */}
        <div className="flex-1 overflow-y-auto bg-[#f5f7fa]">
          {renderView()}
        </div>
      </div>

      {/* Right Panel - Shown only for specific views */}
      {showRightPanel && <RightPanel tools={optimizacionRightPanelTools} />}
    </div>
  );
}