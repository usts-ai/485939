import { motion } from 'framer-motion';
import { activityData } from '../data/mockData';

export default function ActivityChart() {
  const maxSessions = Math.max(...activityData.map((d) => d.sessions));

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.2 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white sm:text-xl">
          Activite hebdomadaire
        </h3>
        <p className="text-sm text-white/50">Sessions et notifications par jour</p>
      </div>

      <div className="flex h-48 items-end justify-between gap-2 sm:h-56 sm:gap-3">
        {activityData.map((d, i) => {
          const heightPercent = (d.sessions / maxSessions) * 100;
          const notifHeight = (d.notifications / maxSessions) * 100;
          return (
            <div key={d.day} className="flex flex-1 flex-col items-center gap-2">
              <div className="relative flex h-full w-full items-end justify-center gap-1">
                <motion.div
                  className="w-2/5 rounded-t-lg bg-gradient-to-t from-[#007BFF] to-[#00C9FF] sm:w-3/5"
                  initial={{ height: 0 }}
                  animate={{ height: `${heightPercent}%` }}
                  transition={{
                    delay: 0.3 + i * 0.08,
                    duration: 0.6,
                    ease: 'easeOut',
                  }}
                  whileHover={{ opacity: 0.8 }}
                />
                <motion.div
                  className="w-2/5 rounded-t-lg bg-gradient-to-t from-[#7B1FA2] to-[#E040FB] sm:w-3/5"
                  initial={{ height: 0 }}
                  animate={{ height: `${notifHeight}%` }}
                  transition={{
                    delay: 0.4 + i * 0.08,
                    duration: 0.6,
                    ease: 'easeOut',
                  }}
                  whileHover={{ opacity: 0.8 }}
                />
              </div>
              <span className="text-xs text-white/50">{d.day}</span>
            </div>
          );
        })}
      </div>

      <div className="mt-4 flex justify-center gap-6 text-xs sm:text-sm">
        <span className="flex items-center gap-2 text-white/70">
          <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-t from-[#007BFF] to-[#00C9FF]" />
          Sessions
        </span>
        <span className="flex items-center gap-2 text-white/70">
          <span className="h-2.5 w-2.5 rounded-sm bg-gradient-to-t from-[#7B1FA2] to-[#E040FB]" />
          Notifications
        </span>
      </div>
    </motion.div>
  );
}
