import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Trophy, Video, Plus, Edit2, Trash2, X, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

const resultConfig = {
  W: { color: 'bg-klein', scoreColor: 'text-klein', label: '胜' },
  L: { color: 'bg-burgundy', scoreColor: 'text-burgundy', label: '负' },
  D: { color: 'bg-gray-400', scoreColor: 'text-gray-400', label: '平' },
}

function MatchForm({ match, onSave, onCancel }) {
  const [formData, setFormData] = useState(
    match || {
      date: '',
      opponent: '',
      score: { home: 0, away: 0 },
      result: 'W',
      videoUrl: '',
    }
  )

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave(formData)
  }

  const determineResult = (home, away) => {
    if (home > away) return 'W'
    if (home < away) return 'L'
    return 'D'
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="bg-white rounded-xl p-6 border-2 border-klein/20 shadow-lg mb-4"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">日期</label>
            <input
              type="date"
              value={formData.date}
              onChange={(e) => setFormData({ ...formData, date: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              required
            />
          </div>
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
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">我方比分</label>
            <input
              type="number"
              min="0"
              value={formData.score.home}
              onChange={(e) => {
                const home = parseInt(e.target.value) || 0
                const away = formData.score.away
                setFormData({
                  ...formData,
                  score: { ...formData.score, home },
                  result: determineResult(home, away),
                })
              }}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              required
            />
          </div>
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">对方比分</label>
            <input
              type="number"
              min="0"
              value={formData.score.away}
              onChange={(e) => {
                const away = parseInt(e.target.value) || 0
                const home = formData.score.home
                setFormData({
                  ...formData,
                  score: { ...formData.score, away },
                  result: determineResult(home, away),
                })
              }}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              required
            />
          </div>
        </div>

        <div>
          <label className="block text-xs text-gray-500 mb-1.5 font-medium">录像链接（可选）</label>
          <input
            type="url"
            value={formData.videoUrl || ''}
            onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
            className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
            placeholder="https://www.bilibili.com/video/..."
          />
        </div>

        <div className="flex items-center gap-2 pt-2">
          <button
            type="submit"
            className="flex items-center gap-1.5 px-4 py-2 bg-klein text-white rounded-lg text-sm font-medium hover:bg-klein/90 transition-colors"
          >
            <Check className="w-3.5 h-3.5" />
            保存
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="flex items-center gap-1.5 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            <X className="w-3.5 h-3.5" />
            取消
          </button>
        </div>
      </form>
    </motion.div>
  )
}

function MatchCard({ match, index, editMode, onEdit, onDelete }) {
  const config = resultConfig[match.result]

  const handleVideoClick = (e) => {
    e.preventDefault()
    if (match.videoUrl) {
      window.open(match.videoUrl, '_blank')
    }
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: -12 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.05, duration: 0.4 }}
      whileHover={{ 
        backgroundColor: '#FAFBFF',
        x: 4,
        borderColor: 'rgba(0, 47, 167, 0.3)'
      }}
      className="group relative flex items-center bg-white rounded-lg shadow-sm overflow-hidden transition-all duration-300 hover:shadow-md border border-transparent"
    >
      <div className={`absolute left-0 top-0 bottom-0 w-1 ${config.color}`} />

      <div className="flex items-center w-full px-8 py-4 gap-8">
        <div className="w-24 flex-shrink-0">
          <p className="text-xs text-gray-400 tracking-widest font-medium">
            {match.date}
          </p>
        </div>

        <div className="flex-1 flex items-center justify-center gap-8">
          <p className="text-sm text-gray-600 font-bold tracking-wider">
            藤甲军
          </p>

          <div className="flex items-center gap-3">
            <span className={`text-2xl font-bold tabular-nums tracking-wider ${config.scoreColor}`}>
              {match.score.home}
            </span>
            <span className="text-gray-300 text-lg font-light">–</span>
            <span className={`text-2xl font-bold tabular-nums tracking-wider ${match.result === 'W' ? 'text-gray-400' : config.scoreColor}`}>
              {match.score.away}
            </span>
          </div>

          <p className="text-sm text-gray-700 font-bold tracking-wider">
            {match.opponent}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {match.videoUrl && (
            <motion.button
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleVideoClick}
              className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-klein/5 hover:bg-klein/10 text-klein/70 hover:text-klein text-xs font-medium transition-all duration-200"
            >
              <Video className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">录像</span>
            </motion.button>
          )}

          {editMode && (
            <>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onEdit(match)}
                className="flex items-center justify-center w-8 h-8 rounded-md bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
              >
                <Edit2 className="w-3.5 h-3.5" />
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => onDelete(match.id)}
                className="flex items-center justify-center w-8 h-8 rounded-md bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </motion.button>
            </>
          )}
        </div>
      </div>
    </motion.div>
  )
}

export default function MatchHistory() {
  const { matches, editMode, addMatch, updateMatch, deleteMatch } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingMatch, setEditingMatch] = useState(null)

  const stats = {
    total: matches.length,
    wins: matches.filter((m) => m.result === 'W').length,
    draws: matches.filter((m) => m.result === 'D').length,
    losses: matches.filter((m) => m.result === 'L').length,
  }

  const handleSave = (matchData) => {
    if (editingMatch) {
      updateMatch(editingMatch.id, matchData)
    } else {
      addMatch(matchData)
    }
    setShowForm(false)
    setEditingMatch(null)
  }

  const handleEdit = (match) => {
    setEditingMatch(match)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('确定要删除这场比赛吗？')) {
      deleteMatch(id)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingMatch(null)
  }

  return (
    <section id="history" className="py-32 px-6 bg-gray-50/40">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Trophy className="w-4 h-4 text-klein" />
            <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
              Match History
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-gray-800 tracking-wide-custom mb-5">
            比赛历史
          </h2>
          <p className="text-gray-500 max-w-md mx-auto leading-relaxed tracking-wide">
            每一场比赛都是成长的见证
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="flex justify-center gap-16 mb-16"
        >
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-800 tabular-nums">{stats.total}</p>
            <p className="text-xs text-gray-400 mt-1 tracking-wider">总场次</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-klein tabular-nums">{stats.wins}</p>
            <p className="text-xs text-gray-400 mt-1 tracking-wider">胜</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-gray-400 tabular-nums">{stats.draws}</p>
            <p className="text-xs text-gray-400 mt-1 tracking-wider">平</p>
          </div>
          <div className="text-center">
            <p className="text-3xl font-bold text-burgundy tabular-nums">{stats.losses}</p>
            <p className="text-xs text-gray-400 mt-1 tracking-wider">负</p>
          </div>
        </motion.div>

        {editMode && (
          <motion.button
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => {
              setEditingMatch(null)
              setShowForm(true)
            }}
            className="w-full mb-6 flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed border-klein/30 rounded-xl text-klein hover:bg-klein/5 transition-all duration-300"
          >
            <Plus className="w-4 h-4" />
            <span className="text-sm font-medium">添加新比赛</span>
          </motion.button>
        )}

        <AnimatePresence>
          {showForm && (
            <MatchForm
              match={editingMatch}
              onSave={handleSave}
              onCancel={handleCancel}
            />
          )}
        </AnimatePresence>

        <div className="space-y-3">
          {matches.map((match, index) => (
            <MatchCard
              key={match.id}
              match={match}
              index={index}
              editMode={editMode}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
