import { motion } from 'framer-motion';

interface StatCardProps {
  label: string;
  value: number;
  suffix?: string;
  change: string;
  positive: boolean;
  color: string;
  index: number;
}

export default function StatCard({
  label,
  value,
  suffix = '',
  change,
  positive,
  color,
  index,
}: StatCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5, ease: 'easeOut' }}
      whileHover={{ y: -6, scale: 1.02 }}
      className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl sm:p-6"
    >
      <div
        className="absolute -right-4 -top-4 h-24 w-24 rounded-full opacity-20 blur-2xl"
        style={{ background: color }}
      />
      <p className="text-xs font-medium uppercase tracking-wider text-white/60 sm:text-sm">
        {label}
      </p>
      <div className="mt-3 flex items-end justify-between">
        <motion.span
          className="text-3xl font-bold text-white sm:text-4xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: index * 0.1 + 0.3 }}
        >
          {value}
          {suffix && (
            <span className="text-lg text-white/70 sm:text-xl">{suffix}</span>
          )}
        </motion.span>
        <span
          className={`rounded-full px-2.5 py-1 text-xs font-semibold sm:text-sm ${
            positive
              ? 'bg-emerald-500/20 text-emerald-400'
              : 'bg-red-500/20 text-red-400'
          }`}
        >
          {change}
        </span>
      </div>
      <motion.div
        className="mt-4 h-1 rounded-full bg-white/10"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: 1 }}
        transition={{ delay: index * 0.1 + 0.4, duration: 0.8 }}
        style={{ originX: 0 }}
      >
        <div
          className="h-full rounded-full"
          style={{
            width: `${60 + index * 10}%`,
            background: `linear-gradient(90deg, ${color}, transparent)`,
          }}
        />
      </motion.div>
    </motion.div>
  );
}
