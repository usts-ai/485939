import { motion } from 'framer-motion';
import { notifications } from '../data/mockData';

const typeColors: Record<string, string> = {
  comment: '#007BFF',
  success: '#40E0D0',
  user: '#7B1FA2',
  deploy: '#00C9FF',
  warning: '#FF6600',
};

export default function NotificationsPanel() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-white sm:text-xl">
            Notifications en temps reel
          </h3>
          <p className="text-sm text-white/50">
            Alertes et mises a jour de la plateforme
          </p>
        </div>
        <motion.span
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ repeat: Infinity, duration: 2 }}
          className="flex h-3 w-3 rounded-full bg-emerald-400"
        />
      </div>

      <div className="space-y-3">
        {notifications.map((notif, i) => (
          <motion.div
            key={notif.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.08 }}
            whileHover={{ x: 4, backgroundColor: 'rgba(255,255,255,0.08)' }}
            className={`flex items-start gap-4 rounded-xl p-4 transition-colors ${
              notif.unread ? 'bg-white/5' : 'bg-transparent'
            }`}
          >
            <div
              className="mt-1 h-2.5 w-2.5 shrink-0 rounded-full"
              style={{ background: typeColors[notif.type] }}
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-2">
                <p className="font-medium text-white">{notif.title}</p>
                {notif.unread && (
                  <span className="shrink-0 rounded-full bg-[#007BFF]/30 px-2 py-0.5 text-[10px] font-semibold uppercase text-[#00C9FF]">
                    Nouveau
                  </span>
                )}
              </div>
              <p className="mt-1 text-sm text-white/50">{notif.message}</p>
              <p className="mt-2 text-xs text-white/30">{notif.time}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}
