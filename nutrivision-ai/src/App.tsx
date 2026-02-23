import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Home, Calendar, Camera as CameraIcon, List, MessageCircle } from 'lucide-react';
import { Dashboard } from './components/Dashboard';
import { Planner } from './components/Planner';
import { Camera } from './components/Camera';
import { Log } from './components/Log';
import { Chat } from './components/Chat';
import { FoodItem, DailyStats } from './types';

const INITIAL_STATS: DailyStats = {
  targetCalories: 2200,
  consumedCalories: 0,
  targetProtein: 150,
  consumedProtein: 0,
  targetCarbs: 250,
  consumedCarbs: 0,
  targetFat: 70,
  consumedFat: 0,
  hydration: 0,
  targetHydration: 8,
};

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'plan' | 'camera' | 'log' | 'chat'>('home');
  const [logs, setLogs] = useState<FoodItem[]>([]);
  const [stats, setStats] = useState<DailyStats>(INITIAL_STATS);
  const [showCamera, setShowCamera] = useState(false);

  useEffect(() => {
    const newStats = logs.reduce((acc, item) => ({
      ...acc,
      consumedCalories: acc.consumedCalories + item.calories,
      consumedProtein: acc.consumedProtein + item.protein,
      consumedCarbs: acc.consumedCarbs + item.carbs,
      consumedFat: acc.consumedFat + item.fat,
    }), { ...INITIAL_STATS, hydration: stats.hydration });
    setStats(newStats);
  }, [logs, stats.hydration]);

  const handleCapture = (food: FoodItem) => {
    setLogs(prev => [food, ...prev]);
  };

  const handleDeleteLog = (id: string) => {
    setLogs(prev => prev.filter(item => item.id !== id));
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard stats={stats} onUpdateHydration={(val) => setStats(s => ({ ...s, hydration: val }))} />;
      case 'plan': return <Planner />;
      case 'log': return <Log logs={logs} onDelete={handleDeleteLog} />;
      case 'chat': return <Chat />;
      default: return <Dashboard stats={stats} onUpdateHydration={(val) => setStats(s => ({ ...s, hydration: val }))} />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-zinc-100 font-sans selection:bg-emerald-500/30">
      <div className="max-w-md mx-auto px-6 pt-8 min-h-screen flex flex-col">
        
        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.2 }}
            >
              {renderContent()}
            </motion.div>
          </AnimatePresence>
        </main>

        {/* Navigation Bar */}
        <nav className="fixed bottom-6 left-6 right-6 max-w-md mx-auto h-20 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-[32px] flex items-center justify-around px-2 z-40">
          <NavButton 
            active={activeTab === 'home'} 
            onClick={() => setActiveTab('home')} 
            icon={<Home size={22} />} 
            label="Home" 
          />
          <NavButton 
            active={activeTab === 'plan'} 
            onClick={() => setActiveTab('plan')} 
            icon={<Calendar size={22} />} 
            label="Plan" 
          />
          
          <div className="relative -top-8">
            <button 
              onClick={() => setShowCamera(true)}
              className="w-16 h-16 bg-emerald-500 rounded-2xl flex items-center justify-center text-white shadow-xl shadow-emerald-500/40 active:scale-90 transition-transform"
            >
              <CameraIcon size={28} />
            </button>
          </div>

          <NavButton 
            active={activeTab === 'log'} 
            onClick={() => setActiveTab('log')} 
            icon={<List size={22} />} 
            label="Log" 
          />
          <NavButton 
            active={activeTab === 'chat'} 
            onClick={() => setActiveTab('chat')} 
            icon={<MessageCircle size={22} />} 
            label="Chat" 
          />
        </nav>

        <AnimatePresence>
          {showCamera && (
            <Camera 
              onCapture={handleCapture} 
              onClose={() => setShowCamera(false)} 
            />
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

const NavButton = ({ active, onClick, icon, label }: { active: boolean, onClick: () => void, icon: React.ReactNode, label: string }) => (
  <button 
    onClick={onClick}
    className={`flex flex-col items-center gap-1 transition-colors ${active ? 'text-emerald-500' : 'text-zinc-500 hover:text-zinc-300'}`}
  >
    {icon}
    <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
  </button>
);
