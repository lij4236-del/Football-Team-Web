const STORAGE_KEYS = {
  MATCHES: 'tengjiajun_matches',
  PLAYERS: 'tengjiajun_players',
  POTM: 'tengjiajun_potm',
  EDIT_MODE: 'tengjiajun_edit_mode',
  NEXT_MATCH: 'tengjiajun_next_match',
  POTM_HISTORY: 'tengjiajun_potm_history',
}

export const storage = {
  get: (key) => {
    try {
      const item = localStorage.getItem(key)
      return item ? JSON.parse(item) : null
    } catch (error) {
      console.error(`Error reading ${key} from localStorage:`, error)
      return null
    }
  },

  set: (key, value) => {
    try {
      localStorage.setItem(key, JSON.stringify(value))
      return true
    } catch (error) {
      console.error(`Error writing ${key} to localStorage:`, error)
      return false
    }
  },

  remove: (key) => {
    try {
      localStorage.removeItem(key)
      return true
    } catch (error) {
      console.error(`Error removing ${key} from localStorage:`, error)
      return false
    }
  },
}

export { STORAGE_KEYS }
