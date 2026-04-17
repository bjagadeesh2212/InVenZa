import React from 'react';
import { Network, Server, Cpu, Database } from 'lucide-react';
import { motion } from 'framer-motion';

export default function About() {
  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-slate-900/60 backdrop-blur-xl rounded-[2.5rem] p-10 md:p-16 shadow-2xl border border-slate-700/50 overflow-hidden relative">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px] pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-fuchsia-600/10 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="flex items-center gap-6 mb-12 border-b border-slate-800/80 pb-10 relative z-10">
          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-5 rounded-3xl shadow-inner border border-slate-700">
            <Network className="h-10 w-10 text-blue-400" />
          </div>
          <div>
            <h1 className="text-4xl font-black text-white tracking-tight">System Architecture</h1>
            <p className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-fuchsia-400 font-bold mt-2 text-lg">MERN Stack • Version 3.1 Premium</p>
          </div>
        </div>
        
        <div className="space-y-12 relative z-10">
          <p className="text-xl text-slate-300 font-light leading-relaxed">
            This Inventory Management Framework has been radically redesigned to serve as an ultra-premium data ledger. 
            Merging extreme backend reliability with cinematic frontend data visualization, yielding an unparalleled user environment.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-slate-950/50 border border-slate-800 rounded-3xl p-8 hover:bg-slate-900 transition-colors">
              <Server className="h-8 w-8 text-fuchsia-400 mb-5" />
              <h3 className="text-2xl font-bold text-white mb-3">Backend Core</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Driven by Node.js & Express routing algorithms. Connected directly to a persistent local MongoDB instance housing schema-strict Mongoose models for products, values, and dynamic volume indexing.
              </p>
            </div>
            <div className="bg-slate-950/50 border border-slate-800 rounded-3xl p-8 hover:bg-slate-900 transition-colors">
              <Cpu className="h-8 w-8 text-blue-400 mb-5" />
              <h3 className="text-2xl font-bold text-white mb-3">Frontend Engine</h3>
              <p className="text-slate-400 leading-relaxed text-sm">
                Built on React JS powered by Tailwind v4 PostCSS compilation. Injecting complex Framer Motion variants and Lucide geometries to render a completely custom, glassmorphic UI matrix.
              </p>
            </div>
          </div>
          
          <div className="bg-gradient-to-r from-blue-900/20 to-fuchsia-900/20 border border-slate-700/50 rounded-3xl p-8 md:p-10">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Database className="h-6 w-6 text-indigo-400"/> Primary Feature Upgrades
            </h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-sm border border-blue-500/30">1</span>
                <div>
                  <h4 className="text-white font-bold text-lg">Absolute Search Fluidity</h4>
                  <p className="text-slate-400 text-sm mt-1">Global context hook parses arrays character-by-character across multiple document fields simultaneously.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-fuchsia-500/20 flex items-center justify-center text-fuchsia-400 font-bold text-sm border border-fuchsia-500/30">2</span>
                <div>
                  <h4 className="text-white font-bold text-lg">Intelligent Merge Routing</h4>
                  <p className="text-slate-400 text-sm mt-1">Entering an existing barcode routes to an automated increment ledger path instead of crashing via strict deduplication locks.</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-sm border border-emerald-500/30">3</span>
                <div>
                  <h4 className="text-white font-bold text-lg">Secure Admin Matrix</h4>
                  <p className="text-slate-400 text-sm mt-1">Dual-state contextual awareness. Anonymous users can browse public ledgers; authenticated keys unlock atomic data mutation abilities.</p>
                </div>
              </li>
            </ul>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
