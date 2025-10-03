import { MessageCircle, List } from "lucide-react";
import { Button } from "./ui/button";

interface ActionButtonsProps {
  onFeedbackClick: () => void;
  onCancelClick: () => void;
}

export function ActionButtons({ onFeedbackClick, onCancelClick }: ActionButtonsProps) {
  return (
    <div className="px-6 py-6 sm:px-8 sm:py-8 lg:px-10 lg:py-10" style={{ fontFamily: 'Poppins, sans-serif' }}>
      <div className="flex gap-4 sm:gap-6 lg:gap-8">
        <Button
          onClick={onFeedbackClick}
          className="flex-1 h-12 sm:h-14 lg:h-16 rounded-2xl shadow-lg text-sm sm:text-base lg:text-lg"
          style={{ backgroundColor: '#bf1027' }}
        >
          <MessageCircle className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 sm:mr-3 lg:mr-4" strokeWidth={2.5} />
          Öneri / Yorum
        </Button>
        
        <Button
          onClick={onCancelClick}
          variant="outline"
          className="flex-1 h-12 sm:h-14 lg:h-16 rounded-2xl shadow-lg border-2 text-sm sm:text-base lg:text-lg"
          style={{ borderColor: '#bf1027', color: '#bf1027' }}
        >
          <List className="w-6 h-6 sm:w-7 sm:h-7 lg:w-8 lg:h-8 mr-2 sm:mr-3 lg:mr-4" strokeWidth={2.5} />
          Taleplerim
        </Button>
      </div>
    </div>
  );
}