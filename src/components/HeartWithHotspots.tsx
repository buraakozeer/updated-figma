import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useState } from "react";

interface HeartWithHotspotsProps {
  onCategorySelect: (category: string) => void;
}

export function HeartWithHotspots({ onCategorySelect }: HeartWithHotspotsProps) {
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const categories = [
    {
      id: "oda-konfor",
      label: "Oda Konforu ve Temizlik",
      position: { top: "20%", left: "15%" },
      color: "bg-blue-500"
    },
    {
      id: "tibbi-destek",
      label: "Tıbbi Destek",
      position: { top: "45%", left: "70%" },
      color: "bg-red-500"
    },
    {
      id: "teknik-servis",
      label: "Teknik Servis",
      position: { top: "75%", left: "25%" },
      color: "bg-green-500"
    }
  ];

  return (
    <div className="relative flex justify-center items-center p-8">
      {/* Heart Background */}
      <div className="relative w-80 h-80 rounded-full bg-gradient-to-br from-red-50 to-pink-100 flex items-center justify-center">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1715111965684-e2cdde4a1f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwaGVhcnQlMjBhbmF0b215JTIwaWxsdXN0cmF0aW9ufGVufDF8fHx8MTc1ODYyNzUwMHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Medical Heart"
          className="w-64 h-64 object-contain opacity-80"
        />
        
        {/* Interactive Hotspots */}
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => onCategorySelect(category.id)}
            onMouseEnter={() => setHoveredCategory(category.id)}
            onMouseLeave={() => setHoveredCategory(null)}
            className={`absolute w-4 h-4 ${category.color} rounded-full border-4 border-white shadow-lg transform transition-all duration-300 hover:scale-150 z-10`}
            style={{
              top: category.position.top,
              left: category.position.left,
            }}
          >
            {/* Pulse animation */}
            <div className={`absolute inset-0 ${category.color} rounded-full animate-ping opacity-30`}></div>
            
            {/* Tooltip */}
            {hoveredCategory === category.id && (
              <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap z-20">
                {category.label}
                <div className="absolute top-full left-1/2 transform -translate-x-1/2 border-4 border-transparent border-t-gray-800"></div>
              </div>
            )}
          </button>
        ))}
      </div>
      
      {/* Instructions */}
      <div className="absolute bottom-0 left-1/2 transform -translate-x-1/2 text-center">
        <p className="text-sm text-gray-600 mb-2">Talebinizi seçmek için renkli noktaları tıklayın</p>
        <div className="flex gap-4 justify-center">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
            <span className="text-xs text-gray-500">Oda & Temizlik</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-red-500 rounded-full"></div>
            <span className="text-xs text-gray-500">Tıbbi Destek</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-green-500 rounded-full"></div>
            <span className="text-xs text-gray-500">Teknik Servis</span>
          </div>
        </div>
      </div>
    </div>
  );
}