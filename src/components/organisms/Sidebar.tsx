import { useState } from 'react';
import {
  LayoutDashboard,
  Route,
  Plus,
  List,
  Sparkles,
  Truck,
  Users,
  Wrench,
  FileText,
  Settings,
  ChevronDown,
  ChevronRight,
  ChevronLeft,
  Menu,
} from 'lucide-react';

interface MenuItem {
  id: string;
  label: string;
  icon: React.ElementType;
  subItems?: { id: string; label: string }[];
}

interface SidebarProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

const menuItems: MenuItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: LayoutDashboard,
  },
  {
    id: 'ruteo',
    label: 'Ruteo',
    icon: Route,
    subItems: [
      { id: 'crear-ruta', label: 'Crear ruta' },
      { id: 'ver-rutas', label: 'Ver rutas' },
      { id: 'optimizacion', label: 'Optimización' },
      { id: 'geozonas', label: 'Geozonas' },
    ],
  },
  {
    id: 'vehiculos',
    label: 'Vehículos',
    icon: Truck,
    subItems: [
      { id: 'flota', label: 'Flota' },
      { id: 'mantenimiento', label: 'Mantenimiento' },
    ],
  },
  {
    id: 'conductores',
    label: 'Conductores',
    icon: Users,
  },
  {
    id: 'reportes',
    label: 'Reportes',
    icon: FileText,
  },
  {
    id: 'configuracion',
    label: 'Configuración',
    icon: Settings,
  },
];

export function Sidebar({ activeView, onViewChange }: SidebarProps) {
  const [expandedMenus, setExpandedMenus] = useState<string[]>(['ruteo', 'vehiculos']);
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  const [showCollapseTooltip, setShowCollapseTooltip] = useState(false);

  const toggleMenu = (menuId: string) => {
    if (isCollapsed) return; // No expandir submenús cuando está colapsado
    setExpandedMenus((prev) =>
      prev.includes(menuId)
        ? prev.filter((id) => id !== menuId)
        : [...prev, menuId]
    );
  };

  const handleMenuClick = (item: MenuItem) => {
    if (isCollapsed) {
      // Si está colapsado, expandir primero
      setIsCollapsed(false);
      // Si tiene submenús, expandirlos también
      if (item.subItems && item.subItems.length > 0) {
        setExpandedMenus((prev) => [...prev, item.id]);
      } else {
        // Si no tiene submenús, navegar directamente
        onViewChange(item.id);
      }
    } else if (item.subItems && item.subItems.length > 0) {
      toggleMenu(item.id);
    } else {
      onViewChange(item.id);
    }
  };

  const renderMenuItem = (item: MenuItem) => (
    <div key={item.id}>
      {/* Main Menu Item */}
      <div className="relative group">
        <button
          onClick={() => handleMenuClick(item)}
          onMouseEnter={() => setHoveredItem(item.id)}
          onMouseLeave={() => setHoveredItem(null)}
          className={`w-full flex items-center ${isCollapsed ? 'px-3 justify-center' : 'px-4'} py-2.5 text-sm transition-colors ${
            activeView === item.id && !item.subItems
              ? 'bg-[#2a3545] text-white border-l-2 border-[#4a9eff]'
              : 'text-[#b8c5d6] hover:bg-[#252f3f] hover:text-white border-l-2 border-transparent'
          }`}
        >
          <item.icon
            className={`${isCollapsed ? 'w-5 h-5' : 'w-4 h-4'} ${
              activeView === item.id && !item.subItems
                ? 'text-[#4a9eff]'
                : 'text-[#8896a8]'
            }`}
          />
          {!isCollapsed && (
            <>
              <span className="ml-3 flex-1 text-left">{item.label}</span>
              {item.subItems && item.subItems.length > 0 && (
                <span className="ml-auto">
                  {expandedMenus.includes(item.id) ? (
                    <ChevronDown className="w-4 h-4 text-[#8896a8]" />
                  ) : (
                    <ChevronRight className="w-4 h-4 text-[#8896a8]" />
                  )}
                </span>
              )}
            </>
          )}
        </button>

        {/* Tooltip cuando está colapsado */}
        {isCollapsed && hoveredItem === item.id && (
          <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#243447] border border-[#4a9eff] rounded shadow-lg shadow-[#4a9eff]/20 whitespace-nowrap z-50 pointer-events-none">
            <div className="text-xs font-medium text-white">{item.label}</div>
            {/* Arrow */}
            <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#4a9eff]"></div>
          </div>
        )}
      </div>

      {/* Sub Menu Items - solo visible cuando NO está colapsado */}
      {!isCollapsed &&
        item.subItems &&
        item.subItems.length > 0 &&
        expandedMenus.includes(item.id) && (
          <div className="bg-[#1f2835]">
            {item.subItems.map((subItem) => (
              <button
                key={subItem.id}
                onClick={() => onViewChange(subItem.id)}
                className={`w-full flex items-center pl-12 pr-4 py-2 text-sm transition-colors ${
                  activeView === subItem.id
                    ? 'bg-[#2a3545] text-white border-l-2 border-[#4a9eff]'
                    : 'text-[#b8c5d6] hover:bg-[#242e3d] hover:text-white border-l-2 border-transparent'
                }`}
              >
                <span>{subItem.label}</span>
              </button>
            ))}
          </div>
        )}
    </div>
  );

  return (
    <aside
      className={`${
        isCollapsed ? 'w-16' : 'w-64'
      } bg-gradient-to-br from-[#1a2332] via-[#1f2937] to-[#243447] border-r border-[#3a4558] flex flex-col h-screen transition-all duration-300 ease-in-out flex-shrink-0 shadow-2xl`}
    >
      {/* Header */}
      <div className="h-12 border-b border-[#3a4558] flex items-center justify-between px-4 bg-gradient-to-r from-[#1f2937] to-[#243447]">
        {/* Logo and Toggle */}
        <div className="flex items-center gap-2 w-full">
          <div className="relative group">
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              onMouseEnter={() => setShowCollapseTooltip(true)}
              onMouseLeave={() => setShowCollapseTooltip(false)}
              className="p-1.5 rounded hover:bg-[#2a3545] text-[#4a9eff] transition-colors"
            >
              {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
            </button>
            
            {/* Tooltip para el botón de colapsar */}
            {showCollapseTooltip && (
              <div className="absolute left-full ml-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#243447] border border-[#4a9eff] rounded shadow-lg shadow-[#4a9eff]/20 whitespace-nowrap z-50 pointer-events-none">
                <div className="text-xs font-medium text-white">
                  {isCollapsed ? 'Expandir panel' : 'Colapsar panel'}
                </div>
                {/* Arrow */}
                <div className="absolute right-full top-1/2 -translate-y-1/2 border-4 border-transparent border-r-[#4a9eff]"></div>
              </div>
            )}
          </div>
          
          {!isCollapsed && (
            <div className="flex items-center gap-2">
              <Route className="w-5 h-5 text-[#4a9eff]" />
              <span className="font-bold text-white text-base">RouteSystem</span>
            </div>
          )}
        </div>
      </div>

      {/* Menu Items */}
      <nav className="flex-1 overflow-y-auto py-3 px-2">{menuItems.map((item) => renderMenuItem(item))}</nav>
    </aside>
  );
}