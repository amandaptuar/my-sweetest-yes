import { useEffect, useCallback } from "react";
import confetti from "canvas-confetti";

interface ConfettiExplosionProps {
  trigger: boolean;
  onComplete?: () => void;
}

const ConfettiExplosion = ({ trigger, onComplete }: ConfettiExplosionProps) => {
  const fireConfetti = useCallback(() => {
    const duration = 3000;
    const animationEnd = Date.now() + duration;
    const colors = ["#ec4899", "#f472b6", "#38bdf8", "#fbbf24", "#a78bfa", "#fb7185"];

    const randomInRange = (min: number, max: number) => {
      return Math.random() * (max - min) + min;
    };

    // Initial burst from center
    confetti({
      particleCount: 100,
      spread: 100,
      origin: { x: 0.5, y: 0.5 },
      colors: colors,
      startVelocity: 45,
      gravity: 0.8,
      shapes: ["circle", "square"],
      scalar: 1.2,
    });

    // Side cannons
    setTimeout(() => {
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: colors,
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: colors,
      });
    }, 200);

    // Continuous rain effect
    const interval = setInterval(() => {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        clearInterval(interval);
        onComplete?.();
        return;
      }

      const particleCount = 3;

      confetti({
        particleCount,
        startVelocity: 0,
        ticks: 200,
        origin: {
          x: randomInRange(0.2, 0.8),
          y: 0,
        },
        colors: colors,
        shapes: ["circle"],
        gravity: randomInRange(0.4, 0.6),
        scalar: randomInRange(0.8, 1.2),
        drift: randomInRange(-0.4, 0.4),
      });
    }, 100);

    return () => clearInterval(interval);
  }, [onComplete]);

  useEffect(() => {
    if (trigger) {
      fireConfetti();
    }
  }, [trigger, fireConfetti]);

  return null;
};

export default ConfettiExplosion;
