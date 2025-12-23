import { useEffect, useState } from "react";

interface BurstHeart {
  id: number;
  x: number;
  y: number;
  size: number;
  rotation: number;
}

interface HeartBurstProps {
  trigger: boolean;
  onComplete?: () => void;
}

const HeartBurst = ({ trigger, onComplete }: HeartBurstProps) => {
  const [hearts, setHearts] = useState<BurstHeart[]>([]);

  useEffect(() => {
    if (trigger) {
      const newHearts: BurstHeart[] = [];
      for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2;
        const distance = Math.random() * 150 + 100;
        newHearts.push({
          id: i,
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
          size: Math.random() * 20 + 20,
          rotation: Math.random() * 360,
        });
      }
      setHearts(newHearts);

      setTimeout(() => {
        setHearts([]);
        onComplete?.();
      }, 1000);
    }
  }, [trigger, onComplete]);

  if (!trigger || hearts.length === 0) return null;

  return (
    <div className="fixed inset-0 pointer-events-none flex items-center justify-center z-50">
      {hearts.map((heart) => (
        <div
          key={heart.id}
          className="absolute animate-heart-burst"
          style={{
            fontSize: `${heart.size}px`,
            transform: `translate(${heart.x}px, ${heart.y}px) rotate(${heart.rotation}deg)`,
          }}
        >
          💖
        </div>
      ))}
    </div>
  );
};

export default HeartBurst;
