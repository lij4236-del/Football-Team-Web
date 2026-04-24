import { motion } from 'framer-motion'
import { Shirt } from 'lucide-react'

const colors = [
  {
    name: '深海蓝',
    hex: '#0B132C',
    meaning: '沉稳如海 · 坚不可摧',
    desc: '代表球队的稳重与坚韧，如同深海般深不可测的力量。',
  },
  {
    name: '勃艮第红',
    hex: '#800020',
    meaning: '热血沸腾 · 勇往直前',
    desc: '象征每一位战士的热血与激情，永不言弃的战斗精神。',
  },
  {
    name: '克莱因蓝',
    hex: '#002FA7',
    meaning: '荣耀之光 · 卓越追求',
    desc: '寓意对胜利的渴望和对卓越的不懈追求，是荣誉的象征。',
  },
]

export default function Armor() {
  return (
    <section id="armor" className="py-32 px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Shirt className="w-4 h-4 text-klein" />
            <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
              Team Colors
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
            球衣
          </h2>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            三色交织，铸就藤甲军的灵魂
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="arch-card p-10 flex items-center justify-center min-h-[420px]"
          >
            <div className="relative w-48 h-56 flex items-center justify-center">
              <svg viewBox="0 0 200 240" className="w-full h-full drop-shadow-lg">
                <defs>
                  <linearGradient id="jerseyGradLight" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#0B132C" />
                    <stop offset="50%" stopColor="#0F1729" />
                    <stop offset="100%" stopColor="#0B132C" />
                  </linearGradient>
                </defs>
                <path
                  d="M50 40 L70 35 L100 25 L130 35 L150 40 L155 80 L145 120 L140 200 L100 220 L60 200 L55 120 L45 80 Z"
                  fill="url(#jerseyGradLight)"
                  stroke="#002FA7"
                  strokeWidth="1.5"
                />
                <path d="M75 45 L100 38 L125 45" stroke="#800020" strokeWidth="3" fill="none" />
                <circle cx="100" cy="90" r="18" fill="#800020" stroke="#002FA7" strokeWidth="1" />
                <text x="100" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="16" fontWeight="bold">藤</text>
                <line x1="85" y1="115" x2="115" y2="115" stroke="#002FA7" strokeWidth="0.5" opacity="0.3" />
                <line x1="82" y1="125" x2="118" y2="125" stroke="#002FA7" strokeWidth="0.5" opacity="0.3" />
              </svg>
              <div className="absolute bottom-0 right-0 text-xs text-text-secondary/40">
                球衣概念图
              </div>
            </div>
          </motion.div>

          <div className="space-y-5">
            {colors.map((color, index) => (
              <motion.div
                key={color.name}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.6 }}
                className="arch-card p-6 group hover:border-klein/40 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <motion.div
                    whileHover={{ scale: 1.08, rotate: 3 }}
                    className="w-14 h-14 rounded-lg flex-shrink-0 border border-gray-200 shadow-sm"
                    style={{ backgroundColor: color.hex }}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-text-primary group-hover:text-klein transition-colors">
                      {color.name}
                    </h3>
                    <p className="text-klein/70 text-sm font-medium mt-1 mb-1.5">{color.meaning}</p>
                    <p className="text-text-secondary text-sm leading-relaxed">{color.desc}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
