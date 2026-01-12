import { useState, useRef } from "react";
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
      const maxX = window.innerWidth * 0.35;
      const maxY = window.innerHeight * 0.25;
      const newX = (Math.random() - 0.5) * maxX;
      const newY = (Math.random() - 0.5) * maxY;
      setNoPosition({ x: newX, y: newY });
      
      setTimeout(() => setIsWiggling(false), 600);
    }
  };

  if (variant === "yes") {
    return (
      <button
        onClick={onClick}
        className={cn(
          "relative px-10 py-5 rounded-full font-extrabold text-xl",
          "bg-gradient-to-r from-primary via-rose-400 to-coral-400",
          "text-primary-foreground",
          "transform transition-all duration-400 ease-out",
          "hover:shadow-glow active:scale-95",
          "focus:outline-none focus:ring-4 focus:ring-primary/40",
          "overflow-hidden group"
        )}
        style={{ 
          transform: `scale(${yesScale})`,
          transition: "transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
          boxShadow: "0 10px 40px -10px hsl(330 85% 60% / 0.5)",
        }}
      >
        <span className="relative z-10 flex items-center gap-3 font-body">
          YES 
          <span className="text-2xl animate-heartbeat">💖</span>
        </span>
        <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700" />
      </button>
    );
  }

  return (
    <button
      ref={buttonRef}
      onMouseEnter={handleNoHover}
      onTouchStart={handleNoHover}
      className={cn(
        "relative px-10 py-5 rounded-full font-bold text-xl font-body",
        "bg-muted text-muted-foreground",
        "transform transition-all duration-400 ease-out",
        "hover:bg-muted/70 active:scale-95",
        "focus:outline-none focus:ring-4 focus:ring-muted/40",
        "border-2 border-muted-foreground/20",
        isWiggling && "animate-wiggle-dance"
      )}
      style={{
        transform: `translate(${noPosition.x}px, ${noPosition.y}px)`,
        transition: "transform 0.4s cubic-bezier(0.68, -0.55, 0.265, 1.55)",
      }}
    >
      <span className="flex items-center gap-3">
        NO 
        <span className="text-2xl">😅</span>
      </span>
    </button>
  );
};

export default ProposalButton;
