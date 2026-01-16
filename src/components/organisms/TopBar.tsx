import { useState } from 'react';
import { ChevronRight, Search, ChevronDown } from 'lucide-react';

export interface TopBarAction {
  id: string;
  label: string;
  icon?: React.ElementType;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'danger';
  type?: 'button' | 'dropdown' | 'search' | 'separator';
  options?: { label: string; onClick: () => void }[];
}

interface TopBarProps {
  title: string;
  breadcrumbs?: string[];
  actions?: TopBarAction[];
  showSearch?: boolean;
  onSearch?: (query: string) => void;
}

export function TopBar({
  title,
  breadcrumbs = [],
  actions = [],
  showSearch = false,
  onSearch,
}: TopBarProps) {
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (onSearch) {
      onSearch(e.target.value);
    }
  };

  const getButtonClasses = (variant?: string) => {
    const baseClasses = `h-8 flex items-center gap-1.5 px-2.5 rounded text-xs font-medium transition-colors`;
    
    switch (variant) {
      case 'primary':
        return `${baseClasses} bg-[#4a9eff] text-white hover:bg-[#3a8eef]`;
      case 'danger':
        return `${baseClasses} bg-[#d9534f]/20 text-[#d9534f] hover:bg-[#d9534f]/30 border border-[#d9534f]/40`;
      case 'secondary':
      default:
        return `${baseClasses} bg-transparent text-[#b8c5d6] hover:bg-[#2a3545] hover:text-white border border-[#3a4558]`;
    }
  };

  const handleDropdownClick = (actionId: string) => {
    setOpenDropdown(openDropdown === actionId ? null : actionId);
  };

  // Cerrar dropdown al hacer click fuera
  const handleDropdownBlur = () => {
    setTimeout(() => setOpenDropdown(null), 200);
  };

  return (
    <div className="h-12 bg-gradient-to-r from-[#1a2332] via-[#1f2937] to-[#243447] border-b border-[#3a4558] flex items-center justify-between px-4 flex-shrink-0 shadow-md">
      {/* Left Section - Breadcrumbs */}
      <div className="flex items-center gap-3 flex-1 min-w-0">
        {breadcrumbs.length > 0 ? (
          <div className="flex items-center gap-2 text-sm overflow-hidden">
            {breadcrumbs.map((crumb, index) => (
              <div key={index} className="flex items-center gap-2 flex-shrink-0">
                <span
                  className={
                    index === breadcrumbs.length - 1
                      ? 'text-white font-semibold text-sm'
                      : 'text-[#8896a8] hover:text-white cursor-pointer transition-colors text-xs'
                  }
                >
                  {crumb}
                </span>
                {index < breadcrumbs.length - 1 && (
                  <ChevronRight className="w-3 h-3 text-[#5a6a7f]" />
                )}
              </div>
            ))}
          </div>
        ) : (
          <h1 className="text-sm font-semibold text-white">{title}</h1>
        )}
      </div>

      {/* Center Section - Search (if enabled) */}
      {showSearch && (
        <div className="flex-1 max-w-xs mx-4">
          <div className="relative">
            <Search className="absolute left-2.5 top-1/2 transform -translate-y-1/2 w-3.5 h-3.5 text-[#8896a8]" />
            <input
              type="text"
              placeholder="Buscar..."
              onChange={handleSearch}
              className="w-full h-8 bg-[#243447] border border-[#4a5c6f] rounded pl-8 pr-3 text-xs text-white placeholder-[#7a8a9e] focus:outline-none focus:border-[#4a9eff] transition-colors"
            />
          </div>
        </div>
      )}

      {/* Right Section - Actions */}
      <div className="flex items-center gap-1.5 flex-1 justify-end">
        {actions.map((action) => {
          if (action.type === 'separator') {
            return (
              <div
                key={action.id}
                className="w-px h-5 bg-[#3a4558] mx-1"
              />
            );
          }

          if (action.type === 'dropdown' && action.options) {
            return (
              <div key={action.id} className="relative">
                <button
                  onClick={() => handleDropdownClick(action.id)}
                  onBlur={handleDropdownBlur}
                  className={getButtonClasses(action.variant)}
                >
                  {action.icon && <action.icon className="w-3.5 h-3.5" />}
                  <span>{action.label}</span>
                  <ChevronDown className={`w-3 h-3 transition-transform ${
                    openDropdown === action.id ? 'rotate-180' : ''
                  }`} />
                </button>
                
                {/* Dropdown Menu */}
                {openDropdown === action.id && (
                  <div 
                    className="absolute right-0 top-full mt-1 bg-[#1f2835] border border-[#3a4558] rounded shadow-xl min-w-[160px] z-50 py-1"
                    onMouseDown={(e) => e.preventDefault()}
                  >
                    {action.options.map((option, index) => (
                      <button
                        key={index}
                        onClick={() => {
                          option.onClick();
                          setOpenDropdown(null);
                        }}
                        className="w-full px-3 py-1.5 text-left text-xs text-[#b8c5d6] hover:bg-[#2a3545] hover:text-white transition-colors"
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <button
              key={action.id}
              onClick={action.onClick}
              className={getButtonClasses(action.variant)}
              title={action.label}
            >
              {action.icon && <action.icon className="w-3.5 h-3.5" />}
              <span>{action.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}