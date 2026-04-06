import { motion } from 'framer-motion';

interface RiskGaugeProps {
  score: number;
}

export function RiskGauge({ score }: RiskGaugeProps) {
  const color = score > 70 ? 'hsl(0, 72%, 51%)' : score > 40 ? 'hsl(38, 92%, 50%)' : 'hsl(142, 72%, 50%)';
  const label = score > 70 ? 'Critical' : score > 40 ? 'Warning' : 'Normal';
  const circumference = 2 * Math.PI * 45;
  const strokeDashoffset = circumference - (score / 100) * circumference * 0.75;

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-32 h-32">
        <svg className="w-full h-full -rotate-135" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="hsl(222, 30%, 18%)" strokeWidth="8" strokeDasharray={`${circumference * 0.75} ${circumference * 0.25}`} />
          <motion.circle
            cx="50" cy="50" r="45" fill="none" stroke={color} strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1, ease: 'easeOut' }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <motion.span
            className="text-2xl font-bold text-foreground"
            key={score}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.3 }}
          >
            {score}%
          </motion.span>
          <span className="text-xs text-muted-foreground">Risk Score</span>
        </div>
      </div>
      <span className="text-xs font-medium mt-2" style={{ color }}>{label}</span>
    </div>
  );
}
