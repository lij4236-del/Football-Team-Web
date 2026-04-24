import { createContext, useContext, useState, useEffect } from 'react'
import { storage, STORAGE_KEYS } from '../utils/storage'
import { defaultMatches } from '../data/matches'
import { defaultPlayers } from '../data/players'

const defaultPOTM = {
  name: '陈子涵',
  number: 10,
  position: '前锋',
  month: '2026 年 4 月',
  stats: {
    label: '进球数',
    value: 5,
    unit: '球',
  },
  description: '连续 3 场破门，上演帽子戏法',
}

const defaultNextMatch = {
  opponent: '烈火队',
  date: '',
  time: '15:00',
  venue: '中央体育场',
  isHome: true,
  matchType: '友谊赛',
}

const defaultPOTMHistory = [
  {
    id: 1,
    name: '陈子涵',
    number: 10,
    position: '前锋',
    month: '2026-04',
    monthDisplay: '2026 年 4 月',
    description: '连续 3 场破门，上演帽子戏法',
    stats: {
      label: '进球数',
      value: 5,
      unit: '球',
    },
  },
  {
    id: 2,
    name: '疾风',
    number: 2,
    position: '后卫',
    month: '2026-03',
    monthDisplay: '2026 年 3 月',
    description: '防守稳固，多次关键解围',
    stats: {
      label: '零封场次',
      value: 3,
      unit: '场',
    },
  },
]

const AppContext = createContext()

export function AppProvider({ children }) {
  const [editMode, setEditMode] = useState(() => {
    return storage.get(STORAGE_KEYS.EDIT_MODE) || false
  })

  const [matches, setMatches] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.MATCHES)
    return saved || defaultMatches
  })

  const [players, setPlayers] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.PLAYERS)
    return saved || defaultPlayers
  })

  const [potm, setPotm] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.POTM)
    return saved || defaultPOTM
  })

  const [nextMatch, setNextMatch] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.NEXT_MATCH)
    return saved || defaultNextMatch
  })

  const [potmHistory, setPotmHistory] = useState(() => {
    const saved = storage.get(STORAGE_KEYS.POTM_HISTORY)
    return saved || defaultPOTMHistory
  })

  useEffect(() => {
    storage.set(STORAGE_KEYS.EDIT_MODE, editMode)
  }, [editMode])

  useEffect(() => {
    storage.set(STORAGE_KEYS.MATCHES, matches)
  }, [matches])

  useEffect(() => {
    storage.set(STORAGE_KEYS.PLAYERS, players)
  }, [players])

  useEffect(() => {
    storage.set(STORAGE_KEYS.POTM, potm)
  }, [potm])

  useEffect(() => {
    storage.set(STORAGE_KEYS.NEXT_MATCH, nextMatch)
  }, [nextMatch])

  useEffect(() => {
    storage.set(STORAGE_KEYS.POTM_HISTORY, potmHistory)
  }, [potmHistory])

  const toggleEditMode = () => setEditMode((prev) => !prev)

  const addMatch = (match) => {
    const newMatch = {
      ...match,
      id: Date.now(),
    }
    setMatches((prev) => [newMatch, ...prev])
  }

  const updateMatch = (id, updates) => {
    setMatches((prev) =>
      prev.map((match) => (match.id === id ? { ...match, ...updates } : match))
    )
  }

  const deleteMatch = (id) => {
    setMatches((prev) => prev.filter((match) => match.id !== id))
  }

  const addPlayer = (player) => {
    const newPlayer = {
      ...player,
      id: Date.now(),
      isActive: true,
    }
    setPlayers((prev) => [...prev, newPlayer])
  }

  const updatePlayer = (id, updates) => {
    setPlayers((prev) =>
      prev.map((player) => (player.id === id ? { ...player, ...updates } : player))
    )
  }

  const deletePlayer = (id) => {
    setPlayers((prev) => prev.filter((player) => player.id !== id))
  }

  const updatePotm = (updates) => {
    setPotm((prev) => ({ ...prev, ...updates }))
  }

  const updateNextMatch = (updates) => {
    setNextMatch((prev) => ({ ...prev, ...updates }))
  }

  const addPotmHistory = (entry) => {
    const newEntry = {
      ...entry,
      id: Date.now(),
    }
    setPotmHistory((prev) => {
      const updated = [newEntry, ...prev]
      return updated.sort((a, b) => b.month.localeCompare(a.month))
    })
  }

  const updatePotmHistory = (id, updates) => {
    setPotmHistory((prev) => {
      const updated = prev.map((entry) =>
        entry.id === id ? { ...entry, ...updates } : entry
      )
      return updated.sort((a, b) => b.month.localeCompare(a.month))
    })
  }

  const deletePotmHistory = (id) => {
    setPotmHistory((prev) => prev.filter((entry) => entry.id !== id))
  }

  const value = {
    editMode,
    toggleEditMode,
    matches,
    addMatch,
    updateMatch,
    deleteMatch,
    players,
    addPlayer,
    updatePlayer,
    deletePlayer,
    potm,
    updatePotm,
    nextMatch,
    updateNextMatch,
    potmHistory,
    addPotmHistory,
    updatePotmHistory,
    deletePotmHistory,
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export function useApp() {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within AppProvider')
  }
  return context
}
