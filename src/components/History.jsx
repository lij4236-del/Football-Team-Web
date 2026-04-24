import { motion } from 'framer-motion'
import { TrendingUp } from 'lucide-react'

const milestones = [
  {
    year: '2020',
    title: '诞生',
    description: '藤甲军正式成立，最初只有5名热血青年在水泥地上挥洒汗水。',
  },
  {
    year: '2021',
    title: '初露锋芒',
    description: '参加社区联赛，首次获得季军。队伍扩充至12人，开始系统训练。',
  },
  {
    year: '2022',
    title: '磨砺成长',
    description: '引入战术体系，每周固定训练。虽然成绩起伏不定，但团队凝聚力空前强大。',
  },
  {
    year: '2023',
    title: '蜕变',
    description: '统一队服、确立队训"披坚执锐·无畏前行"。战绩稳步提升，获得亚军。',
  },
  {
    year: '2024',
    title: '新征程',
    description: '球队规模达20人，建立梯队制度。目标：冲击冠军，打造有温度的足球社区。',
  },
]

export default function History() {
  return (
    <section id="history" className="py-32 px-6 bg-gray-50/50">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <TrendingUp className="w-4 h-4 text-klein" />
            <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
              Our Journey
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
            奋斗足迹
          </h2>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            每一步都算数，每一年都是新的起点
          </p>
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-klein/30 via-klein/15 to-transparent" />

          <div className="space-y-16">
            {milestones.map((milestone, index) => (
              <motion.div
                key={milestone.year}
                initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className={`relative flex items-start gap-8 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : 'md:text-left'}`}>
                  <div className="arch-card p-7 inline-block">
                    <span className="text-klein font-bold text-lg">{milestone.year}</span>
                    <h3 className="text-xl font-bold text-text-primary mt-2.5 mb-3">{milestone.title}</h3>
                    <p className="text-text-secondary text-sm leading-relaxed">{milestone.description}</p>
                  </div>
                </div>

                <motion.div
                  whileHover={{ scale: 1.25 }}
                  className="absolute left-4 md:left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-klein rounded-full border-2 border-white z-10 mt-8 shadow-sm"
                />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
