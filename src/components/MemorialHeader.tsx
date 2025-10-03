import { Wifi, Signal, Battery, Globe, ChevronDown } from "lucide-react";
import { useState } from "react";
import memorialLogo from 'figma:asset/02d0378dfe09f195d94f5bb442ea5be602487926.png';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";

export function MemorialHeader() {
  const [language, setLanguage] = useState<'TR' | 'EN'>('TR');

  const handleLanguageChange = (value: 'TR' | 'EN') => {
    setLanguage(value);
  };

  return (
    <div className="text-white px-4 py-3 sm:px-6 sm:py-4 lg:px-8 lg:py-6" style={{ backgroundColor: '#bf1027', paddingTop: 'env(safe-area-inset-top)' }}>
      {/* Status Bar - show on all devices */}
      <div className="status-bar flex justify-between items-center mb-4">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium">06:10</span>
          <div className="w-4 h-4 ml-2 relative">
            {/* Beyaz ışık efekti */}
            <div className="absolute inset-0 bg-white/20 rounded-full blur-sm animate-pulse"></div>
            <div className="absolute inset-0 bg-white/10 rounded-full blur-md scale-125 animate-pulse" style={{ animationDelay: '0.5s' }}></div>
            
            <svg viewBox="0 0 24 24" className="w-full h-full fill-current relative z-10">
              <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
            </svg>
          </div>
        </div>
        
        <div className="flex items-center gap-1">
          <Wifi className="w-4 h-4" />
          <Signal className="w-4 h-4" />
          <div className="flex">
            <div className="w-1 h-3 bg-white mr-0.5"></div>
            <div className="w-1 h-3 bg-white mr-0.5"></div>
            <div className="w-1 h-3 bg-white mr-0.5"></div>
            <div className="w-1 h-3 bg-white/50"></div>
          </div>
          <Battery className="w-4 h-4" />
          <span className="text-xs bg-white/20 px-1 rounded">98</span>
        </div>
      </div>

      {/* App Header */}
      <div className="flex justify-between items-center h-10 sm:h-12 lg:h-14">
        {/* Sol taraf - Boş alan */}
        <div className="flex items-center">
          <div className="w-16 sm:w-20 lg:w-24"></div>
        </div>
        
        {/* Ortada - Logo */}
        <div className="flex items-center justify-center flex-1 absolute left-1/2 transform -translate-x-1/2">
          <div className="h-10 sm:h-12 lg:h-14 flex items-center">
            <img 
              src={memorialLogo} 
              alt="Memorial Logo" 
              className="h-8 sm:h-10 lg:h-12 w-auto object-contain"
            />
          </div>
        </div>
        
        {/* Sağ taraf - Dil Değiştirme */}
        <div className="flex items-center relative z-10">
          <Select value={language} onValueChange={handleLanguageChange}>
            <SelectTrigger className="bg-white/20 border-none rounded-lg pl-1.5 pr-0.5 py-0.5 sm:pl-2 sm:pr-1 sm:py-1 lg:pl-3 lg:pr-1.5 lg:py-1.5 flex items-center gap-0.5 hover:bg-white/30 transition-colors w-auto h-auto min-w-0">
              <Globe className="w-2.5 h-2.5 sm:w-3 sm:h-3 lg:w-4 lg:h-4 text-white" />
              <SelectValue className="text-white text-[10px] sm:text-xs lg:text-sm" style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }} />
              <ChevronDown className="w-2 h-2 sm:w-2.5 sm:h-2.5 lg:w-3 lg:h-3 text-white" />
            </SelectTrigger>
            <SelectContent className="bg-white border border-gray-200 rounded-lg shadow-lg min-w-0 w-[60px] sm:w-[70px] lg:w-[80px]">
              <SelectItem 
                value="TR" 
                className="text-sm cursor-pointer hover:bg-gray-100 focus:bg-gray-100 px-1.5 py-1 h-7 sm:h-8 lg:h-9 [&>span]:hidden"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}
              >
                TR
              </SelectItem>
              <SelectItem 
                value="EN" 
                className="text-sm cursor-pointer hover:bg-gray-100 focus:bg-gray-100 px-1.5 py-1 h-7 sm:h-8 lg:h-9 [&>span]:hidden"
                style={{ fontFamily: 'Poppins, sans-serif', fontWeight: '600' }}
              >
                ENG
              </SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
    </div>
  );
}