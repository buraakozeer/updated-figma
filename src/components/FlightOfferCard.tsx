import { ImageWithFallback } from "./figma/ImageWithFallback";

export function FlightOfferCard() {
  return (
    <div className="relative h-[500px] mx-4 rounded-lg overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <ImageWithFallback
          src="https://images.unsplash.com/photo-1641388867126-75c2b1eb2857?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZSUyMGFlcmlhbCUyMHZpZXd8ZW58MXx8fHwxNzU4NjA3NDc5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
          alt="Mountain landscape"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center px-6">
        {/* Action Buttons */}
        <div className="space-y-3 mb-8">
          <button className="w-full bg-red-600 text-white py-4 rounded-lg font-semibold text-lg">
            Bilet al
          </button>
          <button className="w-full bg-red-600 text-white py-4 rounded-lg font-semibold text-lg">
            Check-in
          </button>
        </div>

        {/* Destination */}
        <div className="text-white mb-6">
          <h1 className="text-4xl font-light mb-4">Taif</h1>
          
          {/* Price */}
          <div className="mb-4">
            <span className="text-3xl font-light">USD 451</span>
            <span className="text-lg align-top">,00</span>
          </div>
          
          <p className="text-lg opacity-90">
            Her şey dâhil, Gidiş-Dönüş
          </p>
        </div>
      </div>

      {/* Pagination Dots */}
      <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 flex space-x-2">
        <div className="w-2 h-2 bg-white rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
        <div className="w-2 h-2 bg-white/50 rounded-full"></div>
      </div>
    </div>
  );
}