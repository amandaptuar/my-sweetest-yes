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
        "relative transition-transform duration-500",
        isHovering && !isOpen && "animate-gift-bounce",
        isOpen && "scale-125"
      )}
      disabled={isOpen}
    >
      <div className={cn(
        "text-[100px] md:text-[130px] transition-all duration-700",
        isOpen ? "opacity-0 scale-150 rotate-12" : "opacity-100"
      )}>
        🎀
      </div>
      
      {isOpen && (
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-6xl animate-bounce-in">🌟💝🌟</div>
        </div>
      )}
      
      {!isOpen && (
        <div className="absolute -bottom-10 left-1/2 -translate-x-1/2 whitespace-nowrap">
          <span className="text-sm text-muted-foreground font-semibold bg-card/80 backdrop-blur-sm px-4 py-2 rounded-full shadow-sm">
            ✨ Tap to unwrap ✨
          </span>
        </div>
      )}

      {/* Sparkles around gift */}
      {isHovering && !isOpen && (
        <>
          <div className="absolute -top-6 -left-6 text-2xl animate-sparkle-pop">⭐</div>
          <div className="absolute -top-6 -right-6 text-2xl animate-sparkle-pop" style={{ animationDelay: "0.1s" }}>✨</div>
          <div className="absolute top-1/2 -left-8 text-2xl animate-sparkle-pop" style={{ animationDelay: "0.2s" }}>💫</div>
          <div className="absolute top-1/2 -right-8 text-2xl animate-sparkle-pop" style={{ animationDelay: "0.3s" }}>🌟</div>
          <div className="absolute -bottom-2 -left-6 text-2xl animate-sparkle-pop" style={{ animationDelay: "0.4s" }}>✨</div>
          <div className="absolute -bottom-2 -right-6 text-2xl animate-sparkle-pop" style={{ animationDelay: "0.5s" }}>⭐</div>
        </>
      )}
    </button>
  );
};

export default GiftBox;
