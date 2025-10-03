interface PhoneMockupProps {
  children: React.ReactNode;
}

export function PhoneMockup({ children }: PhoneMockupProps) {
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4">
      {/* Phone Frame */}
      <div className="relative">
        {/* Phone Shadow */}
        <div className="absolute inset-0 bg-black/20 rounded-[2.5rem] transform translate-x-1 translate-y-1 blur-lg"></div>
        
        {/* Phone Body */}
        <div className="relative bg-black rounded-[2.5rem] p-2 shadow-2xl w-[385px] h-[822px]">
          {/* Screen */}
          <div className="bg-black rounded-[2rem] p-1 w-full h-full">
            {/* Notch */}
            <div className="relative bg-gray-100 rounded-[1.75rem] overflow-hidden w-full h-full">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-black rounded-b-2xl z-10"></div>
              <div className="absolute top-1 left-1/2 transform -translate-x-1/2 w-16 h-1 bg-gray-600 rounded-full z-20"></div>
              
              {/* App Content */}
              <div className="relative z-0 w-full h-full">
                {children}
              </div>
            </div>
          </div>
          
          {/* Home Indicator */}
          <div className="absolute bottom-2 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gray-700 rounded-full"></div>
        </div>
        
        {/* Side Buttons */}
        <div className="absolute left-0 top-20 w-1 h-12 bg-gray-800 rounded-l"></div>
        <div className="absolute left-0 top-36 w-1 h-8 bg-gray-800 rounded-l"></div>
        <div className="absolute left-0 top-48 w-1 h-8 bg-gray-800 rounded-l"></div>
        <div className="absolute right-0 top-32 w-1 h-16 bg-gray-800 rounded-r"></div>
      </div>
    </div>
  );
}