import React, { useState } from "react";
import { MemorialHeader } from "./components/MemorialHeader";
import { MemorialNavigationCircles } from "./components/MemorialNavigationCircles";
import { WelcomeSection } from "./components/WelcomeSection";
import { MemorialInstructionCard } from "./components/MemorialInstructionCard";
import { MemorialInfoSection } from "./components/MemorialInfoSection";
import { CategorySheet } from "./components/CategorySheet";

import { ActionButtons } from "./components/ActionButtons";
import { FeedbackSheet } from "./components/FeedbackSheet";
import { CancelRequestSheet } from "./components/CancelRequestSheet";
import { Toaster } from "sonner";

import memorialBuildingImage from "figma:asset/5da73d9255f4d591c0088166aab84c80e7559aff.png";

interface Request {
  id: string;
  category: string;
  categoryLabel: string;
  time: string;
  status: "pending" | "completed" | "cancelled";
  description: string;
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [showCancelRequest, setShowCancelRequest] = useState(false);
  const [requests, setRequests] = useState<Request[]>([
    {
      id: "1",
      category: "oda-konfor",
      categoryLabel: "Oda Konforu",
      time: "14:30",
      status: "pending",
      description: "Oda sıcaklığı ayarlanması"
    },
    {
      id: "4",
      category: "teknik-servis",
      categoryLabel: "Teknik Servis",
      time: "09:20",
      status: "pending",
      description: "TV kumandası arızalı"
    }
  ]);

  const handleCategorySelect = (categoryId: string) => {
    setSelectedCategory(selectedCategory === categoryId ? null : categoryId);
  };

  const handleCloseCategory = () => {
    setSelectedCategory(null);
  };

  const handleFeedbackClick = () => {
    setShowFeedback(true);
  };

  const handleCancelClick = () => {
    setShowCancelRequest(true);
  };

  const handleCloseFeedback = () => {
    setShowFeedback(false);
  };

  const handleCloseCancelRequest = () => {
    setShowCancelRequest(false);
  };

  const addRequest = (categoryKey: string, categoryLabel: string, description: string): string => {
    const now = new Date();
    const time = now.toLocaleTimeString('tr-TR', { 
      hour: '2-digit', 
      minute: '2-digit',
      hour12: false 
    });
    
    const requestId = Date.now().toString();
    const newRequest: Request = {
      id: requestId,
      category: categoryKey,
      categoryLabel: categoryLabel,
      time: time,
      status: "pending",
      description: description
    };
    
    setRequests(prev => [newRequest, ...prev]);
    return requestId;
  };

  const removeRequest = (requestId: string) => {
    setRequests(prev => prev.filter(req => req.id !== requestId));
  };

  return (
    <div className="app-root min-h-screen bg-gray-200 flex items-center justify-center">
      <div 
        className="app-shell w-full min-h-screen max-w-md mx-auto lg:max-w-lg xl:max-w-xl lg:min-h-0 lg:h-auto lg:rounded-3xl lg:shadow-2xl lg:overflow-hidden flex flex-col bg-gray-100 relative"
        style={{
          backgroundImage: `url(${memorialBuildingImage})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Silik gri overlay */}
        <div className="absolute inset-0 bg-gray-500/60 backdrop-blur-sm z-0"></div>
        
        {/* Ana içerik */}
        <div className="relative z-10 flex flex-col min-h-screen lg:min-h-0 lg:h-auto">
          <MemorialHeader />
          
          <div className="flex-1 lg:flex-none">
            <WelcomeSection />
            <MemorialInstructionCard />
            <MemorialInfoSection />
            
            <MemorialNavigationCircles onCategorySelect={handleCategorySelect} />
            
            {/* Category Selection Section */}
            {selectedCategory && (
              <CategorySheet
                isOpen={true}
                onClose={handleCloseCategory}
                category={selectedCategory}
                onRequestSubmit={addRequest}
                onRequestCancel={removeRequest}
              />
            )}
            
            <ActionButtons 
              onFeedbackClick={handleFeedbackClick}
              onCancelClick={handleCancelClick}
            />
          </div>
          
          {/* Modal Sheets */}
          <FeedbackSheet 
            isOpen={showFeedback}
            onClose={handleCloseFeedback}
          />
          
          <CancelRequestSheet 
            isOpen={showCancelRequest}
            onClose={handleCloseCancelRequest}
            requests={requests}
            onRemoveRequest={removeRequest}
          />
        </div>
      </div>
      <Toaster 
        position="top-center"
        expand={true}
        richColors={false}
        className="z-[9999]"
        offset={180}
        toastOptions={{
          style: {
            background: 'white',
            border: '3px solid #bf1027',
            color: '#374151',
            zIndex: 9999,
            borderRadius: '28px',
            padding: '28px 32px',
            width: '90vw',
            maxWidth: '500px',
            minHeight: '100px',
            fontSize: '20px',
            fontFamily: 'Poppins, sans-serif',
            fontWeight: '600',
            boxShadow: '0 15px 35px rgba(0, 0, 0, 0.25)',
            lineHeight: '1.5',
            margin: '0 auto',
            left: '50%',
            transform: 'translateX(-50%)',
            position: 'relative',
            textAlign: 'left',
          },
          duration: 8000,
        }}
      />
    </div>
  );
}