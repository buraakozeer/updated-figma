import { Menu, Bell, Wifi, Signal, Battery } from "lucide-react";

export function TurkishAirlinesHeader() {
  return (
    <div className="bg-red-600 text-white px-4 py-3">
      {/* Status Bar */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium">10:40</span>
          <div className="w-4 h-4 ml-2">
            <svg viewBox="0 0 24 24" className="w-full h-full fill-current">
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
          <span className="text-xs bg-white/20 px-1 rounded">63</span>
        </div>
      </div>

      {/* App Header */}
      <div className="flex justify-between items-center">
        <Menu className="w-6 h-6" />
        
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-6 h-6 bg-red-600 rounded-full flex items-center justify-center">
              <div className="w-3 h-3 bg-white rounded-full"></div>
            </div>
          </div>
          <span className="font-semibold text-lg">TURKISH AIRLINES</span>
        </div>
        
        <Bell className="w-6 h-6" />
      </div>
    </div>
  );
}