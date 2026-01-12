import { useEffect, useState } from "react";

interface Sparkle {
  id: number;
  left: number;
  top: number;
  size: number;
  delay: number;
  duration: number;
  type: "star" | "circle" | "diamond";
}

const MagicSparkles = () => {
  const [sparkles, setSparkles] = useState<Sparkle[]>([]);

  useEffect(() => {
    const generateSparkles = () => {
      const newSparkles: Sparkle[] = [];
      const types: ("star" | "circle" | "diamond")[] = ["star", "circle", "diamond"];
      
      for (let i = 0; i < 40; i++) {
        newSparkles.push({
          id: i,
          left: Math.random() * 100,
          top: Math.random() * 100,
          size: Math.random() * 8 + 4,
          delay: Math.random() * 5,
          duration: Math.random() * 3 + 2,
          type: types[Math.floor(Math.random() * types.length)],
        });
      }
      setSparkles(newSparkles);
    };

    generateSparkles();
  }, []);

  const getSparkleShape = (type: "star" | "circle" | "diamond") => {
    switch (type) {
      case "star":
        return "✦";
      case "circle":
        return "●";
      case "diamond":
        return "◆";
    }
  };

  const getSparkleColor = (index: number) => {
    const colors = [
      "text-primary",
      "text-secondary", 
      "text-accent",
      "text-violet-400",
      "text-rose-300",
    ];
    return colors[index % colors.length];
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {sparkles.map((sparkle, index) => (
        <div
          key={sparkle.id}
          className={`absolute animate-twinkle ${getSparkleColor(index)}`}
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`,
            fontSize: `${sparkle.size}px`,
            animationDelay: `${sparkle.delay}s`,
            animationDuration: `${sparkle.duration}s`,
            opacity: 0.6,
          }}
        >
          {getSparkleShape(sparkle.type)}
        </div>
      ))}
      
      {/* Floating bubbles */}
      {Array.from({ length: 8 }).map((_, i) => (
        <div
          key={`bubble-${i}`}
          className="absolute animate-float-up"
          style={{
            left: `${10 + i * 12}%`,
            animationDelay: `${i * 1.5}s`,
            animationDuration: `${10 + Math.random() * 5}s`,
          }}
        >
          <div 
            className="rounded-full bg-gradient-to-br from-primary/20 to-secondary/20 backdrop-blur-sm"
            style={{
              width: `${20 + Math.random() * 30}px`,
              height: `${20 + Math.random() * 30}px`,
            }}
          />
        </div>
      ))}
    </div>
  );
};

export default MagicSparkles;
