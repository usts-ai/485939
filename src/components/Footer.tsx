import { motion } from 'framer-motion';

const footerLinks = [
  { label: 'Documentation', href: '#' },
  { label: 'Mentions legales', href: '#' },
  { label: 'Politique de confidentialite', href: '#' },
  { label: 'Support', href: '#' },
];

const socialLinks = [
  { label: 'LinkedIn', color: '#007BFF' },
  { label: 'Twitter', color: '#40E0D0' },
  { label: 'GitHub', color: '#7B1FA2' },
];

export default function Footer() {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className="relative mt-auto border-t border-white/10 bg-[#0a0f1e]/80 px-4 py-10 backdrop-blur-xl sm:px-6 lg:px-8"
    >
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#00C9FF]/50 to-transparent" />

      <div className="mx-auto max-w-7xl">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-[#00C9FF] to-[#92FE9D]">
                <svg viewBox="0 0 24 24" fill="none" className="h-5 w-5 text-[#0a0f1e]" stroke="currentColor" strokeWidth="2">
                  <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                </svg>
              </div>
              <div>
                <p className="text-lg font-bold text-white">AppFlow</p>
                <p className="text-xs text-white/40">Gestion applicative moderne</p>
              </div>
            </div>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-white/50">
              Plateforme dediee a la modernisation, a l&apos;optimisation des
              performances et a la gestion en temps reel de votre application.
            </p>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
              Liens utiles
            </p>
            <ul className="space-y-2">
              {footerLinks.map((link) => (
                <li key={link.label}>
                  <motion.a
                    href={link.href}
                    whileHover={{ x: 4, color: '#40E0D0' }}
                    className="inline-block text-sm text-white/50 transition-colors"
                  >
                    {link.label}
                  </motion.a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-white/60">
              Reseaux sociaux
            </p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href="#"
                  whileHover={{
                    scale: 1.15,
                    y: -2,
                    boxShadow: `0 0 20px ${social.color}40`,
                  }}
                  whileTap={{ scale: 0.95 }}
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-xs font-bold text-white/70 transition-colors hover:border-white/20"
                  aria-label={social.label}
                >
                  {social.label.charAt(0)}
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 sm:flex-row">
          <p className="text-xs text-white/30">
            2026 AppFlow. Tous droits reserves.
          </p>
          <motion.div
            className="flex items-center gap-2 text-xs text-white/40"
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 3 }}
          >
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Tous les systemes operationnels
          </motion.div>
        </div>
      </div>
    </motion.footer>
  );
}
