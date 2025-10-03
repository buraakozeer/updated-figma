import { Bed, Heart, Coffee, Utensils, Trash2, Wrench, Languages } from "lucide-react";
import odaServisIcon from 'figma:asset/4623bb09ba38c408e04b10bcbfa74a0ab55dbe3f.png';
import temizlikIcon from 'figma:asset/fa8fef7bb0fb0e9f3489cd98337adbf82bbd19fb.png';
import tercumanIcon from 'figma:asset/fb7bd6bf1ec4139c7c1b9125c1b2fb3b2d1e412f.png';

const navigationItems = [
  {
    icon: Bed,
    label: "Oda Konforu",
    bgColor: "bg-white",
    iconColor: "#bf1027",
    id: "oda-konfor"
  },
  {
    icon: Coffee,
    label: "Oda Servisi",
    bgColor: "bg-white",
    iconColor: "#bf1027",
    id: "oda-servisi"
  },
  {
    icon: Heart,
    label: "Tıbbi Destek",
    bgColor: "bg-[#bf1027]",
    iconColor: "#ffffff",
    id: "tibbi-destek"
  },
  {
    icon: Trash2,
    label: "Temizlik",
    bgColor: "bg-white",
    iconColor: "#bf1027",
    id: "temizlik"
  },
  {
    icon: Wrench,
    label: "Teknik Servis",
    bgColor: "bg-white",
    iconColor: "#bf1027",
    id: "teknik-servis"
  },
  {
    icon: Languages,
    label: "Tercüman İstiyorum",
    bgColor: "bg-white",
    iconColor: "#bf1027",
    id: "tercuman"
  }
];

interface MemorialNavigationCirclesProps {
  onCategorySelect: (categoryId: string) => void;
}

export function MemorialNavigationCircles({ onCategorySelect }: MemorialNavigationCirclesProps) {
  const handleItemClick = (itemId: string) => {
    if (itemId === "oda-servisi") {
      window.open("https://www.memorial.com.tr/hastaneler-ve-tip-merkezleri/antalya", "_blank");
    } else if (itemId === "tercuman") {
      // Tercüman talebini özel olarak işle
      onCategorySelect(itemId);
    } else {
      onCategorySelect(itemId);
    }
  };

  const renderButton = (item: typeof navigationItems[0], index: number, keyOffset: number = 0) => {
    const Icon = item.icon;
    const isHeartIcon = item.id === "tibbi-destek";
    const isOdaServis = item.id === "oda-servisi";
    const isTemizlik = item.id === "temizlik";
    const isTercuman = item.id === "tercuman";
    
    return (
      <button
        key={index + keyOffset}
        onClick={() => handleItemClick(item.id)}
        className="flex flex-col items-center touch-manipulation"
      >
        <div className="relative">
          {/* Tıbbi destek ikonuna özel beyaz gölge efekti - kalp atışı ile senkronize */}
          {isHeartIcon && (
            <>
              <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-white/30 rounded-full blur-sm heartbeat mb-3"></div>
              <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-white/20 rounded-full blur-md scale-110 heartbeat mb-3" style={{ animationDelay: '0.1s' }}></div>
              <div className="absolute inset-0 w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 bg-white/10 rounded-full blur-lg scale-125 heartbeat mb-3" style={{ animationDelay: '0.2s' }}></div>
            </>
          )}
          
          <div 
            className={`w-20 h-20 sm:w-24 sm:h-24 lg:w-28 lg:h-28 ${item.bgColor} rounded-full flex items-center justify-center border-4 border-white border-dashed mb-3 hover:scale-105 transition-transform shadow-lg relative z-10`}
          >
            {isOdaServis ? (
              <img 
                src={odaServisIcon} 
                alt="Oda Servisi" 
                className="w-12 h-12 sm:w-14 sm:h-14 lg:w-16 lg:h-16 object-contain"
              />
            ) : isTemizlik ? (
              <img 
                src={temizlikIcon} 
                alt="Temizlik" 
                className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 object-contain"
              />
            ) : isTercuman ? (
              <img 
                src={tercumanIcon} 
                alt="Tercüman" 
                className="w-14 h-14 sm:w-16 sm:h-16 lg:w-18 lg:h-18 object-contain"
              />
            ) : (
              <Icon 
                className={`w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 ${isHeartIcon ? 'heartbeat' : ''}`}
                style={{ 
                  color: typeof item.iconColor === 'string' && item.iconColor.startsWith('#') ? item.iconColor : undefined
                }}
              />
            )}
          </div>
        </div>
        <span 
          className={`text-white text-sm sm:text-base lg:text-lg text-center leading-tight ${
            item.id === 'tercuman' 
              ? 'w-28 sm:w-32 lg:w-36' 
              : 'w-24 sm:w-28 lg:w-32 whitespace-nowrap'
          }`} 
          style={{ fontFamily: 'Poppins, sans-serif' }}
        >
          {item.label}
        </span>
      </button>
    );
  };

  return (
    <div className="px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10 shadow-lg rounded-3xl mx-4 my-4 sm:mx-6 sm:my-6 lg:mx-8 lg:my-8" style={{ background: 'linear-gradient(135deg, #64748b 0%, #475569 50%, #334155 100%)' }}>
      {/* Başlık bölümü */}
      <div className="text-center mb-6 sm:mb-8 lg:mb-10">
        <h2 className="text-white text-xl sm:text-2xl lg:text-3xl mb-2 sm:mb-3 lg:mb-4" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
          Hasta Talep Sistemi
        </h2>
        <div className="bg-white/20 rounded-lg px-3 py-1.5 sm:px-4 sm:py-2 lg:px-5 lg:py-3 mx-auto inline-block">
          <span className="text-white text-sm sm:text-base lg:text-lg" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}>
            Oda: 203
          </span>
        </div>
      </div>
      
      {/* 2x3 Grid Layout */}
      <div className="flex flex-col gap-6 sm:gap-8 lg:gap-10">
        {/* Üst sıra - 2 buton */}
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:gap-16 justify-items-center">
          {navigationItems.slice(0, 2).map((item, index) => renderButton(item, index, 0))}
        </div>
        
        {/* Orta sıra - 2 buton */}
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:gap-16 justify-items-center">
          {navigationItems.slice(2, 4).map((item, index) => renderButton(item, index, 2))}
        </div>
        
        {/* Alt sıra - 2 buton */}
        <div className="grid grid-cols-2 gap-8 sm:gap-12 lg:gap-16 justify-items-center">
          {navigationItems.slice(4, 6).map((item, index) => renderButton(item, index, 4))}
        </div>
      </div>
    </div>
  );
}