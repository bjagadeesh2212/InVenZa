import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Package, ArrowRight, ShieldCheck, Zap, Database } from 'lucide-react';

export default function Home() {
  return (
    <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-32 overflow-hidden flex flex-col items-center text-center">
      
      <motion.div 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.7, type: "spring", bounce: 0.5 }}
        className="mb-8 relative"
      >
        <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 rounded-full"></div>
        <div className="bg-slate-900/80 border border-slate-700 backdrop-blur-md p-6 rounded-3xl relative z-10 shadow-[0_0_40px_rgba(59,130,246,0.3)]">
          <Package className="h-16 w-16 text-blue-400" />
        </div>
      </motion.div>

      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="text-6xl md:text-8xl font-black text-white tracking-tighter mb-6 leading-tight"
      >
        Welcome to <br className="hidden md:block"/> 
        <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 drop-shadow-[0_0_30px_rgba(147,51,234,0.3)]">
          INVENZA.
        </span>
      </motion.h1>

      <motion.p 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="text-xl md:text-2xl text-slate-400 max-w-3xl mx-auto mb-12 font-light leading-relaxed"
      >
        The ultimate MERN stack tracking ledger. Built with sub-millisecond reactions, deep glassmorphism aesthetics, and intelligent volume routing.
      </motion.p>
      
      <motion.div 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, delay: 0.4 }}
        className="flex flex-col sm:flex-row gap-5 relative z-20"
      >
        <NavLink to="/products">
          <button className="bg-white text-slate-900 px-10 py-5 rounded-2xl font-black text-xl shadow-[0_0_40px_rgba(255,255,255,0.2)] hover:shadow-[0_0_60px_rgba(255,255,255,0.4)] transition-all flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] w-full">
            Launch Terminal <ArrowRight className="h-6 w-6" />
          </button>
        </NavLink>
        <NavLink to="/about">
          <button className="bg-slate-900/50 text-white border border-slate-700 px-10 py-5 rounded-2xl font-bold text-xl hover:bg-slate-800 transition-all flex items-center justify-center gap-3 hover:scale-[1.02] active:scale-[0.98] w-full backdrop-blur-md">
            View Analytics
          </button>
        </NavLink>
      </motion.div>

      <motion.div 
        initial={{ y: 40, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.6 }}
        className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full"
      >
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] text-left backdrop-blur-sm">
          <div className="bg-blue-500/10 p-4 rounded-xl inline-block mb-6 border border-blue-500/20"><Zap className="h-8 w-8 text-blue-400"/></div>
          <h3 className="text-2xl font-bold text-white mb-3">Hyper-Reactive</h3>
          <p className="text-slate-400">Search arrays and volume parameters update dynamically under standard operations without reloading the node tree.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] text-left backdrop-blur-sm relative overflow-hidden">
          <div className="absolute inset-0 bg-purple-500/5 blur-[100px] pointer-events-none"></div>
          <div className="bg-purple-500/10 p-4 rounded-xl inline-block mb-6 border border-purple-500/20 relative z-10"><Database className="h-8 w-8 text-purple-400"/></div>
          <h3 className="text-2xl font-bold text-white mb-3 relative z-10">Smart Integrity</h3>
          <p className="text-slate-400 relative z-10">Barcodes colliding within the data lake automatically consolidate volumes instead of triggering error blocks.</p>
        </div>
        <div className="bg-slate-900/40 border border-slate-800 p-8 rounded-[2rem] text-left backdrop-blur-sm">
          <div className="bg-emerald-500/10 p-4 rounded-xl inline-block mb-6 border border-emerald-500/20"><ShieldCheck className="h-8 w-8 text-emerald-400"/></div>
          <h3 className="text-2xl font-bold text-white mb-3">Dual-State Access</h3>
          <p className="text-slate-400">Military-grade frontend router blocks modification commands unless fully authenticated through the admin modal.</p>
        </div>
      </motion.div>
    </div>
  );
}
