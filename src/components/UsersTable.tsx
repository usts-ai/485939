import { motion } from 'framer-motion';
import { users } from '../data/mockData';

export default function UsersTable() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xl sm:p-6"
    >
      <div className="mb-6">
        <h3 className="text-lg font-semibold text-white sm:text-xl">
          Gestion des utilisateurs
        </h3>
        <p className="text-sm text-white/50">
          Liste des membres et leurs roles
        </p>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px]">
          <thead>
            <tr className="border-b border-white/10 text-left text-xs uppercase tracking-wider text-white/40">
              <th className="pb-4 pr-4">Utilisateur</th>
              <th className="pb-4 pr-4">Role</th>
              <th className="pb-4 pr-4">Statut</th>
              <th className="pb-4">Email</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user, i) => (
              <motion.tr
                key={user.id}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.08 }}
                whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
                className="border-b border-white/5 transition-colors"
              >
                <td className="py-4 pr-4">
                  <div className="flex items-center gap-3">
                    <img
                      src={user.avatar}
                      alt={user.name}
                      className="h-9 w-9 rounded-full object-cover ring-2 ring-white/10"
                    />
                    <span className="font-medium text-white">{user.name}</span>
                  </div>
                </td>
                <td className="py-4 pr-4">
                  <span className="rounded-full bg-[#7B1FA2]/20 px-3 py-1 text-xs font-medium text-[#E040FB]">
                    {user.role}
                  </span>
                </td>
                <td className="py-4 pr-4">
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium ${
                      user.status === 'actif'
                        ? 'bg-emerald-500/20 text-emerald-400'
                        : 'bg-white/10 text-white/40'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        user.status === 'actif'
                          ? 'bg-emerald-400'
                          : 'bg-white/30'
                      }`}
                    />
                    {user.status}
                  </span>
                </td>
                <td className="py-4 text-sm text-white/50">{user.email}</td>
              </motion.tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
