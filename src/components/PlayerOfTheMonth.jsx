import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Star, Award, Edit2, Trash2, Plus, X, Check, ChevronLeft, ChevronRight } from 'lucide-react'
import { useApp } from '../context/AppContext'

function PotmForm({ entry, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: entry?.name || '',
    number: entry?.number || '',
    position: entry?.position || '',
    month: entry?.month || '',
    monthDisplay: entry?.monthDisplay || '',
    description: entry?.description || '',
    statsLabel: entry?.stats?.label || '进球数',
    statsValue: entry?.stats?.value || 0,
    statsUnit: entry?.stats?.unit || '球',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      name: formData.name,
      number: parseInt(formData.number) || 0,
      position: formData.position,
      month: formData.month,
      monthDisplay: formData.monthDisplay,
      description: formData.description,
      stats: {
        label: formData.statsLabel,
        value: parseInt(formData.statsValue) || 0,
        unit: formData.statsUnit,
      },
    })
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
        className="bg-white rounded-2xl p-8 max-w-lg w-full shadow-2xl max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-text-primary">
            {entry ? '编辑月最佳球员' : '添加月最佳球员'}
          </h3>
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
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">球员姓名</label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">球衣号码</label>
              <input
                type="number"
                min="1"
                max="99"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">场上位置</label>
              <select
                value={formData.position}
                onChange={(e) => setFormData({ ...formData, position: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                required
              >
                <option value="">选择位置</option>
                <option value="门将">门将</option>
                <option value="后卫">后卫</option>
                <option value="中场">中场</option>
                <option value="前锋">前锋</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">月份 (排序用)</label>
              <input
                type="month"
                value={formData.month}
                onChange={(e) => {
                  const val = e.target.value
                  const [year, month] = val.split('-')
                  const display = `${year} 年 ${parseInt(month)} 月`
                  setFormData({ ...formData, month: val, monthDisplay: display })
                }}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">高光描述</label>
            <textarea
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein resize-none"
              rows="2"
              placeholder="连续 3 场破门，上演帽子戏法"
              required
            />
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">数据类型</label>
              <select
                value={formData.statsLabel}
                onChange={(e) => setFormData({ ...formData, statsLabel: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              >
                <option value="进球数">进球数</option>
                <option value="助攻数">助攻数</option>
                <option value="零封场次">零封场次</option>
                <option value="扑救次数">扑救次数</option>
              </select>
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">数据值</label>
              <input
                type="number"
                min="0"
                value={formData.statsValue}
                onChange={(e) => setFormData({ ...formData, statsValue: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                required
              />
            </div>
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">单位</label>
              <input
                type="text"
                value={formData.statsUnit}
                onChange={(e) => setFormData({ ...formData, statsUnit: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                placeholder="球"
                required
              />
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

function PotmCard({ entry, index, editMode, onEdit, onDelete, isActive }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      className={`relative flex-shrink-0 w-full md:w-[420px] ${
        isActive ? 'md:w-[440px]' : ''
      }`}
    >
      {editMode && (
        <div className="absolute top-4 right-4 z-20 flex items-center gap-1.5">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onEdit(entry)}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => onDelete(entry.id)}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-white/20 backdrop-blur-sm text-white hover:bg-white/30 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      )}

      <div
        className={`relative overflow-hidden rounded-2xl ${
          isActive
            ? 'bg-gradient-to-br from-klein via-blue-900 to-slate-900 shadow-2xl'
            : 'bg-gradient-to-br from-slate-700 via-slate-800 to-slate-900 shadow-xl'
        } p-8 md:p-10`}
      >
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-56 h-56 bg-burgundy/10 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="relative z-10">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.5 }}
            className="flex items-center gap-2 mb-5"
          >
            <div
              className={`flex items-center justify-center w-10 h-10 rounded-full ${
                isActive ? 'bg-white/10' : 'bg-white/5'
              } backdrop-blur-sm`}
            >
              <Trophy className="w-5 h-5 text-white" />
            </div>
            <div>
              <p className="text-white/90 text-xs tracking-[0.25em] uppercase font-medium">
                {isActive ? 'Current Winner' : 'Monthly Honor'}
              </p>
              <p className="text-white/60 text-xs mt-0.5">{entry.monthDisplay}</p>
            </div>
          </motion.div>

          <div className="flex flex-col gap-6">
            <div>
              <motion.h3
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.7 }}
                className={`text-3xl md:text-4xl font-bold text-white mb-2 ${
                  isActive ? '' : 'text-white/90'
                }`}
              >
                {entry.name}
              </motion.h3>

              <motion.div
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="flex items-center gap-4"
              >
                <span className="text-white/80 text-base">{entry.position}</span>
                <span className="text-white/40">·</span>
                <span className="text-white/80 text-base">#{entry.number}</span>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.6, duration: 0.6 }}
                className="text-white/70 text-sm mt-4 leading-relaxed"
              >
                {entry.description}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex-shrink-0"
            >
              <div className="flex items-center gap-2 mb-2">
                <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                <span className="text-white/80 text-sm font-medium">本月高光</span>
              </div>
              <div className="flex items-baseline gap-2">
                <span
                  className={`font-bold text-white tabular-nums ${
                    isActive ? 'text-6xl md:text-7xl' : 'text-5xl md:text-6xl'
                  }`}
                >
                  {entry.stats.value}
                </span>
                <span className="text-white/70 text-lg">{entry.stats.unit}</span>
              </div>
              <p className="text-white/60 text-sm mt-1">{entry.stats.label}</p>
            </motion.div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      </div>
    </motion.div>
  )
}

export default function PlayerOfTheMonth() {
  const { potmHistory, editMode, addPotmHistory, updatePotmHistory, deletePotmHistory } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingEntry, setEditingEntry] = useState(null)
  const [scrollPosition, setScrollPosition] = useState(0)

  const sortedHistory = [...potmHistory].sort((a, b) => b.month.localeCompare(a.month))

  const handleSave = (data) => {
    if (editingEntry) {
      updatePotmHistory(editingEntry.id, data)
    } else {
      addPotmHistory(data)
    }
    setShowForm(false)
    setEditingEntry(null)
  }

  const handleEdit = (entry) => {
    setEditingEntry(entry)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('确定要删除这条月最佳球员记录吗？')) {
      deletePotmHistory(id)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingEntry(null)
  }

  const scroll = (direction) => {
    const container = document.getElementById('potm-carousel')
    if (container) {
      const scrollAmount = 440
      const newPosition = scrollPosition + direction * scrollAmount
      container.scrollTo({ left: newPosition, behavior: 'smooth' })
      setScrollPosition(newPosition)
    }
  }

  return (
    <>
      <section className="py-24 px-6 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Award className="w-4 h-4 text-klein" />
              <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
                Player of the Month
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
              月最佳球员
            </h2>
            <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
              每一位表现出色的球员，都值得被铭记
            </p>
          </motion.div>

          {editMode && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex justify-center mb-8"
            >
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => {
                  setEditingEntry(null)
                  setShowForm(true)
                }}
                className="flex items-center gap-2 px-6 py-3 bg-klein text-white rounded-xl text-sm font-medium hover:bg-klein/90 transition-all duration-300 shadow-lg"
              >
                <Plus className="w-4 h-4" />
                添加新月最佳球员
              </motion.button>
            </motion.div>
          )}

          <div className="relative">
            {sortedHistory.length > 1 && (
              <>
                <button
                  onClick={() => scroll(-1)}
                  className="absolute left-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-klein hover:bg-white transition-colors hidden md:flex"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => scroll(1)}
                  className="absolute right-0 top-1/2 -translate-y-1/2 z-10 w-12 h-12 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center text-klein hover:bg-white transition-colors hidden md:flex"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </>
            )}

            <div
              id="potm-carousel"
              className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide scroll-smooth"
              style={{
                scrollbarWidth: 'none',
                msOverflowStyle: 'none',
                WebkitOverflowScrolling: 'touch',
              }}
            >
              {sortedHistory.map((entry, index) => (
                <div key={entry.id} className="snap-center">
                  <PotmCard
                    entry={entry}
                    index={index}
                    editMode={editMode}
                    onEdit={handleEdit}
                    onDelete={handleDelete}
                    isActive={index === 0}
                  />
                </div>
              ))}
            </div>
          </div>

          {sortedHistory.length > 1 && (
            <div className="flex justify-center gap-2 mt-8 md:hidden">
              {sortedHistory.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full ${
                    index === 0 ? 'bg-klein' : 'bg-gray-300'
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      <AnimatePresence>
        {showForm && (
          <PotmForm
            entry={editingEntry}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>
    </>
  )
}
