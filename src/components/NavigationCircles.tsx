import { Calendar, Globe, Gift, CheckSquare } from "lucide-react";

const navigationItems = [
  {
    icon: Calendar,
    label: "Holidays",
    bgColor: "bg-white",
    iconColor: "text-red-600",
    badge: "9"
  },
  {
    icon: Globe,
    label: "Yeni rotalar ✈️",
    bgColor: "bg-blue-400",
    iconColor: "text-white"
  },
  {
    icon: Gift,
    label: "Kampanyalar",
    bgColor: "bg-white",
    iconColor: "text-red-600"
  },
  {
    icon: CheckSquare,
    label: "Güncel",
    bgColor: "bg-white",
    iconColor: "text-red-600"
  }
];

export function NavigationCircles() {
  return (
    <div className="bg-red-600 px-4 pb-6">
      <div className="flex justify-between items-start">
        {navigationItems.map((item, index) => {
          const Icon = item.icon;
          return (
            <div key={index} className="flex flex-col items-center">
              <div className="relative">
                <div 
                  className={`w-16 h-16 ${item.bgColor} rounded-full flex items-center justify-center border-4 border-white border-dashed mb-2`}
                >
                  <Icon className={`w-8 h-8 ${item.iconColor}`} />
                </div>
                {item.badge && (
                  <div className="absolute -top-1 -right-1 w-6 h-6 bg-red-600 text-white rounded-full flex items-center justify-center text-xs font-bold border-2 border-white">
                    {item.badge}
                  </div>
                )}
              </div>
              <span className="text-white text-xs text-center leading-tight max-w-[70px]">
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}