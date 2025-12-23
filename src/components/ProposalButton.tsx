import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface ProposalButtonProps {
  variant: "yes" | "no";
  onClick: () => void;
  yesScale?: number;
}

const ProposalButton = ({ variant, onClick, yesScale = 1 }: ProposalButtonProps) => {
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [isWiggling, setIsWiggling] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  const handleNoHover = () => {
    if (variant === "no") {
      setIsWiggling(true);
      // Move the button to a random position
      const maxX = window.innerWidth * 0.3;
      const maxY = window.innerHeight * 0.2;
      const newX = (Math.random() - 0.5) * maxX;
      const newY = (Math.random() - 0.5) * maxY;
      setNoPosition({ x: newX, y: newY });
      
      setTimeout(() => setIsWiggling(false), 500);
    }
  };

  if (variant === "yes") {
    return (
      <button
        onClick={onClick}
        className={cn(
          "relative px-8 py-4 rounded-2xl font-bold text-xl",
          "bg-gradient-to-r from-primary to-primary/80",
          "text-primary-foreground shadow-soft",
          "transform transition-all duration-300 ease-out",
          "hover:shadow-glow hover:scale-110 active:scale-95",
          "focus:outline-none focus:ring-4 focus:ring-primary/30"
        )}
        style={{ 
          transform: `scale(${yesScale})`,
          transition: "transform 0.3s ease-out"
        }}
      >
        <span className="relative z-10 flex items-center gap-2">
          YES <span className="text-2xl animate-pulse-heart">💕</span>
        </span>
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-primary/20 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300" />
      </button>
    );
  }

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleNoHover}
      onTouchStart={handleNoHover}
      className={cn(
        "relative px-8 py-4 rounded-2xl font-bold text-xl",
        "bg-muted text-muted-foreground",
        "transform transition-all duration-300 ease-out",
        "hover:bg-muted/80 active:scale-95",
        "focus:outline-none focus:ring-4 focus:ring-muted/30",
        isWiggling && "animate-wiggle"
      )}
      style={{
        transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
        transition: "transform 0.3s ease-out",
      }}
    >
      <span className="flex items-center gap-2">
        NO <span className="text-2xl">🙈</span>
      </span>
    </button>
  );
};

export default ProposalButton;
