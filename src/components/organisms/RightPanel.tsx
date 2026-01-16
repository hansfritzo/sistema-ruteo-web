import { useState } from 'react';
import {
  Settings,
  History,
  FileText,
  Save,
  Share2,
  Download,
  ChevronLeft,
  ChevronRight,
  Layers,
  Sliders,
} from 'lucide-react';

interface Tool {
  id: string;
  label: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

interface RightPanelProps {
  tools: Tool[];
}

export function RightPanel({ tools }: RightPanelProps) {
  const [isExpanded, setIsExpanded] = useState(true);
  const [activeTool, setActiveTool] = useState<string | null>(tools[0]?.id || null);
  const [hoveredTool, setHoveredTool] = useState<string | null>(null);

  const handleToolClick = (toolId: string) => {
    if (activeTool === toolId && isExpanded) {
      setIsExpanded(false);
      setActiveTool(null);
    } else {
      setActiveTool(toolId);
      setIsExpanded(true);
    }
  };

  const activeToolData = tools.find((t) => t.id === activeTool);

  return (
    <div className="bg-gradient-to-bl from-[#1a2332] via-[#1f2937] to-[#243447] border-l border-[#3a4558] flex h-screen flex-shrink-0 shadow-2xl">
      {/* Tools Icons Bar - Vertical Layout */}
      <div className="w-12 border-r border-[#3a4558] flex flex-col bg-gradient-to-b from-[#1f2937] to-[#243447]">
        {/* Header Space - Para alinear con TopBar y Sidebar */}
        <div className="h-12 border-b border-[#3a4558] flex items-center justify-center bg-gradient-to-r from-[#1f2937] to-[#243447]">
          {/* Espacio vacío para alineación */}
        </div>
        
        {/* Icons */}
        <div className="flex-1 flex flex-col items-center py-3 gap-2">
          {tools.map((tool) => (
            <div key={tool.id} className="relative group">
              <button
                onClick={() => handleToolClick(tool.id)}
                onMouseEnter={() => setHoveredTool(tool.id)}
                onMouseLeave={() => setHoveredTool(null)}
                className={`relative p-2.5 rounded transition-all ${
                  activeTool === tool.id
                    ? 'bg-[#4a9eff] text-white shadow-lg shadow-[#4a9eff]/30'
                    : 'text-[#8896a8] hover:bg-[#2a3545] hover:text-white'
                }`}
              >
                <tool.icon className="w-5 h-5" />
              </button>
              
              {/* Tooltip */}
              {hoveredTool === tool.id && (
                <div className="absolute right-full mr-2 top-1/2 -translate-y-1/2 px-3 py-1.5 bg-[#243447] border border-[#4a9eff] rounded shadow-lg shadow-[#4a9eff]/20 whitespace-nowrap z-50 pointer-events-none">
                  <div className="text-xs font-medium text-white">{tool.label}</div>
                  {/* Arrow */}
                  <div className="absolute left-full top-1/2 -translate-y-1/2 border-4 border-transparent border-l-[#4a9eff]"></div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Content Panel */}
      {isExpanded && activeToolData && (
        <div className="w-64 flex flex-col h-full">
          {/* Tool Header */}
          <div className="h-12 border-b border-[#3a4558] flex items-center justify-between px-4 bg-gradient-to-r from-[#1f2937] to-[#243447]">
            <h3 className="text-sm font-semibold text-white">{activeToolData.label}</h3>
            <button
              onClick={() => setIsExpanded(false)}
              className="p-1 rounded hover:bg-[#2a3545] text-[#8896a8] hover:text-white transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          {/* Tool Content */}
          <div className="flex-1 overflow-y-auto p-4">
            {activeToolData.content}
          </div>
        </div>
      )}
    </div>
  );
}