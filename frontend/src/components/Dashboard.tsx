import { useState, useEffect } from 'react'
import axios from 'axios'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts'
import { Activity, Target, Weight, Heart, Plus, Trophy, Zap } from 'lucide-react'

const API_BASE = "http://localhost:8000"

const Dashboard = ({ userId, user }: { userId: number, user: any }) => {
  const [workouts, setWorkouts] = useState([])
  const [progress, setProgress] = useState([])

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(`${API_BASE}/users/${userId}`)
        setWorkouts(res.data.workouts)
        setProgress(res.data.progress)
      } catch (e) {
        console.error(e)
      }
    }
    fetchData()
  }, [userId])

  const stats = [
    { label: 'BODY MASS', value: `${user?.weight} KG`, icon: Weight, color: 'text-white' },
    { label: 'HEART RATE', value: '72 BPM', icon: Heart, color: 'text-primary' },
    { label: 'OBJECTIVE', value: user?.goal, icon: Target, color: 'text-white' },
    { label: 'DISCIPLINE', value: user?.specialization, icon: Trophy, color: 'text-primary' },
  ]

  return (
    <div className="space-y-12">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-l-4 border-primary pl-6">
        <div>
          <h1 className="text-5xl font-black tracking-tighter uppercase italic">Unit: {user?.username}</h1>
          <p className="text-zinc-500 font-bold tracking-[0.2em] text-sm">STATUS: OPERATIONAL // DATA FEED ACTIVE</p>
        </div>
        <button className="flex items-center gap-3 bg-white text-black font-black px-8 py-4 uppercase tracking-widest hover:bg-primary hover:text-white transition-all transform active:scale-95">
          <Plus className="w-5 h-5" /> Log Session
        </button>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-1">
        {stats.map((stat, i) => (
          <div key={i} className="bg-zinc-900 border border-zinc-800 p-8 group hover:bg-zinc-800 transition-all">
            <div className="flex items-center justify-between mb-6">
              <stat.icon className={`w-8 h-8 ${stat.color}`} />
              <Zap className="w-4 h-4 text-zinc-700 group-hover:text-primary transition-colors" />
            </div>
            <p className="text-zinc-500 text-xs font-black tracking-widest uppercase mb-1">{stat.label}</p>
            <p className="text-3xl font-black italic uppercase">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid lg:grid-cols-3 gap-1">
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 p-8 relative overflow-hidden">
          <div className="flex items-center justify-between mb-10">
            <h3 className="text-xl font-black tracking-widest uppercase italic">Biometric Tracking</h3>
            <span className="text-[10px] bg-zinc-800 px-3 py-1 font-bold text-zinc-400">ANALYSIS_MODE: WEIGHT</span>
          </div>
          <div className="h-[350px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={progress.length > 0 ? progress : [{date: '01', weight: 80}, {date: '02', weight: 79.5}, {date: '03', weight: 79.8}, {date: '04', weight: 79.2}, {date: '05', weight: 78.8}]}>
                <defs>
                  <linearGradient id="colorWeight" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ff4d00" stopOpacity={0.2}/>
                    <stop offset="95%" stopColor="#ff4d00" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="0" stroke="#1a1a1a" vertical={false} />
                <XAxis dataKey="date" stroke="#3f3f46" fontSize={10} fontWeight="bold" />
                <YAxis stroke="#3f3f46" fontSize={10} fontWeight="bold" domain={['dataMin - 1', 'dataMax + 1']} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#000', border: '1px solid #ff4d00', borderRadius: '0px', padding: '10px' }}
                  itemStyle={{ color: '#ff4d00', fontWeight: 'bold', fontSize: '12px', textTransform: 'uppercase' }}
                />
                <Area type="stepAfter" dataKey="weight" stroke="#ff4d00" fillOpacity={1} fill="url(#colorWeight)" strokeWidth={4} />
              </AreaChart>
            </ResponsiveContainer>
          </div>
          <div className="absolute top-0 right-0 p-2 opacity-10">
            <div className="w-32 h-32 border-r-8 border-t-8 border-white"></div>
          </div>
        </div>

        <div className="bg-zinc-900 border border-zinc-800 p-8 flex flex-col">
          <h3 className="text-xl font-black tracking-widest uppercase italic mb-8">Recent Missions</h3>
          <div className="space-y-1 flex-1">
            {workouts.length > 0 ? (
              workouts.map((w: any, i) => (
                <div key={i} className="group p-5 bg-black border border-zinc-800 hover:border-primary transition-all flex items-center justify-between">
                  <div className="flex items-center gap-5">
                    <div className="w-2 h-10 bg-zinc-800 group-hover:bg-primary transition-colors" />
                    <div>
                      <p className="font-black italic uppercase tracking-tighter text-lg">{w.title}</p>
                      <p className="text-[10px] font-bold text-zinc-500 tracking-widest uppercase">{w.type} // {w.duration} MIN</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-black text-primary text-xl italic leading-none">{w.calories_burned}</p>
                    <p className="text-[8px] font-bold text-zinc-600 uppercase">KCAL_BURN</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="flex flex-col items-center justify-center flex-1 text-zinc-700 py-12">
                <Activity className="w-12 h-12 mb-4 opacity-20" />
                <p className="font-black tracking-widest text-xs uppercase opacity-40 italic">Waiting for deployment...</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
