import { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import Header from '../components/Header';
import Sidebar from '../components/Sidebar';
import Footer from '../components/Footer';
import StatCard from '../components/StatCard';
import PerformanceChart from '../components/PerformanceChart';
import ActivityChart from '../components/ActivityChart';
import NotificationsPanel from '../components/NotificationsPanel';
import ActivityFeed from '../components/ActivityFeed';
import UsersTable from '../components/UsersTable';
import { Section, navItems, stats, heroImage } from '../data/mockData';

export default function DashboardPage() {
  const [activeSection, setActiveSection] = useState<Section>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { scrollY } = useScroll();
  const heroY = useTransform(scrollY, [0, 400], [0, 120]);
  const heroOpacity = useTransform(scrollY, [0, 300], [1, 0.3]);

  const activeLabel =
    navItems.find((item) => item.id === activeSection)?.label ?? 'Dashboard';

  return (
    <div className="flex min-h-screen bg-[#0a0f1e] text-white">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#007BFF]/20 blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-96 w-96 rounded-full bg-[#7B1FA2]/20 blur-[120px]" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#40E0D0]/15 blur-[100px]" />
      </div>

      <Sidebar
        activeSection={activeSection}
        onSectionChange={setActiveSection}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="relative flex min-w-0 flex-1 flex-col">
        <Header
          onMenuToggle={() => setSidebarOpen(true)}
          activeLabel={activeLabel}
        />

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <motion.section
            style={{ y: heroY, opacity: heroOpacity }}
            className="relative mb-8 overflow-hidden rounded-3xl border border-white/10"
          >
            <div className="absolute inset-0">
              <img
                src={heroImage}
                alt="Tableau de bord analytique"
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-[#0a0f1e]/95 via-[#0a0f1e]/80 to-[#007BFF]/30" />
            </div>

            <div className="relative px-6 py-10 sm:px-10 sm:py-14 lg:py-16">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7 }}
              >
                <motion.span
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.2 }}
                  className="inline-block rounded-full border border-[#40E0D0]/30 bg-[#40E0D0]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#40E0D0]"
                >
                  Modernisation en cours
                </motion.span>

                <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="block"
                  >
                    Pilotez votre
                  </motion.span>
                  <motion.span
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.45 }}
                    className="block bg-gradient-to-r from-[#00C9FF] to-[#92FE9D] bg-clip-text text-transparent"
                  >
                    application en temps reel
                  </motion.span>
                </h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="mt-4 max-w-xl text-sm leading-relaxed text-white/60 sm:text-base"
                >
                  Optimisez les performances, modernisez l interface et gerez
                  les notifications et commentaires depuis un tableau de bord
                  unifie.
                </motion.p>

                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.75 }}
                  className="mt-6 flex flex-wrap gap-3"
                >
                  <motion.button
                    whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(0,201,255,0.4)' }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-xl bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-6 py-3 text-sm font-semibold text-white"
                  >
                    Voir les analytics
                  </motion.button>
                  <motion.button
                    whileHover={{ scale: 1.03, borderColor: 'rgba(64,224,208,0.5)' }}
                    whileTap={{ scale: 0.98 }}
                    className="rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-semibold text-white backdrop-blur-sm"
                  >
                    Rapport de performance
                  </motion.button>
                </motion.div>
              </motion.div>
            </div>
          </motion.section>

          <AnimatePresence mode="wait">
            {activeSection === 'overview' && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                  {stats.map((stat, i) => (
                    <StatCard key={stat.id} {...stat} index={i} />
                  ))}
                </div>

                <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
                  <div className="lg:col-span-2">
                    <PerformanceChart />
                  </div>
                  <ActivityFeed />
                </div>

                <ActivityChart />
              </motion.div>
            )}

            {activeSection === 'performance' && (
              <motion.div
                key="performance"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {stats.slice(1, 3).map((stat, i) => (
                    <StatCard key={stat.id} {...stat} index={i} />
                  ))}
                </div>
                <PerformanceChart />
                <ActivityChart />

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="grid grid-cols-1 gap-4 sm:grid-cols-3"
                >
                  {[
                    { label: 'Requetes API optimisees', value: '94%', color: '#40E0D0' },
                    { label: 'Cache hit ratio', value: '87%', color: '#007BFF' },
                    { label: 'Reduction bundle JS', value: '-42%', color: '#7B1FA2' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                      whileHover={{ y: -4 }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-6 text-center backdrop-blur-xl"
                    >
                      <p
                        className="text-3xl font-bold"
                        style={{ color: item.color }}
                      >
                        {item.value}
                      </p>
                      <p className="mt-2 text-sm text-white/50">{item.label}</p>
                    </motion.div>
                  ))}
                </motion.div>
              </motion.div>
            )}

            {activeSection === 'users' && (
              <motion.div
                key="users"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  {[
                    { label: 'Total utilisateurs', value: '12 847', color: '#007BFF' },
                    { label: 'Nouveaux ce mois', value: '+428', color: '#40E0D0' },
                    { label: 'Taux de retention', value: '94.2%', color: '#7B1FA2' },
                  ].map((item, i) => (
                    <motion.div
                      key={item.label}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                      whileHover={{ scale: 1.02 }}
                      className="rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl"
                    >
                      <p className="text-sm text-white/50">{item.label}</p>
                      <p
                        className="mt-2 text-3xl font-bold"
                        style={{ color: item.color }}
                      >
                        {item.value}
                      </p>
                    </motion.div>
                  ))}
                </div>
                <UsersTable />
              </motion.div>
            )}

            {activeSection === 'notifications' && (
              <motion.div
                key="notifications"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                  <NotificationsPanel />
                  <ActivityFeed />
                </div>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="rounded-2xl border border-white/10 bg-gradient-to-r from-[#007BFF]/10 to-[#7B1FA2]/10 p-6 backdrop-blur-xl sm:p-8"
                >
                  <h3 className="text-lg font-semibold text-white sm:text-xl">
                    Systeme de commentaires en temps reel
                  </h3>
                  <p className="mt-2 text-sm text-white/50">
                    Les utilisateurs peuvent desormais echanger instantanement
                    sur les mises a jour et fonctionnalites de l application.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    {['Commentaires actifs', 'Modération auto', 'Firebase sync'].map(
                      (tag, i) => (
                        <motion.span
                          key={tag}
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: 0.5 + i * 0.1 }}
                          whileHover={{ scale: 1.05 }}
                          className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs font-medium text-white/70"
                        >
                          {tag}
                        </motion.span>
                      )
                    )}
                  </div>
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </main>

        <Footer />
      </div>
    </div>
  );
}
