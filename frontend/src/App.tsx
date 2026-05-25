import { useState, useEffect } from 'react'
import axios from 'axios'
import Navbar from './components/Navbar'
import Dashboard from './components/Dashboard'
import Chat from './components/Chat'
import { motion, AnimatePresence } from 'framer-motion'

const API_BASE = "http://localhost:8000"

function App() {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [userId, setUserId] = useState<number | null>(null)
  const [user, setUser] = useState<any>(null)

  useEffect(() => {
    // For demo purposes, we auto-create a user if not exists
    const setupUser = async () => {
      try {
        const res = await axios.post(`${API_BASE}/users/`, {
          username: "Athlete",
          weight: 80,
          height: 180,
          age: 25,
          goal: "strength",
          fitness_level: "intermediate",
          specialization: "MMA"
        })
        setUserId(res.data.id)
        setUser(res.data)
      } catch (e) {
        console.error("Failed to setup user:", e)
      }
    }
    setupUser()
  }, [])

  if (!userId) return <div className="flex items-center justify-center h-screen text-white">Loading Masterpiece...</div>

  return (
    <div className="min-h-screen bg-dark text-light overflow-x-hidden">
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />
      
      <main className="container mx-auto px-4 py-8">
        <AnimatePresence mode="wait">
          {activeTab === 'dashboard' && (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Dashboard userId={userId} user={user} />
            </motion.div>
          )}
          {activeTab === 'chat' && (
            <motion.div
              key="chat"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <Chat userId={userId} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>
      
      <footer className="mt-auto py-6 text-center text-gray-500 text-sm border-t border-gray-800">
        AI Fitness Coach - Your Digital MMA & Fitness Partner
      </footer>
    </div>
  )
}

export default App
