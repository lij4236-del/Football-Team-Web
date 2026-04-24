import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Users, Plus, Edit2, Trash2, X, Check } from 'lucide-react'
import { useApp } from '../context/AppContext'

function PlayerForm({ player, onSave, onCancel }) {
  const [formData, setFormData] = useState({
    name: player?.name || '',
    number: player?.number || '',
    position: player?.position || '',
  })

  const handleSubmit = (e) => {
    e.preventDefault()
    onSave({
      name: formData.name,
      number: parseInt(formData.number) || 0,
      position: formData.position,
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
        className="bg-white rounded-2xl p-8 max-w-md w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold text-text-primary">
            {player ? '编辑球员' : '添加球员'}
          </h3>
          <button
            onClick={onCancel}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs text-gray-500 mb-1.5 font-medium">球员姓名</label>
            <input
              type="text"
              value={formData.name}
              onChange={(e) => setFormData({ ...formData, name: e.target.value })}
              className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
              placeholder="输入球员姓名"
              required
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs text-gray-500 mb-1.5 font-medium">球衣号码</label>
              <input
                type="number"
                min="1"
                max="99"
                value={formData.number}
                onChange={(e) => setFormData({ ...formData, number: e.target.value })}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-klein"
                placeholder="10"
                required
              />
            </div>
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

function PlayerCard({ player, index, editMode, onEdit, onDelete }) {
  if (!player.isActive) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: index * 0.05, duration: 0.4 }}
        className="relative overflow-hidden bg-white rounded-xl p-10 border border-gray-100 shadow-sm hover:border-klein/30 hover:shadow-md transition-all duration-300 cursor-pointer group"
      >
        <div className="flex flex-col items-center justify-center min-h-[240px]">
          <div className="w-14 h-14 rounded-full bg-gray-50 flex items-center justify-center mb-4 group-hover:bg-klein/5 transition-colors">
            <Plus className="w-6 h-6 text-gray-300 group-hover:text-klein/40 transition-colors" />
          </div>
          <p className="text-sm text-gray-400 font-medium">待填充</p>
          <p className="text-xs text-gray-300 mt-1">Slot #{player.id}</p>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay: index * 0.08, duration: 0.5 }}
      className="relative overflow-hidden bg-white rounded-xl p-8 border border-gray-100 shadow-sm hover:border-klein/30 hover:shadow-lg transition-all duration-300 group cursor-pointer"
    >
      {editMode && (
        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              onEdit(player)
            }}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors"
          >
            <Edit2 className="w-3.5 h-3.5" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onClick={(e) => {
              e.stopPropagation()
              onDelete(player.id)
            }}
            className="flex items-center justify-center w-8 h-8 rounded-lg bg-red-50 hover:bg-red-100 text-red-600 transition-colors"
          >
            <Trash2 className="w-3.5 h-3.5" />
          </motion.button>
        </div>
      )}

      <div className="absolute top-0 right-0 w-40 h-40 -translate-y-8 translate-x-8 pointer-events-none">
        <span className="text-[180px] font-black text-klein/5 leading-none select-none">
          {player.number}
        </span>
      </div>

      <div className="relative z-10">
        <div className="mb-6">
          <h3 className="text-2xl font-bold text-text-primary group-hover:text-klein transition-colors duration-300">
            {player.name}
          </h3>
          <p className="text-text-secondary text-sm mt-2 font-medium">
            {player.position}
          </p>
        </div>

        <div className="flex items-center gap-3 pt-6 border-t border-gray-100">
          <div className="w-12 h-12 rounded-lg bg-gradient-to-br from-klein to-blue-800 flex items-center justify-center shadow-sm">
            <span className="text-white font-bold text-lg tabular-nums">
              {player.number}
            </span>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider font-medium">Jersey Number</p>
            <p className="text-sm text-text-primary font-semibold">#{player.number}</p>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default function Squad() {
  const { players, editMode, addPlayer, updatePlayer, deletePlayer } = useApp()
  const [showForm, setShowForm] = useState(false)
  const [editingPlayer, setEditingPlayer] = useState(null)

  const activeCount = players.filter((p) => p.isActive).length

  const handleSave = (data) => {
    if (editingPlayer) {
      updatePlayer(editingPlayer.id, data)
    } else {
      addPlayer(data)
    }
    setShowForm(false)
    setEditingPlayer(null)
  }

  const handleEdit = (player) => {
    setEditingPlayer(player)
    setShowForm(true)
  }

  const handleDelete = (id) => {
    if (confirm('确定要删除这名球员吗？')) {
      deletePlayer(id)
    }
  }

  const handleCancel = () => {
    setShowForm(false)
    setEditingPlayer(null)
  }

  return (
    <>
      <section id="squad" className="py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-20"
          >
            <div className="flex items-center justify-center gap-2 mb-4">
              <Users className="w-4 h-4 text-klein" />
              <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
                The Roster
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
              球员名单
            </h2>
            <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
              当前阵容 {activeCount} 人 · 每一位战士都是球队不可或缺的拼图
            </p>
          </motion.div>

          {editMode && (
            <motion.button
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                setEditingPlayer(null)
                setShowForm(true)
              }}
              className="w-full mb-6 flex items-center justify-center gap-2 px-6 py-3 border-2 border-dashed border-klein/30 rounded-xl text-klein hover:bg-klein/5 transition-all duration-300"
            >
              <Plus className="w-4 h-4" />
              <span className="text-sm font-medium">添加新球员</span>
            </motion.button>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {players.map((player, index) => (
              <PlayerCard
                key={player.id}
                player={player}
                index={index}
                editMode={editMode}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}
          </div>
        </div>
      </section>

      <AnimatePresence>
        {showForm && (
          <PlayerForm
            player={editingPlayer}
            onSave={handleSave}
            onCancel={handleCancel}
          />
        )}
      </AnimatePresence>
    </>
  )
}
