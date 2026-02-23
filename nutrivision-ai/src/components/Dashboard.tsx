import React from 'react';
import { motion } from 'motion/react';
import { 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { Droplets, Flame, Target, ChevronRight, Plus, Minus } from 'lucide-react';
import { DailyStats } from '../types';

const data = [
  { name: 'Mon', value: 2100 },
  { name: 'Tue', value: 2300 },
  { name: 'Wed', value: 2200 },
  { name: 'Thu', value: 1800 },
  { name: 'Fri', value: 2400 },
  { name: 'Sat', value: 2500 },
  { name: 'Sun', value: 2200 },
];

interface DashboardProps {
  stats: DailyStats;
  onUpdateHydration: (val: number) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ stats, onUpdateHydration }) => {
  const caloriesLeft = stats.targetCalories - stats.consumedCalories;
  const progress = (stats.consumedCalories / stats.targetCalories) * 100;

  return (
    <div className="space-y-6 pb-24">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Hello, <span className="text-emerald-400">Sanjith & Team</span>
          </h1>
          <p className="text-zinc-500 text-sm">Ready to fuel your body?</p>
        </div>
        <div className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-zinc-400">
          <Target size={24} />
        </div>
      </div>

      {/* Calorie Ring */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="relative aspect-square max-w-[300px] mx-auto flex items-center justify-center"
      >
        <svg className="w-full h-full -rotate-90 transform">
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            className="stroke-zinc-800 fill-none"
            strokeWidth="8"
          />
          <circle
            cx="50%"
            cy="50%"
            r="45%"
            className="stroke-emerald-500 fill-none transition-all duration-1000 ease-out"
            strokeWidth="8"
            strokeDasharray={`${progress * 2.82} 282`}
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="text-zinc-500 text-xs font-bold uppercase tracking-widest">Calories Left</span>
          <span className="text-6xl font-black text-white my-1">{caloriesLeft}</span>
          <span className="text-emerald-500 text-xs font-bold">OKCAL IN</span>
        </div>
      </motion.div>

      {/* Weekly Intensity */}
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6"
      >
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-white font-bold">Weekly Intensity</h3>
          <span className="text-[10px] font-bold text-zinc-500 bg-zinc-800 px-2 py-1 rounded-lg uppercase tracking-wider">Last 7 Days</span>
        </div>
        <div className="h-40 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data}>
              <defs>
                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#10b981" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorValue)" 
              />
              <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{ fill: '#71717a', fontSize: 10 }}
                dy={10}
              />
              <Tooltip 
                contentStyle={{ backgroundColor: '#18181b', border: 'none', borderRadius: '12px', color: '#fff' }}
                itemStyle={{ color: '#10b981' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </motion.div>

      {/* Bottom Grid */}
      <div className="grid grid-cols-2 gap-4">
        {/* Hydration */}
        <motion.div 
          initial={{ x: -20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex flex-col justify-between"
        >
          <div className="flex justify-between items-start">
            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-400">
              <Droplets size={20} />
            </div>
            <button className="text-zinc-600">
              <ChevronRight size={18} />
            </button>
          </div>
          <div className="mt-4">
            <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest">Hydration</span>
            <div className="flex items-baseline gap-1">
              <span className="text-2xl font-bold text-white">{stats.hydration}</span>
              <span className="text-zinc-600 text-sm">/ {stats.targetHydration}</span>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button 
              onClick={() => onUpdateHydration(Math.max(0, stats.hydration - 1))}
              className="flex-1 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-zinc-400 active:bg-zinc-700 transition-colors"
            >
              <Minus size={16} />
            </button>
            <button 
              onClick={() => onUpdateHydration(stats.hydration + 1)}
              className="flex-1 h-10 bg-zinc-800 rounded-xl flex items-center justify-center text-white active:bg-zinc-700 transition-colors"
            >
              <Plus size={16} />
            </button>
          </div>
        </motion.div>

        {/* Macros */}
        <motion.div 
          initial={{ x: 20, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5"
        >
          <span className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest block mb-4 text-center">Macros</span>
          <div className="space-y-4">
            <MacroRow label="Prot" current={stats.consumedProtein} target={stats.targetProtein} color="bg-emerald-500" />
            <MacroRow label="Carb" current={stats.consumedCarbs} target={stats.targetCarbs} color="bg-blue-500" />
            <MacroRow label="Fat" current={stats.consumedFat} target={stats.targetFat} color="bg-orange-500" />
          </div>
        </motion.div>
      </div>
    </div>
  );
};

const MacroRow = ({ label, current, target, color }: { label: string, current: number, target: number, color: string }) => (
  <div className="space-y-1">
    <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider">
      <span className="text-zinc-500">{label}</span>
      <span className="text-zinc-300">{current}G / {target}G</span>
    </div>
    <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
      <div 
        className={`h-full ${color} transition-all duration-1000`} 
        style={{ width: `${Math.min(100, (current / target) * 100)}%` }}
      />
    </div>
  </div>
);
