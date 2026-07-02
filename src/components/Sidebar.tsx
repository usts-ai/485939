import { motion, AnimatePresence } from 'framer-motion';
import { Section, navItems } from '../data/mockData';

interface SidebarProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({
  activeSection,
  onSectionChange,
  isOpen,
  onClose,
}: SidebarProps) {
  const handleNav = (section: Section) => {
    onSectionChange(section);
    onClose();
  };

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="mb-8 flex items-center gap-3 px-2">
        <motion.div
          className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]"
          whileHover={{ rotate: 180 }}
          transition={{ duration: 0.5 }}
        >
          <svg
            viewBox="0 0 24 24"
            fill="none"
            className="h-5 w-5 text-[#0a0f1e]"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
          </svg>
        </motion.div>
        <div>
          <p className="text-lg font-bold text-white">AppFlow</p>
          <p className="text-xs text-white/40">Administration</p>
        </div>
      </div>

      <nav className="flex-1 space-y-1">
        {navItems.map((item) => (
          <motion.button
            key={item.id}
            onClick={() => handleNav(item.id)}
            whileHover={{ x: 4 }}
            whileTap={{ scale: 0.98 }}
            className={`relative w-full rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
              activeSection === item.id
                ? 'text-white'
                : 'text-white/50 hover:text-white/80'
            }`}
          >
            {activeSection === item.id && (
              <motion.div
                layoutId="activeNav"
                className="absolute inset-0 rounded-xl bg-gradient-to-r from-[#007BFF]/30 to-[#7B1FA2]/20"
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              />
            )}
            <span className="relative">{item.label}</span>
          </motion.button>
        ))}
      </nav>

      <div className="mt-auto rounded-xl border border-white/10 bg-white/5 p-4">
        <p className="text-xs font-medium text-white/60">Version deployee</p>
        <p className="mt-1 text-lg font-bold text-[#40E0D0]">v2.4.1</p>
        <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full rounded-full bg-gradient-to-r from-[#00C9FF] to-[#92FE9D]"
            initial={{ width: 0 }}
            animate={{ width: '87%' }}
            transition={{ duration: 1.5, delay: 0.5 }}
          />
        </div>
        <p className="mt-2 text-xs text-white/40">87% des optimisations actives</p>
      </div>
    </div>
  );

  return (
    <>
      <aside className="hidden w-64 shrink-0 border-r border-white/10 bg-[#0a0f1e]/80 p-6 backdrop-blur-xl lg:block">
        {sidebarContent}
      </aside>

      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={onClose}
              className="fixed inset-0 z-40 bg-black/60 backdrop-blur-sm lg:hidden"
            />
            <motion.aside
              initial={{ x: -280 }}
              animate={{ x: 0 }}
              exit={{ x: -280 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="fixed inset-y-0 left-0 z-50 w-72 border-r border-white/10 bg-[#0a0f1e] p-6 lg:hidden"
            >
              <button
                onClick={onClose}
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-lg text-white/60 hover:bg-white/10"
                aria-label="Fermer le menu"
              >
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5" stroke="currentColor" strokeWidth="2">
                  <path d="M18 6L6 18M6 6l12 12" />
                </svg>
              </button>
              {sidebarContent}
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
