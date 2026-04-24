import { motion } from 'framer-motion'
import { MapPin, Car, Sun, FootprintsIcon as Field } from 'lucide-react'

const facilities = [
  { icon: Field, title: '标准化草坪', desc: '天然草皮，国际标准尺寸 105m × 68m' },
  { icon: Sun, title: '专业灯光系统', desc: 'LED泛光灯，支持夜间比赛与训练' },
  { icon: Car, title: '停车便利', desc: '周边200个停车位，免费停车3小时' },
  { icon: MapPin, title: '交通便利', desc: '地铁3号线直达，公交多条线路覆盖' },
]

export default function Battlefield() {
  return (
    <section id="battlefield" className="py-32 px-6 bg-gray-50/50">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <MapPin className="w-4 h-4 text-klein" />
            <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
              Home Ground
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
            球场
          </h2>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            我们的战场，我们的家园
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="arch-card p-9 relative overflow-hidden"
          >
            <div className="absolute top-4 right-4 text-xs text-klein/25 tracking-widest uppercase font-medium">
              Site Plan
            </div>

            <svg viewBox="0 0 300 250" className="w-full h-auto mt-5">
              <defs>
                <pattern id="gridLight" width="20" height="20" patternUnits="userSpaceOnUse">
                  <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#002FA7" strokeWidth="0.3" opacity="0.08" />
                </pattern>
              </defs>

              <rect width="300" height="250" fill="url(#gridLight)" rx="8" />

              <rect x="30" y="40" width="240" height="150" rx="4" fill="#F9FAFB" stroke="#002FA7" strokeWidth="1" opacity="0.7" />
              <rect x="40" y="55" width="220" height="120" rx="2" fill="#E8F0FE" stroke="#002FA7" strokeWidth="0.5" opacity="0.5" />

              <circle cx="150" cy="115" r="20" fill="none" stroke="#002FA7" strokeWidth="0.8" opacity="0.4" />
              <circle cx="150" cy="115" r="6" fill="#002FA7" opacity="0.15" />
              <line x1="150" y1="55" x2="150" y2="175" stroke="#002FA7" strokeWidth="0.5" opacity="0.2" />
              <line x1="40" y1="115" x2="260" y2="115" stroke="#002FA7" strokeWidth="0.5" opacity="0.2" />

              <rect x="120" y="200" width="60" height="28" rx="2" fill="#800020" opacity="0.12" stroke="#800020" strokeWidth="0.5" />
              <text x="150" y="218" textAnchor="middle" fill="#800020" fontSize="8" opacity="0.6">入口</text>

              <rect x="260" y="60" width="24" height="36" rx="2" fill="#F9FAFB" stroke="#002FA7" strokeWidth="0.5" opacity="0.5" />
              <text x="272" y="82" textAnchor="middle" fill="#002FA7" fontSize="6" opacity="0.45">灯</text>

              <rect x="16" y="160" width="24" height="36" rx="2" fill="#F9FAFB" stroke="#002FA7" strokeWidth="0.5" opacity="0.5" />
              <text x="28" y="182" textAnchor="middle" fill="#002FA7" fontSize="6" opacity="0.45">P</text>
            </svg>

            <div className="mt-8 pt-7 border-t border-gray-100">
              <h3 className="text-lg font-bold text-text-primary mb-2">中央体育场</h3>
              <p className="text-text-secondary text-sm leading-relaxed">
                位于城市体育公园核心区域，环境优美，设施完善。
                是藤甲军每周训练和主场比赛的固定场地。
              </p>
            </div>
          </motion.div>

          <div className="space-y-4">
            {facilities.map((facility, index) => (
              <motion.div
                key={facility.title}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ x: 6 }}
                className="arch-card p-5 flex items-center gap-4 cursor-pointer group"
              >
                <div className="w-11 h-11 rounded-lg bg-klein/5 flex items-center justify-center group-hover:bg-klein/10 transition-colors">
                  <facility.icon className="w-5 h-5 text-klein" />
                </div>
                <div>
                  <h4 className="font-semibold text-text-primary group-hover:text-klein transition-colors">
                    {facility.title}
                  </h4>
                  <p className="text-text-secondary text-sm mt-0.5">{facility.desc}</p>
                </div>
              </motion.div>
            ))}

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
              className="arch-card p-6 bg-gradient-to-br from-burgundy/5 to-transparent border-burgundy/15"
            >
              <p className="text-sm text-text-secondary leading-relaxed">
                <span className="text-burgundy font-semibold">训练时间：</span>
                每周六 14:00-17:00 / 每周三 19:00-21:00
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
