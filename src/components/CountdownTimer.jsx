import { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';

function pad(n) {
  return String(n).padStart(2, '0');
}

function getTimeLeft(targetDate) {
  const diff = new Date(targetDate) - new Date();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / 1000 / 60) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

export default function CountdownTimer({ date, compact = false }) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft(date));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft(date));
    }, 1000);
    return () => clearInterval(timer);
  }, [date]);

  if (!timeLeft) {
    return (
      <div className="flex items-center gap-1.5 text-brand-500 font-mono text-sm font-medium">
        <Clock size={14} />
        <span>Event Started!</span>
      </div>
    );
  }

  if (compact) {
    return (
      <div className="flex items-center gap-1.5 font-mono text-xs font-medium text-gray-500 dark:text-gray-400">
        <Clock size={12} className="text-brand-500" />
        <span>
          {timeLeft.days > 0 && `${timeLeft.days}d `}
          {pad(timeLeft.hours)}h {pad(timeLeft.minutes)}m {pad(timeLeft.seconds)}s
        </span>
      </div>
    );
  }

  const units = [
    { label: 'Days', value: timeLeft.days },
    { label: 'Hours', value: timeLeft.hours },
    { label: 'Mins', value: timeLeft.minutes },
    { label: 'Secs', value: timeLeft.seconds },
  ];

  return (
    <div className="flex items-center gap-2">
      {units.map(({ label, value }, i) => (
        <div key={label}>
          <div className="countdown-box animate-countdown">
            <span className="text-xl font-display font-bold text-brand-500 tabular-nums">
              {pad(value)}
            </span>
            <span className="text-[10px] font-mono text-gray-500 dark:text-gray-400 mt-0.5 uppercase tracking-wider">
              {label}
            </span>
          </div>
        </div>
      ))}
    </div>
  );
}
