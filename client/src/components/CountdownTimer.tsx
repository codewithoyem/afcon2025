import { useState, useEffect } from "react";
import { intervalToDuration } from "date-fns";
import { motion } from "framer-motion";

interface CountdownTimerProps {
  targetDate: Date;
}

export function CountdownTimer({ targetDate }: CountdownTimerProps) {
  const [timeLeft, setTimeLeft] = useState(intervalToDuration({
    start: new Date(),
    end: targetDate
  }));

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      if (now > targetDate) {
        clearInterval(timer);
        return;
      }
      setTimeLeft(intervalToDuration({
        start: now,
        end: targetDate
      }));
    }, 1000);

    return () => clearInterval(timer);
  }, [targetDate]);

  const units = [
    { label: "Days", value: timeLeft.days || 0 },
    { label: "Hours", value: timeLeft.hours || 0 },
    { label: "Mins", value: timeLeft.minutes || 0 },
    { label: "Secs", value: timeLeft.seconds || 0 },
  ];

  return (
    <div className="flex gap-4 md:gap-8 justify-center my-8">
      {units.map(({ label, value }) => (
        <div key={label} className="flex flex-col items-center gap-2">
          <div className="relative group">
            <div className="absolute inset-0 bg-primary/20 blur-xl rounded-full group-hover:bg-primary/40 transition-all duration-500 opacity-0 group-hover:opacity-100" />
            <motion.div 
              key={value}
              initial={{ y: 5, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="relative w-16 h-20 md:w-24 md:h-32 bg-card/80 backdrop-blur-sm border border-white/10 rounded-xl flex items-center justify-center tech-border-corner"
            >
              <span className="text-3xl md:text-6xl font-display font-bold text-white tabular-nums drop-shadow-[0_2px_10px_rgba(0,0,0,0.5)]">
                {String(value).padStart(2, '0')}
              </span>
            </motion.div>
          </div>
          <span className="text-[10px] md:text-xs font-mono uppercase tracking-[0.2em] text-muted-foreground">{label}</span>
        </div>
      ))}
    </div>
  );
}
