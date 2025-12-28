const WhatsAppButton = () => {
  return (
    <div className="fixed bottom-6 right-6 z-50 group">
      {/* Tooltip */}
      <div className="absolute right-full mr-3 top-1/2 -translate-y-1/2 bg-white text-gray-800 px-4 py-2 rounded-lg shadow-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300 whitespace-nowrap font-medium text-sm pointer-events-none">
        ¡Escríbenos!
        <div className="absolute left-full top-1/2 -translate-y-1/2 border-8 border-transparent border-l-white" />
      </div>

      {/* Pulse ring effect */}
      <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-25" />
      <div className="absolute inset-0 rounded-full bg-green-400 animate-pulse opacity-40" />

      {/* Button */}
      <a
        href="https://wa.me/51994237337?text=Hola,%20me%20interesa%20información%20sobre%20las%20clases%20de%20Academia%20M.O."
        target="_blank"
        rel="noopener noreferrer"
        className="relative flex items-center justify-center bg-green-500 hover:bg-green-600 text-white p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 hover:shadow-xl animate-bounce-gentle"
        aria-label="Contactar por WhatsApp"
      >
        <img
          src="/icons/whatsapp-icon.svg"
          alt="WhatsApp"
          className="w-10 h-10"
        />
      </a>

      {/* Custom animation styles */}
      <style>{`
        @keyframes bounce-gentle {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-6px); }
        }
        .animate-bounce-gentle {
          animation: bounce-gentle 2s ease-in-out infinite;
        }
        .group:hover .animate-bounce-gentle {
          animation: none;
        }
      `}</style>
    </div>
  );
};

export default WhatsAppButton;
