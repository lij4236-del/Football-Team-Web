import { useState } from 'react'
import { motion } from 'framer-motion'
import { UserPlus, Send } from 'lucide-react'

export default function Recruitment() {
  const [formData, setFormData] = useState({
    name: '',
    position: '',
    experience: '',
    phone: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  return (
    <section id="recruitment" className="py-32 px-6 pb-40">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <UserPlus className="w-4 h-4 text-klein" />
            <span className="text-klein/50 text-xs tracking-[0.25em] uppercase font-medium">
              Join Us
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold text-text-primary tracking-wide-custom mb-5">
            招贤
          </h2>
          <p className="text-text-secondary max-w-md mx-auto leading-relaxed">
            披上你的藤甲，与我们并肩作战
          </p>
        </motion.div>

        <motion.form
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          onSubmit={handleSubmit}
          className="arch-card p-9 md:p-11 space-y-7"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-text-secondary mb-2.5 tracking-wide font-medium">
                昵称 *
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                placeholder="你的场上代号"
                className="w-full bg-gray-50/80 border border-gray-200 rounded px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-klein focus:ring-1 focus:ring-klein/20 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-2.5 tracking-wide font-medium">
                位置偏好
              </label>
              <select
                name="position"
                value={formData.position}
                onChange={handleChange}
                className="w-full bg-gray-50/80 border border-gray-200 rounded px-4 py-3 text-text-primary focus:outline-none focus:border-klein focus:ring-1 focus:ring-klein/20 transition-all appearance-none cursor-pointer text-sm"
              >
                <option value="">选择位置</option>
                <option value="goalkeeper">门将</option>
                <option value="defender">后卫</option>
                <option value="midfielder">中场</option>
                <option value="forward">前锋</option>
                <option value="any">哪里需要去哪里</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs text-text-secondary mb-2.5 tracking-wide font-medium">
                足球经验
              </label>
              <input
                type="text"
                name="experience"
                value={formData.experience}
                onChange={handleChange}
                placeholder="例如：3年业余联赛"
                className="w-full bg-gray-50/80 border border-gray-200 rounded px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-klein focus:ring-1 focus:ring-klein/20 transition-all text-sm"
              />
            </div>

            <div>
              <label className="block text-xs text-text-secondary mb-2.5 tracking-wide font-medium">
                联系方式 *
              </label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                required
                placeholder="手机号或微信"
                className="w-full bg-gray-50/80 border border-gray-200 rounded px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-klein focus:ring-1 focus:ring-klein/20 transition-all text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs text-text-secondary mb-2.5 tracking-wide font-medium">
              想对我们说的话
            </label>
            <textarea
              name="message"
              value={formData.message}
              onChange={handleChange}
              rows={4}
              placeholder="为什么想加入藤甲军？..."
              className="w-full bg-gray-50/80 border border-gray-200 rounded px-4 py-3 text-text-primary placeholder-text-secondary/50 focus:outline-none focus:border-klein focus:ring-1 focus:ring-klein/20 transition-all resize-none text-sm"
            />
          </div>

          <motion.button
            type="submit"
            whileHover={{ scale: 1.01 }}
            whileTap={{ scale: 0.98 }}
            disabled={submitted}
            className={`w-full py-4 rounded font-semibold text-sm tracking-wide transition-all duration-300 flex items-center justify-center gap-2 ${
              submitted
                ? 'bg-emerald-50 text-emerald-600 border border-emerald-200'
                : 'bg-burgundy text-white hover:bg-burgundy/90 border border-burgundy shadow-sm hover:shadow-md'
            }`}
          >
            {submitted ? (
              <>
                <span>已收到申请 ✓</span>
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                <span>提交申请</span>
              </>
            )}
          </motion.button>

          <p className="center text-text-secondary/50 text-xs pt-1 text-center">
            我们会在 48 小时内联系你
          </p>
        </motion.form>
      </div>
    </section>
  )
}
