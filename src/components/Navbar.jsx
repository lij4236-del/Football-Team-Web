import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import logo from '../assets/logo.png'

const navItems = [
  { id: 'home', label: '首页' },
  { id: 'squad', label: '球员' },
  { id: 'history', label: '历史' },
  { id: 'armor', label: '球衣' },
  { id: 'battlefield', label: '球场' },
  { id: 'recruitment', label: '招贤' },
]

export default function Navbar({ activeSection, onNavigate }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6, ease: 'easeOut' }}
      className="fixed top-0 left-0 right-0 z-50 bg-white/90 backdrop-blur-xl border-b border-gray-200/60 shadow-sm"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <motion.div
            className="flex items-center gap-4 cursor-pointer"
            whileHover={{ scale: 1.02 }}
            onClick={() => onNavigate('home')}
          >
            <img
              src={logo}
              alt="藤甲军队徽"
              className="h-16 w-auto object-contain"
            />
            <span className="text-xl font-bold tracking-wide-custom text-klein">藤甲军</span>
          </motion.div>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const isActive = activeSection === item.id
              return (
                <motion.button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={
                    isActive
                      ? 'text-klein bg-klein/5 border border-klein/20 px-5 py-2.5 rounded text-base font-medium transition-all duration-300'
                      : 'text-text-secondary hover:text-klein hover:bg-gray-50/50 px-5 py-2.5 rounded text-base font-medium transition-all duration-300'
                  }
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  {item.label}
                </motion.button>
              )
            })}
          </div>

          <button
            className="md:hidden p-2 text-text-secondary hover:text-klein transition-colors"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-xl border-t border-gray-200/60"
          >
            <div className="px-6 py-4 space-y-2">
              {navItems.map((item) => {
                const isActive = activeSection === item.id
                return (
                  <button
                    key={item.id}
                    onClick={() => {
                      onNavigate(item.id)
                      setIsOpen(false)
                    }}
                    className={
                      isActive
                        ? 'text-klein bg-klein/5 block w-full text-left px-5 py-3.5 rounded text-base font-medium transition-all'
                        : 'text-text-secondary hover:text-klein hover:bg-gray-50/50 block w-full text-left px-5 py-3.5 rounded text-base font-medium transition-all'
                    }
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
