import { LayoutDashboard, MessageSquare, Shield, Crosshair } from 'lucide-react'

interface NavbarProps {
  activeTab: string
  setActiveTab: (tab: string) => void
}

const Navbar = ({ activeTab, setActiveTab }: NavbarProps) => {
  const tabs = [
    { id: 'dashboard', label: 'OPERATIONS', icon: LayoutDashboard },
    { id: 'chat', label: 'COMS UNIT', icon: MessageSquare },
  ]

  return (
    <nav className="bg-black border-b-2 border-zinc-800 sticky top-0 z-50">
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center gap-4">
            <div className="relative">
              <Shield className="text-primary w-8 h-8" />
              <Crosshair className="absolute top-0 left-0 w-8 h-8 text-primary/30 scale-150 animate-pulse" />
            </div>
            <div className="flex flex-col leading-none">
              <span className="text-2xl font-black tracking-tighter text-white">
                TRAIN<span className="text-primary">ME</span>
              </span>
              <span className="text-[10px] tracking-[0.3em] font-bold text-zinc-500 uppercase">
                Alpha Protocol
              </span>
            </div>
          </div>
          
          <div className="flex h-full">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative flex items-center gap-3 px-8 h-20 transition-all group ${
                  activeTab === tab.id 
                    ? 'text-primary' 
                    : 'text-zinc-500 hover:text-white'
                }`}
              >
                <tab.icon className={`w-5 h-5 transition-transform ${activeTab === tab.id ? 'scale-110' : 'group-hover:scale-110'}`} />
                <span className="text-sm font-black tracking-widest uppercase">{tab.label}</span>
                {activeTab === tab.id && (
                  <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary shadow-[0_0_15px_#ff4d00]" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default Navbar
