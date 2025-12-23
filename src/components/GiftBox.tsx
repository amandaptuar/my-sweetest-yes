import { useState } from "react";
import { cn } from "@/lib/utils";

interface GiftBoxProps {
  onOpen: () => void;
  isOpen: boolean;
}

const GiftBox = ({ onOpen, isOpen }: GiftBoxProps) => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <button
      onClick={onOpen}
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
      className={cn(
        "relative transition-transform duration-300",
        isHovering && !isOpen && "animate-gift-shake",
        isOpen && "scale-110"
      )}
      disabled={isOpen}
    >
      <div className={cn(
        "text-8xl md:text-9xl transition-all duration-500",
        isOpen ? "opacity-0 scale-150" : "opacity-100"
      )}>
        🎁
      </div>
      
      {isOpen && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl animate-scale-in">✨💖✨</div>
        </div>
      )}
      
      {!isOpen && (
        <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 text-sm text-muted-foreground font-medium whitespace-nowrap">
          Tap to open 💝
        </div>
      )}

      {/* Sparkles around gift */}
      {isHovering && !isOpen && (
        <>
          <div className="absolute -top-4 -left-4 text-xl animate-pulse">✨</div>
          <div className="absolute -top-4 -right-4 text-xl animate-pulse" style={{ animationDelay: "0.2s" }}>✨</div>
          <div className="absolute -bottom-4 -left-4 text-xl animate-pulse" style={{ animationDelay: "0.4s" }}>✨</div>
          <div className="absolute -bottom-4 -right-4 text-xl animate-pulse" style={{ animationDelay: "0.6s" }}>✨</div>
        </>
      )}
    </button>
  );
};

export default GiftBox;
