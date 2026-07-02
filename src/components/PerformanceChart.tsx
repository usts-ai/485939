import { motion } from 'framer-motion';
import { performanceData } from '../data/mockData';

export default function PerformanceChart() {
  const maxLoad = Math.max(...performanceData.map((d) => d.loadTime));
  const maxRequests = Math.max(...performanceData.map((d) => d.requests));
  const width = 100;
  const height = 60;
  const padding = 4;

  const loadPoints = performanceData
    .map((d, i) => {
      const x =
        padding +
        (i / (performanceData.length - 1)) * (width - padding * 2);
      const y =
        height -
        padding -
        (d.loadTime / maxLoad) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  const requestPoints = performanceData
    .map((d, i) => {
      const x =
        padding +
        (i / (performanceData.length - 1)) * (width - padding * 2);
      const y =
        height -
        padding -
        (d.requests / maxRequests) * (height - padding * 2);
      return `${x},${y}`;
    })
    .join(' ');

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white sm:text-xl">
            Evolution des performances
          </h3>
          <p className="text-sm text-white/50">
            Temps de chargement et volume de requetes
          </p>
        </div>
        <div className="flex gap-4 text-xs sm:text-sm">
          <span className="flex items-center gap-2 text-white/70">
            <span className="h-2.5 w-2.5 rounded-full bg-[#40E0D0]" />
            Temps de chargement
          </span>
          <span className="flex items-center gap-2 text-white/70">
            <span className="h-2.5 w-2.5 rounded-full bg-[#7B1FA2]" />
            Requetes
          </span>
        </div>
      </div>

      <div className="relative">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="h-48 w-full sm:h-56"
          preserveAspectRatio="none"
        >
          {[0, 1, 2, 3].map((i) => (
            <line
              key={i}
              x1={padding}
              y1={padding + (i * (height - padding * 2)) / 3}
              x2={width - padding}
              y2={padding + (i * (height - padding * 2)) / 3}
              stroke="rgba(255,255,255,0.06)"
              strokeWidth="0.2"
            />
          ))}

          <motion.polyline
            fill="none"
            stroke="#7B1FA2"
            strokeWidth="0.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={requestPoints}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
          />

          <motion.polyline
            fill="none"
            stroke="#40E0D0"
            strokeWidth="1"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={loadPoints}
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.5, delay: 0.3, ease: 'easeInOut' }}
          />

          {performanceData.map((d, i) => {
            const x =
              padding +
              (i / (performanceData.length - 1)) * (width - padding * 2);
            const y =
              height -
              padding -
              (d.loadTime / maxLoad) * (height - padding * 2);
            return (
              <motion.circle
                key={d.month}
                cx={x}
                cy={y}
                r="1.2"
                fill="#40E0D0"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.5 + i * 0.1 }}
              />
            );
          })}
        </svg>

        <div className="mt-2 flex justify-between px-1">
          {performanceData.map((d) => (
            <span key={d.month} className="text-xs text-white/40">
              {d.month}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {performanceData.slice(-3).map((d, i) => (
          <motion.div
            key={d.month}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.8 + i * 0.1 }}
            className="rounded-xl bg-white/5 p-3 text-center"
          >
            <p className="text-xs text-white/50">{d.month}</p>
            <p className="text-lg font-bold text-[#40E0D0]">{d.loadTime}s</p>
            <p className="text-xs text-white/40">
              {(d.requests / 1000).toFixed(1)}k req
            </p>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
