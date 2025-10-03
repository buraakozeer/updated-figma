import React, { useState } from "react";
import { X, Send, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Checkbox } from "./ui/checkbox";
import { toast } from "sonner";

interface FeedbackSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export function FeedbackSheet({ isOpen, onClose }: FeedbackSheetProps) {
  const [feedback, setFeedback] = useState("");
  const [canCallFromRoom, setCanCallFromRoom] = useState(false);

  const handleSubmit = () => {
    if (feedback.trim()) {
      // Burada feedback gönderme işlemi yapılacak
      console.log("Feedback gönderildi:", feedback);
      console.log("Oda telefonundan ulaşılabilir:", canCallFromRoom);
      
      // Reset form and close
      setFeedback("");
      setCanCallFromRoom(false);
      onClose();
      
      // Show success toast
      toast.custom((t) => (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-4 max-w-sm w-full mx-auto">
          <div className="flex items-start gap-3">
            <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-green-700 font-semibold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Geri Bildirim Gönderildi
              </h3>
              <p className="text-green-600 text-xs mt-1 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Öneriniz/yorumunuz başarıyla iletildi. Teşekkür ederiz.
              </p>
            </div>
            <button
              onClick={() => toast.dismiss(t)}
              className="text-green-600 hover:text-green-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ), {
        duration: 5000,
      });
    }
  };

  if (!isOpen) return null;

  return (
    <div className="absolute inset-0 bg-black/50 z-50 rounded-[2.5rem] overflow-hidden">
      <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl p-4 mx-4 mb-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-semibold">Öneri / Yorum</h3>
          <button onClick={onClose} className="p-1">
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>
        
        <div className="space-y-4">
          <Textarea
            placeholder="Önerinizi veya yorumunuzu yazın..."
            value={feedback}
            onChange={(e) => setFeedback(e.target.value)}
            rows={3}
            className="resize-none"
          />
          
          {/* Checkbox for room phone contact */}
          <div className="flex items-center space-x-3">
            <Checkbox 
              id="room-phone"
              checked={canCallFromRoom}
              onCheckedChange={(checked) => setCanCallFromRoom(checked === true)}
              className="data-[state=checked]:bg-[#bf1027] data-[state=checked]:border-[#bf1027]"
            />
            <label 
              htmlFor="room-phone" 
              className="text-sm text-gray-700 cursor-pointer"
            >
              Oda telefonundan bana ulaşabilirsiniz
            </label>
          </div>
          
          <Button
            onClick={handleSubmit}
            disabled={!feedback.trim()}
            className="w-full h-11 rounded-2xl"
            style={{ backgroundColor: '#bf1027' }}
          >
            <Send className="w-4 h-4 mr-2" />
            Gönder
          </Button>
        </div>
      </div>
    </div>
  );
}