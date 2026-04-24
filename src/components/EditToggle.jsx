import { motion } from 'framer-motion'
import { Edit3, Eye } from 'lucide-react'
import { useApp } from '../context/AppContext'

export default function EditToggle() {
  const { editMode, toggleEditMode } = useApp()

  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={toggleEditMode}
      className={`fixed bottom-6 right-6 z-50 flex items-center gap-2 px-5 py-3 rounded-full shadow-lg transition-all duration-300 ${
        editMode
          ? 'bg-burgundy text-white shadow-burgundy/30'
          : 'bg-white text-text-primary border border-gray-200 shadow-gray-200/50'
      }`}
    >
      {editMode ? (
        <>
          <Eye className="w-4 h-4" />
          <span className="text-sm font-medium">预览模式</span>
        </>
      ) : (
        <>
          <Edit3 className="w-4 h-4" />
          <span className="text-sm font-medium">编辑模式</span>
        </>
      )}
    </motion.button>
  )
}
