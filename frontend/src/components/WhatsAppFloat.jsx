import { useState } from "react";
import { MessageCircle, X, Send, HelpCircle, Calculator, Phone, FileText } from "lucide-react";

const WhatsAppFloat = () => {
  const [isOpen, setIsOpen] = useState(false);
  const whatsappNumber = "919977186988";

  const quickOptions = [
    {
      icon: FileText,
      label: "Explore Plans",
      message: "Hi, I want to explore LIC insurance plans. Please share details.",
    },
    {
      icon: Calculator,
      label: "Calculate Premium",
      message: "Hi, I want to calculate premium for LIC plans. Please help.",
    },
    {
      icon: Phone,
      label: "Talk to Agent",
      message: "Hi, I would like to speak with you regarding LIC plans.",
    },
    {
      icon: HelpCircle,
      label: "Claim Support",
      message: "Hi, I need help with claim process. Please guide me.",
    },
  ];

  const openWhatsApp = (message) => {
    const encodedMessage = encodeURIComponent(message);
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodedMessage}`,
      "_blank"
    );
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50" data-testid="whatsapp-float">
      {/* Quick Options Panel */}
      {isOpen && (
        <div 
          className="absolute bottom-20 right-0 w-72 bg-white rounded-2xl shadow-2xl border border-gray-100 overflow-hidden animate-fade-in"
          data-testid="whatsapp-options-panel"
        >
          <div className="bg-[#25D366] p-4 text-white">
            <h3 className="font-bold text-lg" style={{ fontFamily: 'Merriweather, serif' }}>
              How can I help you?
            </h3>
            <p className="text-sm text-white/90 mt-1">
              Select an option to start chat
            </p>
          </div>
          
          <div className="p-3">
            {quickOptions.map((option, index) => (
              <button
                key={index}
                onClick={() => openWhatsApp(option.message)}
                data-testid={`whatsapp-option-${index}`}
                className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 transition-colors text-left group"
              >
                <div className="w-10 h-10 rounded-full bg-slate-100 group-hover:bg-[#25D366]/10 flex items-center justify-center transition-colors">
                  <option.icon className="w-5 h-5 text-gray-600 group-hover:text-[#25D366]" />
                </div>
                <span className="font-medium text-gray-700 group-hover:text-gray-900">
                  {option.label}
                </span>
              </button>
            ))}
          </div>

          <div className="border-t border-gray-100 p-3">
            <button
              onClick={() => openWhatsApp("Hi, I have a query about LIC plans.")}
              data-testid="whatsapp-custom-message"
              className="w-full flex items-center justify-center gap-2 p-3 bg-[#25D366] hover:bg-[#128C7E] text-white rounded-xl font-semibold transition-colors"
            >
              <Send className="w-4 h-4" />
              Send Custom Message
            </button>
          </div>
        </div>
      )}

      {/* Main Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        data-testid="whatsapp-main-btn"
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-lg transition-all duration-300 ${
          isOpen 
            ? "bg-gray-700 hover:bg-gray-800" 
            : "bg-[#25D366] hover:bg-[#128C7E] whatsapp-pulse"
        }`}
        aria-label={isOpen ? "Close WhatsApp menu" : "Open WhatsApp menu"}
      >
        {isOpen ? (
          <X className="w-7 h-7 text-white" />
        ) : (
          <MessageCircle className="w-7 h-7 text-white" />
        )}
      </button>

      {/* Tooltip */}
      {!isOpen && (
        <div className="absolute bottom-20 right-0 bg-gray-800 text-white text-sm px-3 py-2 rounded-lg shadow-lg whitespace-nowrap hidden md:block">
          Chat with us on WhatsApp
          <div className="absolute -bottom-1 right-6 w-2 h-2 bg-gray-800 transform rotate-45"></div>
        </div>
      )}
    </div>
  );
};

export default WhatsAppFloat;
