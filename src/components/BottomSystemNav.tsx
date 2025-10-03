import React from "react";
import { Menu, Square, ChevronLeft } from "lucide-react";

export function BottomSystemNav() {
  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-8 py-3" style={{ fontFamily: 'Poppins, sans-serif', paddingBottom: 'env(safe-area-inset-bottom)' }}>
      <div className="flex justify-between items-center max-w-md mx-auto">
        <button className="p-2">
          <Menu className="w-6 h-6 text-gray-600" />
        </button>
        <button className="p-2">
          <Square className="w-6 h-6 text-gray-600" />
        </button>
        <button className="p-2">
          <ChevronLeft className="w-6 h-6 text-gray-600" />
        </button>
      </div>
    </div>
  );
}