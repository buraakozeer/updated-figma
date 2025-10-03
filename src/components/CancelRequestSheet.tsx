import React, { useState } from "react";
import { X, Clock, CheckCircle, AlertTriangle } from "lucide-react";
import { Button } from "./ui/button";
import { toast } from "sonner";

interface CancelRequestSheetProps {
  isOpen: boolean;
  onClose: () => void;
  requests: Request[];
  onRemoveRequest: (requestId: string) => void;
}

interface Request {
  id: string;
  category: string;
  categoryLabel: string;
  time: string;
  status: "pending" | "completed" | "cancelled";
  description: string;
}



export function CancelRequestSheet({ isOpen, onClose, requests, onRemoveRequest }: CancelRequestSheetProps) {
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);
  const [requestToCancel, setRequestToCancel] = useState<Request | null>(null);

  const handleCancelRequest = (request: Request) => {
    setRequestToCancel(request);
    setShowConfirmDialog(true);
  };

  const confirmCancel = () => {
    if (requestToCancel) {
      // Remove the request from the list
      onRemoveRequest(requestToCancel.id);
      
      setShowConfirmDialog(false);
      setRequestToCancel(null);
      
      // Show success toast
      toast.custom((t) => (
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-4 max-w-sm w-full mx-auto">
          <div className="flex items-start gap-3 mb-3">
            <CheckCircle className="w-5 h-5 text-red-600 mt-0.5 flex-shrink-0" />
            <div className="flex-1">
              <h3 className="text-red-700 font-semibold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                Talep İptal Edildi
              </h3>
              <p className="text-red-600 text-xs mt-1 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                {requestToCancel.categoryLabel} talebiniz başarıyla iptal edilmiştir.
              </p>
            </div>
            <button
              onClick={() => toast.dismiss(t)}
              className="text-red-600 hover:text-red-700 transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      ), {
        duration: 8000,
      });
    }
  };

  const cancelConfirm = () => {
    setShowConfirmDialog(false);
    setRequestToCancel(null);
  };

  if (!isOpen) return null;

  return (
    <>
      <div className="absolute inset-0 bg-black/50 z-50 rounded-[2.5rem] overflow-hidden">
        <div className="absolute bottom-0 left-0 right-0 bg-white rounded-t-xl p-4 mx-4 mb-4 max-h-[70vh] overflow-hidden" style={{ fontFamily: 'Poppins, sans-serif' }}>
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold">Taleplerim</h3>
            <button onClick={onClose} className="p-1">
              <X className="w-5 h-5 text-gray-500" />
            </button>
          </div>
          
          <div className="max-h-[50vh] overflow-y-auto">
            {requests.length === 0 ? (
              <div className="text-center py-8 text-gray-500">
                <Clock className="w-8 h-8 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Henüz talep bulunmuyor.</p>
              </div>
            ) : (
              <div className="space-y-0">
                {requests.map((request, index) => (
                  <div key={request.id}>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <Clock className="w-4 h-4 text-gray-500 flex-shrink-0" />
                          <span className="text-sm font-medium text-gray-700">{request.time}</span>
                        </div>
                        <p className="text-xs text-gray-600 truncate font-semibold">{request.description}</p>
                      </div>
                      
                      {request.status === "pending" && (
                        <button
                          onClick={() => handleCancelRequest(request)}
                          className="flex-shrink-0 w-6 h-6 rounded-full bg-red-100 hover:bg-red-200 transition-colors flex items-center justify-center ml-3"
                        >
                          <X className="w-4 h-4 text-red-600" />
                        </button>
                      )}
                    </div>
                    
                    {/* Separator line - don't show after last item */}
                    {index < requests.length - 1 && (
                      <div className="border-b border-gray-200 my-3"></div>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirmDialog && requestToCancel && (
        <div className="absolute inset-0 bg-black/70 z-60 rounded-[2.5rem] overflow-hidden flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full mx-4" style={{ fontFamily: 'Poppins, sans-serif' }}>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-shrink-0 w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                <AlertTriangle className="w-5 h-5 text-red-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Talebi İptal Et</h3>
              </div>
            </div>
            
            <div className="bg-gray-50 rounded-xl p-3 mb-4">
              <p className="text-sm font-medium text-gray-700 mb-1">
                {requestToCancel.categoryLabel}
              </p>
              <p className="text-xs text-gray-600">
                Saat: {requestToCancel.time} • {requestToCancel.description}
              </p>
            </div>
            
            <p className="text-sm text-gray-600 mb-6">
              Bu talebi iptal etmek istediğinizden emin misiniz?
            </p>
            
            <div className="flex gap-3">
              <Button
                variant="outline"
                onClick={cancelConfirm}
                className="flex-1 h-10"
              >
                Vazgeç
              </Button>
              <Button
                onClick={confirmCancel}
                className="flex-1 h-10"
                style={{ backgroundColor: '#bf1027' }}
              >
                İptal Et
              </Button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}