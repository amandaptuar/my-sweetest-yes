import { useEffect, useState } from "react";

interface CountdownTimerProps {
  targetDate: Date;
}

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
}

const CountdownTimer = ({ targetDate }: CountdownTimerProps) => {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const now = new Date().getTime();
      const target = targetDate.getTime();
      const difference = target - now;

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
          minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
          seconds: Math.floor((difference % (1000 * 60)) / 1000),
        });
      } else {
        setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const TimeBlock = ({ value, label, emoji }: { value: number; label: string; emoji: string }) => (
    <div className="flex flex-col items-center gap-2">
      <div className="relative glass-card rounded-3xl p-5 md:p-7 min-w-[80px] md:min-w-[100px] shadow-card animate-countdown-flip">
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 text-lg">{emoji}</div>
        <span className="text-4xl md:text-6xl font-bold bg-gradient-to-br from-primary to-secondary bg-clip-text text-transparent font-display">
          {value.toString().padStart(2, "0")}
        </span>
      </div>
      <span className="text-sm md:text-base text-muted-foreground font-semibold uppercase tracking-wide">
        {label}
      </span>
    </div>
  );

  return (
    <div className="flex gap-2 md:gap-4 justify-center flex-wrap">
      <TimeBlock value={timeLeft.days} label="Days" emoji="📅" />
      <div className="flex items-center text-3xl text-primary/40 font-bold self-start mt-8 animate-pulse">:</div>
      <TimeBlock value={timeLeft.hours} label="Hours" emoji="⏰" />
      <div className="flex items-center text-3xl text-primary/40 font-bold self-start mt-8 animate-pulse">:</div>
      <TimeBlock value={timeLeft.minutes} label="Mins" emoji="⌛" />
      <div className="flex items-center text-3xl text-primary/40 font-bold self-start mt-8 animate-pulse">:</div>
      <TimeBlock value={timeLeft.seconds} label="Secs" emoji="✨" />
    </div>
  );
};

export default CountdownTimer;
