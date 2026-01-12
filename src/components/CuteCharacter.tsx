const CuteCharacter = () => {
  return (
    <div className="relative animate-gentle-float">
      {/* Main character - cute bunny with heart */}
      <div className="text-[100px] md:text-[140px] filter drop-shadow-2xl">
        🐰
      </div>
      
      {/* Floating elements around character */}
      <div 
        className="absolute -top-4 -left-6 text-3xl animate-heartbeat"
        style={{ animationDelay: "0s" }}
      >
        💝
      </div>
      <div 
        className="absolute -top-2 right-0 text-2xl animate-twinkle"
        style={{ animationDelay: "0.3s" }}
      >
        ✨
      </div>
      <div 
        className="absolute top-1/3 -left-8 text-2xl animate-twinkle"
        style={{ animationDelay: "0.5s" }}
      >
        🌟
      </div>
      <div 
        className="absolute top-1/3 -right-6 text-3xl animate-heartbeat"
        style={{ animationDelay: "0.2s" }}
      >
        💕
      </div>
      <div 
        className="absolute bottom-4 -left-4 text-2xl animate-twinkle"
        style={{ animationDelay: "0.7s" }}
      >
        ⭐
      </div>
      <div 
        className="absolute bottom-4 -right-4 text-2xl animate-twinkle"
        style={{ animationDelay: "0.4s" }}
      >
        💫
      </div>
      <div 
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 text-2xl animate-heartbeat"
      >
        🌸
      </div>
    </div>
  );
};

export default CuteCharacter;
