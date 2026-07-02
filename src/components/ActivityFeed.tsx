import { motion } from 'framer-motion';
import { activityFeed } from '../data/mockData';

export default function ActivityFeed() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white sm:text-xl">
          Activite recente
        </h3>
        <p className="text-sm text-white/50">
          Dernieres actions sur la plateforme
        </p>
      </div>

      <div className="space-y-4">
        {activityFeed.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 + i * 0.1 }}
            whileHover={{ x: 4 }}
            className="flex items-center gap-4 rounded-xl p-3 transition-colors hover:bg-white/5"
          >
            <motion.img
              src={item.avatar}
              alt={item.user}
              className="h-10 w-10 shrink-0 rounded-full object-cover ring-2 ring-white/10"
              whileHover={{ scale: 1.1 }}
            />
            <div className="min-w-0 flex-1">
              <p className="text-sm text-white">
                <span className="font-semibold">{item.user}</span>{' '}
                <span className="text-white/60">{item.action}</span>
              </p>
              <p className="mt-0.5 text-xs text-white/40">{item.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
