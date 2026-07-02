import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  onMenuToggle: () => void;
  activeLabel: string;
}

export default function Header({ onMenuToggle, activeLabel }: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={`sticky top-0 z-30 border-b transition-all duration-300 ${
        scrolled
          ? 'border-white/10 bg-[#0a0f1e]/90 backdrop-blur-xl'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-4">
          <motion.button
            onClick={onMenuToggle}
            whileTap={{ scale: 0.95 }}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="Ouvrir le menu"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </motion.button>
          <div>
            <motion.h1
              key={activeLabel}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-lg font-bold text-white sm:text-xl"
            >
              {activeLabel}
            </motion.h1>
            <p className="hidden text-xs text-white/40 sm:block">
              Plateforme de gestion applicative
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-4">
          <div className="hidden items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-2 sm:flex">
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 text-white/40" stroke="currentColor" strokeWidth="2">
              <circle cx="11" cy="11" r="8" />
              <path d="M21 21l-4.35-4.35" />
            </svg>
            <span className="text-sm text-white/40">Rechercher...</span>
          </div>

          <motion.button
            onClick={() => setShowNotif(!showNotif)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="relative flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white"
            aria-label="Notifications"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
              <path d="M18 8A6 6 0 006 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 01-3.46 0" />
            </svg>
            <motion.span
              animate={{ scale: [1, 1.3, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#FF6600] text-[10px] font-bold text-white"
            >
              2
            </motion.span>
          </motion.button>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="hidden h-10 w-10 overflow-hidden rounded-xl ring-2 ring-[#007BFF]/50 sm:block"
          >
            <img
              src="https://images.unsplash.com/photo-1560250097-0b93528c311a?w=80&h=80&fit=crop&crop=face"
              alt="Profil administrateur"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </div>

      <AnimatePresence>
        {showNotif && (
          <motion.div
            initial={{ opacity: 0, y: -10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: 'auto' }}
            exit={{ opacity: 0, y: -10, height: 0 }}
            className="overflow-hidden border-t border-white/10 bg-[#0a0f1e]/95 px-4 py-3 backdrop-blur-xl sm:px-6"
          >
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-white/70">
                <span className="font-semibold text-[#40E0D0]">2 nouvelles</span>{' '}
                notifications en attente
              </p>
              <motion.button
                whileHover={{ scale: 1.02 }}
                className="rounded-lg bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] px-4 py-1.5 text-xs font-semibold text-white"
              >
                Voir tout
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
