import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Clock, MapPin, Swords, Calendar, Edit2, X, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

function NextMatchForm({ match, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    opponent: match.opponent || '',
    date: match.date || '',
    time: match.time || '15:00',
    venue: match.venue || '',
    isHome: match.isHome !== undefined ? match.isHome : true,
    matchType: match.matchType || '友谊赛',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-6"
      onClick={onCancel}
    >
      <motion.div
        initial={{ y: 20 }}
        animate={{ y: 0 }}
        className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-text-primary">编辑下场赛事</h3>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">对手</label>
              <input
                type="text"
                value={formData.opponent}
                onChange={(e) => setFormData({ ...formData, opponent: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                placeholder="输入对手名称"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">比赛性质</label>
              <select
                value={formData.matchType}
                onChange={(e) => setFormData({ ...formData, matchType: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              >
                <option value="友谊赛">友谊赛</option>
                <option value="联赛">联赛</option>
                <option value="杯赛">杯赛</option>
                <option value="训练赛">训练赛</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">比赛日期</label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">开球时间</label>
              <input
                type="time"
                value={formData.time}
                onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">球场</label>
              <input
                type="text"
                value={formData.venue}
                onChange={(e) => setFormData({ ...formData, venue: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                placeholder="中央体育场"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">主客场</label>
              <div className="flex gap-2 mt-1">
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, isHome: true })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    formData.isHome
                      ? 'bg-klein text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  主场
                </button>
                <button
                  type="button"
                  onClick={() => setFormData({ ...formData, isHome: false })}
                  className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                    !formData.isHome
                      ? 'bg-klein text-white'
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  客场
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2 pt-4">
            <button
              type="submit"
              className="flex items-center gap-1.5 px-5 py-2.5 bg-klein text-white rounded-lg text-sm font-medium hover:bg-klein/90 transition-colors"
            >
              <Check className="w-4 h-4" />
              保存
            </button>
            <button
              type="button"
              onClick={onCancel}
              className="flex items-center gap-1.5 px-5 py-2.5 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
            >
              <X className="w-4 h-4" />
              取消
            </button>
          </div>
        </form>
      </motion.div>
    </motion.div>
  )
}

export default function NextMatch() {
  const { nextMatch, editMode, updateNextMatch } = useApp()
  const [timeLeft, setTimeLeft] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })
  const [showForm, setShowForm] = useState(false)

  useEffect(() => {
    const matchDate = nextMatch.date
      ? new Date(nextMatch.date + 'T' + nextMatch.time)
      : new Date(Date.now() + 7 * 24 * 60 * 60 * 1000)

    const timer = setInterval(() => {
      const now = new Date()
      const diff = matchDate - now

      if (diff > 0) {
        setTimeLeft({
          days: Math.floor(diff / (1000 * 60 * 60 * 24)),
          hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((diff / (1000 * 60)) % 60),
          seconds: Math.floor((diff / 1000) % 60),
        })
      }
    }, 1000)

    return () => clearInterval(timer)
  }, [nextMatch])

  const timeUnits = [
    { value: timeLeft.days, label: '天' },
    { value: timeLeft.hours, label: '时' },
    { value: timeLeft.minutes, label: '分' },
    { value: timeLeft.seconds, label: '秒' },
  ]

  const handleSave = (data) => {
    updateNextMatch(data)
    setShowForm(false)
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '待定'
    const date = new Date(dateStr)
    const weekdays = ['周日', '周一', '周二', '周三', '周四', '周五', '周六']
    return `${date.getMonth() + 1}月${date.getDate()}日 ${weekdays[date.getDay()]}`
  }

  return (
    <>
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Calendar className="w-4 h-4 text-klein" />
              <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
                Next Match
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
              下场赛事
            </h2>
            <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
              即将到来的对决，不容错过
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative overflow-hidden rounded-2xl shadow-xl"
          >
            {editMode && (
              <motion.button
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowForm(true)}
                className="absolute top-4 right-4 z-20 flex items-center gap-1.5 px-4 py-2 bg-white/20 backdrop-blur-sm text-white rounded-lg text-sm font-medium hover:bg-white/30 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
                编辑
              </motion.button>
            )}

            <div className="bg-gradient-to-r from-burgundy to-burgundy/90 p-10 md:p-14">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-10">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-5">
                    <Swords className="w-4 h-4 text-white/70" />
                    <span className="text-white/60 text-xs tracking-[0.25em] uppercase font-medium">
                      {nextMatch.matchType}
                    </span>
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-4 tracking-wide">
                    藤甲军 vs {nextMatch.opponent}
                  </h3>
                  <div className="flex flex-col sm:flex-row sm:items-center gap-4 text-white/75 text-sm">
                    <span className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5" />
                      {nextMatch.venue} · {nextMatch.isHome ? '主场' : '客场'}
                    </span>
                    <span className="flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5" />
                      {formatDate(nextMatch.date)} {nextMatch.time}
                    </span>
                  </div>
                </div>

                <div className="flex gap-2.5">
                  {timeUnits.map((unit) => (
                    <motion.div
                      key={unit.label}
                      whileHover={{ scale: 1.03 }}
                      className="bg-black/20 backdrop-blur-sm rounded-lg px-4 py-3 min-w-[58px] text-center border border-white/10"
                    >
                      <div className="text-2xl md:text-3xl font-bold text-white tabular-nums">
                        {String(unit.value).padStart(2, '0')}
                      </div>
                      <div className="text-xs text-white/50 mt-1">{unit.label}</div>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <AnimatePresence>
        {showForm && (
          <NextMatchForm
            match={nextMatch}
            onSave={handleSave}
            onCancel={() => setShowForm(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}
