import React, { useState } from "react";
import { X, ChevronLeft, Send, Wifi, Signal, Battery, CheckCircle } from "lucide-react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Card } from "./ui/card";
import { toast } from "sonner";
import memorialLogo from 'figma:asset/02d0378dfe09f195d94f5bb442ea5be602487926.png';
import memorialBuildingBg from 'figma:asset/5da73d9255f4d591c0088166aab84c80e7559aff.png';

interface CategorySheetProps {
  isOpen: boolean;
  onClose: () => void;
  category: string | null;
  onRequestSubmit: (categoryKey: string, categoryLabel: string, description: string) => void;
  onRequestCancel?: (requestId: string) => void;
}

export function CategorySheet({ isOpen, onClose, category, onRequestSubmit, onRequestCancel }: CategorySheetProps) {
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(null);
  const [selectedSubSubcategory, setSelectedSubSubcategory] = useState<string | null>(null);
  const [note, setNote] = useState("");
  const [step, setStep] = useState<"main" | "sub" | "request">("main");

  const categoryData = {
    "oda-konfor": {
      title: "Oda Konfor",
      subcategories: [
        {
          id: "oda-konfor-direct",
          title: "Oda Konfor",
          items: ["Servis Seti", "Hijyen Malzemeleri", "Hasta Yatağı", "Refakatçi Yatağı", "Gürültü – Ses", "Oda Ekipman", "Diğer"]
        }
      ]
    },
    "temizlik": {
      title: "Temizlik",
      subcategories: [
        {
          id: "temizlik-direct",
          title: "Temizlik",
          items: ["Oda Temizliği", "Banyo – Tuvalet Temizliği", "Çöplerin Alınması", "Çarşaf – Havlu Değişimi", "Yemek Boşlarının Alınması", "Diğer"]
        }
      ]
    },
    "tibbi-destek": {
      title: "Tıbbi Destek",
      subcategories: [
        {
          id: "tibbi-direct",
          title: "Tıbbi Destek",
          items: ["Hemşirem ile görüşmek istiyorum"]
        }
      ]
    },
    "teknik-servis": {
      title: "Teknik Servis",
      subcategories: [
        {
          id: "teknik-direct",
          title: "Teknik Servis",
          items: ["Elektrik Tesisatı", "Su Tesisatı", "İklimlendirme – Klima", "TV – Kumanda – Telefon", "Aydınlatma", "Buzdolabı", "Oda İnterneti", "Çağrı Butonu Arızası", "Diğer"]
        }
      ]
    },
    "tercuman": {
      title: "Tercüman İstiyorum",
      subcategories: [
        {
          id: "tercuman-direct",
          title: "Tercüman İstiyorum",
          items: ["Tercüman Hizmeti"]
        }
      ]
    }
  };

  const currentCategory = category && categoryData[category as keyof typeof categoryData];

  const handleSubcategorySelect = (subcategoryId: string) => {
    setSelectedSubcategory(subcategoryId);
    setStep("sub");
  };

  const handleItemSelect = (item: string) => {
    setSelectedSubSubcategory(item);
    setStep("request");
  };

  const handleBack = () => {
    if (step === "request") {
      setStep("main");
      setSelectedSubSubcategory(null);
    } else if (step === "sub") {
      setStep("main");
      setSelectedSubcategory(null);
    }
  };

  const handleSubmit = () => {
    let newRequestId: string | null = null;
    
    if (category && currentCategory && selectedSubSubcategory) {
      // Add request to the list and get the request ID
      const description = note.trim() || selectedSubSubcategory;
      const requestId = Date.now().toString();
      newRequestId = requestId;
      
      // Call onRequestSubmit with the generated ID
      onRequestSubmit(category, currentCategory.title, description);
    }
    
    // Reset form and close
    setNote("");
    setSelectedSubcategory(null);
    setSelectedSubSubcategory(null);
    setStep("main");
    onClose();
    
    // Show success toast with custom styling
    toast.custom((t) => (
      <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-4 max-w-sm w-full mx-auto">
        <div className="flex items-start gap-3 mb-3">
          <CheckCircle className="w-5 h-5 text-green-600 mt-0.5 flex-shrink-0" />
          <div className="flex-1">
            <h3 className="text-green-700 font-semibold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Talep Gönderildi
            </h3>
            <p className="text-green-600 text-xs mt-1 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
              Talebiniz başarıyla iletildi. En kısa sürede yanıtlanacaktır.
            </p>
          </div>
          <button
            onClick={() => toast.dismiss(t)}
            className="text-green-600 hover:text-green-700 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => {
              toast.dismiss(t);
              if (newRequestId && onRequestCancel) {
                onRequestCancel(newRequestId);
                
                // Show cancellation confirmation toast
                setTimeout(() => {
                  toast.custom((cancelToast) => (
                    <div className="bg-white rounded-3xl shadow-lg border border-gray-200 p-4 max-w-sm w-full mx-auto">
                      <div className="flex items-start gap-3">
                        <div className="flex-1">
                          <h3 className="text-red-700 font-semibold text-sm" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Talep İptal Edildi
                          </h3>
                          <p className="text-red-600 text-xs mt-1 leading-relaxed" style={{ fontFamily: 'Poppins, sans-serif' }}>
                            Talebiniz başarıyla iptal edildi.
                          </p>
                        </div>
                        <button
                          onClick={() => toast.dismiss(cancelToast)}
                          className="text-red-600 hover:text-red-700 transition-colors"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ), {
                    duration: 4000,
                  });
                }, 100);
              }
            }}
            className="flex-1 bg-red-50 hover:bg-red-100 text-red-600 py-2 px-3 rounded-md transition-colors text-xs font-medium"
            style={{ fontFamily: 'Poppins, sans-serif' }}
          >
            Talebi İptal Et
          </button>
        </div>
      </div>
    ), {
      duration: 8000,
    });
  };

  if (!isOpen || !currentCategory) return null;

  return (
    <div className="absolute inset-0 bg-white z-50 flex flex-col" style={{ fontFamily: 'Poppins, sans-serif' }}>
      {/* Status Bar */}
      <div className="flex justify-between items-center px-4 py-3 bg-white">
        <div className="flex items-center gap-1">
          <span className="text-sm font-medium text-black">9:41</span>
        </div>
        
        <div className="flex items-center gap-1">
          <Wifi className="w-4 h-4 text-black" />
          <Signal className="w-4 h-4 text-black" />
          <div className="flex">
            <div className="w-1 h-3 bg-black mr-0.5"></div>
            <div className="w-1 h-3 bg-black mr-0.5"></div>
            <div className="w-1 h-3 bg-black mr-0.5"></div>
            <div className="w-1 h-3 bg-black/50"></div>
          </div>
          <Battery className="w-4 h-4 text-black" />
        </div>
      </div>

      {/* Header with Memorial Logo */}
      <div className="flex items-center justify-between px-4 py-4 border-b border-gray-100">
        {/* Geri Butonu */}
        <button
          onClick={step === "request" ? handleBack : onClose}
          className="flex items-center gap-2 text-black"
        >
          <ChevronLeft className="w-5 h-5" />
          <span className="text-base font-medium">Geri</span>
        </button>
        
        {/* Memorial Logo */}
        <div className="absolute left-1/2 transform -translate-x-1/2">
          <img 
            src={memorialLogo} 
            alt="Memorial Logo" 
            className="h-8 w-auto object-contain"
          />
        </div>
        
        {/* Boş alan (denge için) */}
        <div className="w-16"></div>
      </div>

      {/* Content */}
      <div 
        className="flex-1 px-4 py-6 overflow-y-auto relative"
        style={{
          backgroundImage: `url(${memorialBuildingBg})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Transparan gri overlay */}
        <div className="absolute inset-0 bg-gray-500/60 backdrop-blur-sm z-0"></div>
          {step === "main" && (
            <div className="max-w-md mx-auto relative z-10">
              {/* Kategori Başlığı */}
              <div className="mb-6">
                <h1 className="text-2xl font-semibold text-white mb-2">{currentCategory.title}</h1>
                <p className="text-base text-white">Alt kategori seçin</p>
              </div>
              
              {/* Alt Kategori Listesi */}
              <div className="space-y-3">
                {currentCategory.subcategories[0]?.items.map((item) => {
                  return (
                    <button
                      key={item}
                      className="w-full backdrop-blur-sm rounded-xl p-4 shadow-sm border transition-all duration-200 text-left bg-white/95 border-gray-100 hover:shadow-md hover:bg-white"
                      onClick={() => handleItemSelect(item)}
                    >
                      <p className="text-base font-semibold text-gray-900">
                        {item}
                      </p>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === "request" && (
            <div className="max-w-md mx-auto space-y-6 relative z-10">
              {/* Seçilen Kategori */}
              <div className="bg-red-50/95 backdrop-blur-sm rounded-xl p-4 border border-red-100">
                <p className="text-lg font-semibold text-red-700">{selectedSubSubcategory}</p>
              </div>
              
              {/* Açıklama Alanı */}
              <div>
                <label className="block text-base font-medium text-gray-900 mb-3">
                  Açıklama (Opsiyonel)
                </label>
                <Textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Talebiniz hakkında detay eklemek isterseniz buraya yazabilirsiniz..."
                  rows={4}
                  className="w-full rounded-xl border-gray-200 focus:border-red-500 focus:ring-red-500 bg-white/95 backdrop-blur-sm"
                />
              </div>

              {/* Gönder Butonu */}
              <Button 
                onClick={handleSubmit}
                className="w-full text-white rounded-xl py-3 text-base font-semibold shadow-lg hover:shadow-xl transition-all duration-200"
                style={{ backgroundColor: '#bf1027' }}
                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#a00e23'}
                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#bf1027'}
              >
                <Send className="w-5 h-5 mr-2" />
                Talebi Gönder
              </Button>
            </div>
          )}
        </div>
    </div>
  );
}