import React from 'react';
import { motion } from 'motion/react';
import { Utensils, Clock, Trash2 } from 'lucide-react';
import { FoodItem } from '../types';

interface LogProps {
  logs: FoodItem[];
  onDelete: (id: string) => void;
}

export const Log: React.FC<LogProps> = ({ logs, onDelete }) => {
  return (
    <div className="space-y-6 pb-24">
      <div>
        <h1 className="text-2xl font-bold text-white">Activity Log</h1>
        <p className="text-zinc-500 text-sm">Everything you've enjoyed today</p>
      </div>

      {logs.length === 0 ? (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-12 text-center space-y-6"
        >
          <div className="w-20 h-20 bg-zinc-800 rounded-3xl flex items-center justify-center text-zinc-700 mx-auto">
            <Utensils size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-zinc-400">Your log is empty.</h3>
            <p className="text-zinc-600 text-sm">Start by scanning a meal or drink to see it listed here.</p>
          </div>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {logs.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.05 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-4 flex gap-4 group"
            >
              <div className="w-20 h-20 bg-zinc-800 rounded-2xl overflow-hidden shrink-0">
                {item.imageUrl ? (
                  <img src={item.imageUrl} className="w-full h-full object-cover" alt={item.name} />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-zinc-700">
                    <Utensils size={24} />
                  </div>
                )}
              </div>
              <div className="flex-1 flex flex-col justify-between py-1">
                <div>
                  <div className="flex justify-between items-start">
                    <h4 className="text-white font-bold">{item.name}</h4>
                    <button 
                      onClick={() => onDelete(item.id)}
                      className="text-zinc-700 hover:text-red-400 transition-colors opacity-0 group-hover:opacity-100"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                  <div className="flex items-center gap-2 text-zinc-500 text-[10px] uppercase font-bold tracking-widest mt-1">
                    <Clock size={12} />
                    {new Date(item.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </div>
                </div>
                <div className="flex gap-4">
                  <Stat label="Cal" value={item.calories} color="text-emerald-400" />
                  <Stat label="P" value={item.protein} color="text-blue-400" />
                  <Stat label="C" value={item.carbs} color="text-orange-400" />
                  <Stat label="F" value={item.fat} color="text-zinc-400" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
};

const Stat = ({ label, value, color }: { label: string, value: number, color: string }) => (
  <div className="flex flex-col">
    <span className="text-[8px] font-bold text-zinc-600 uppercase tracking-tighter">{label}</span>
    <span className={`text-xs font-bold ${color}`}>{value}</span>
  </div>
);
