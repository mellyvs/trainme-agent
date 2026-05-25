import { useState, useRef, useEffect } from 'react'
import axios from 'axios'
import { Send, Terminal, User, ShieldAlert, Cpu } from 'lucide-react'
import { motion } from 'framer-motion'
import ReactMarkdown from 'react-markdown'

const API_BASE = "http://localhost:8000"

const Chat = ({ userId }: { userId: number }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: "COMMANDER, AI ADVISOR ONLINE. DATA CHANNELS SECURED. PROVIDE INTEL OR REQUEST TRAINING PROTOCOLS." }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const scrollRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSend = async () => {
    if (!input.trim() || loading) return

    const userMsg = { role: 'user', content: input }
    setMessages(prev => [...prev, userMsg])
    setInput('')
    setLoading(true)

    try {
      const res = await axios.post(`${API_BASE}/chat/`, {
        message: input,
        user_id: userId
      })
      setMessages(prev => [...prev, { role: 'assistant', content: res.data.response }])
    } catch (e) {
      setMessages(prev => [...prev, { role: 'assistant', content: "SIGNAL INTERFERENCE DETECTED. RE-ESTABLISH CONNECTION." }])
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col h-[calc(100vh-180px)] bg-black border-2 border-zinc-900 rounded-none overflow-hidden relative">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(#fff 1px, transparent 0)', backgroundSize: '40px 40px' }} />
      
      <div className="p-6 border-b-2 border-zinc-900 bg-zinc-900/50 flex items-center justify-between z-10">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-primary flex items-center justify-center">
            <Cpu className="text-black w-7 h-7" />
          </div>
          <div>
            <h2 className="font-black text-xl italic tracking-tighter uppercase">Advisor Terminal</h2>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-primary"></div>
              <span className="text-[10px] font-black text-primary tracking-widest uppercase">Encrypted Link Active</span>
            </div>
          </div>
        </div>
        <div className="text-right hidden md:block">
          <p className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">Lat: 45.4642° N</p>
          <p className="text-[10px] font-black text-zinc-600 tracking-widest uppercase">Long: 9.1900° E</p>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-8 space-y-8 z-10">
        {messages.map((msg, i) => (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            key={i}
            className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            <div className={`flex flex-col gap-2 max-w-[85%] ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div className="flex items-center gap-2 mb-1">
                <span className="text-[10px] font-black text-zinc-500 tracking-widest uppercase">
                  {msg.role === 'user' ? 'AUTH_USER' : 'AI_SYSTEM'} // {new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                </span>
              </div>
              <div className={`p-6 rounded-none border-l-4 ${
                msg.role === 'user' 
                  ? 'bg-zinc-900 border-white text-white' 
                  : 'bg-black border-primary text-zinc-100'
              }`}>
                <div className="font-bold tracking-tight leading-relaxed text-sm prose prose-invert max-w-none">
                  <ReactMarkdown
                    components={{
                      h1: ({node, ...props}) => <h1 className="text-xl font-black italic uppercase text-primary mb-4" {...props} />,
                      h2: ({node, ...props}) => <h2 className="text-lg font-black uppercase text-white mb-3" {...props} />,
                      h3: ({node, ...props}) => <h3 className="text-md font-black uppercase text-zinc-300 mb-2" {...props} />,
                      p: ({node, ...props}) => <p className="mb-4 last:mb-0" {...props} />,
                      ul: ({node, ...props}) => <ul className="list-none space-y-2 mb-4" {...props} />,
                      li: ({node, ...props}) => (
                        <li className="flex gap-2" {...props}>
                          <span className="text-primary font-black">//</span>
                          <span>{props.children}</span>
                        </li>
                      ),
                      strong: ({node, ...props}) => <strong className="text-primary font-black" {...props} />,
                    }}
                  >
                    {msg.content}
                  </ReactMarkdown>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
        {loading && (
          <div className="flex justify-start">
            <div className="bg-zinc-900 p-4 border-l-4 border-primary flex gap-3">
              <div className="w-2 h-4 bg-primary animate-pulse" />
              <span className="text-xs font-black text-primary uppercase tracking-widest">Processing Intelligence...</span>
            </div>
          </div>
        )}
      </div>

      <div className="p-8 bg-zinc-900/50 border-t-2 border-zinc-900 z-10">
        <div className="relative group">
          <div className="absolute -left-2 top-1/2 -translate-y-1/2 w-1 h-8 bg-primary group-focus-within:h-12 transition-all" />
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleSend()}
            placeholder="INPUT COMMAND OR INTEL..."
            className="w-full bg-black border border-zinc-800 text-white font-bold placeholder:text-zinc-700 px-8 py-6 focus:outline-none focus:border-zinc-500 transition-all uppercase tracking-widest text-sm"
          />
          <button
            onClick={handleSend}
            disabled={loading}
            className="absolute right-4 top-1/2 -translate-y-1/2 bg-white text-black hover:bg-primary hover:text-white disabled:opacity-30 w-12 h-12 flex items-center justify-center transition-all shadow-xl active:scale-90"
          >
            <Terminal className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  )
}

export default Chat
