import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Calendar, RefreshCw, Lightbulb, CheckCircle2 } from 'lucide-react';
import { generateMealPlan } from '../services/gemini';

export const Planner: React.FC = () => {
  const [isGenerating, setIsGenerating] = useState(false);
  const [plan, setPlan] = useState<any[]>([]);
  const [view, setView] = useState<'daily' | 'weekly'>('daily');

  const handleGenerate = async () => {
    setIsGenerating(true);
    try {
      const result = await generateMealPlan('maintain weight and build muscle');
      setPlan(result);
    } catch (err) {
      console.error(err);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="space-y-6 pb-24">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-white">Smart Planner</h1>
          <p className="text-zinc-500 text-sm">AI-curated nutrition</p>
        </div>
        <button 
          onClick={handleGenerate}
          className="w-12 h-12 rounded-2xl bg-zinc-800 border border-zinc-700 flex items-center justify-center text-emerald-400 active:rotate-180 transition-transform duration-500"
        >
          <RefreshCw size={20} />
        </button>
      </div>

      <div className="flex p-1 bg-zinc-900 border border-zinc-800 rounded-2xl">
        <button 
          onClick={() => setView('daily')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${view === 'daily' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500'}`}
        >
          Daily Plan
        </button>
        <button 
          onClick={() => setView('weekly')}
          className={`flex-1 py-3 text-xs font-bold uppercase tracking-widest rounded-xl transition-all ${view === 'weekly' ? 'bg-zinc-800 text-white shadow-lg' : 'text-zinc-500'}`}
        >
          Weekly Plan
        </button>
      </div>

      {plan.length === 0 ? (
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-zinc-900 border border-zinc-800 rounded-[32px] p-10 text-center space-y-6"
        >
          <div className="w-20 h-20 bg-emerald-500/10 rounded-3xl flex items-center justify-center text-emerald-500 mx-auto">
            <Calendar size={40} />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-bold text-white">Get Daily Recommendations</h3>
            <p className="text-zinc-500 text-sm">Let our AI optimize your meals for maintain.</p>
          </div>
          <button 
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full py-4 bg-emerald-500 text-white font-bold rounded-2xl shadow-lg shadow-emerald-500/20 active:scale-95 transition-all disabled:opacity-50"
          >
            {isGenerating ? 'Generating...' : 'Generate Now'}
          </button>
        </motion.div>
      ) : (
        <div className="space-y-4">
          {plan.map((meal, idx) => (
            <motion.div
              key={idx}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: idx * 0.1 }}
              className="bg-zinc-900 border border-zinc-800 rounded-3xl p-5 flex gap-4"
            >
              <div className="w-16 h-16 bg-zinc-800 rounded-2xl flex items-center justify-center text-emerald-400 shrink-0">
                <CheckCircle2 size={24} />
              </div>
              <div className="flex-1">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] font-bold text-emerald-500 uppercase tracking-widest">{meal.type}</span>
                  <span className="text-xs font-bold text-zinc-400">{meal.calories} kcal</span>
                </div>
                <h4 className="text-white font-bold mt-1">{meal.name}</h4>
                <p className="text-zinc-500 text-xs mt-1 leading-relaxed">{meal.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3 }}
        className="bg-zinc-900 border border-zinc-800 rounded-3xl p-6 flex gap-4"
      >
        <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center text-blue-400 shrink-0">
          <Lightbulb size={24} />
        </div>
        <div>
          <h4 className="text-white font-bold text-sm">Planning Tip</h4>
          <p className="text-zinc-500 text-xs mt-1 leading-relaxed">
            Generating a <span className="text-blue-400">Weekly Plan</span> helps with grocery shopping and consistency!
          </p>
        </div>
      </motion.div>
    </div>
  );
};
