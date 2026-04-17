import React, { useState } from 'react';
import { useSearch } from '../context/SearchContext';
import { useAuth } from '../context/AuthContext';
import { Search, UserCircle, LogOut, AlertTriangle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar(props) {
  const { searchQuery, setSearchQuery } = useSearch();
  const { isAdmin, login, logout } = useAuth();
  const [showLogin, setShowLogin] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (login(password)) {
      setShowLogin(false);
      setPassword('');
      setError('');
    } else {
      setError('Invalid security key');
    }
  };

  return (
    <>
      <nav className="fixed w-full z-50 top-0 start-0 border-b border-slate-800 bg-slate-950/70 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-8">
              <a href="/" className="text-3xl font-black bg-gradient-to-r from-fuchsia-500 via-purple-500 to-blue-500 bg-clip-text text-transparent drop-shadow-md">
                {props.title || "IMS"}
              </a>
              <div className="hidden md:block">
                <div className="flex items-baseline space-x-2">
                  <a href="/products" className="text-slate-300 hover:text-white hover:bg-slate-800/80 px-4 py-2 rounded-xl font-medium transition-all">Inventory</a>
                  <a href="/about" className="text-slate-300 hover:text-white hover:bg-slate-800/80 px-4 py-2 rounded-xl font-medium transition-all">{props.about || "Insights"}</a>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6 flex-1 justify-end">
              <div className="relative max-w-md w-full hidden sm:block">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <Search className="h-5 w-5 text-slate-500" />
                </div>
                <input
                  type="text"
                  className="block w-full pl-12 pr-4 py-2.5 border border-slate-700 rounded-xl leading-5 bg-slate-900/50 text-slate-200 placeholder-slate-500 focus:outline-none focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 sm:text-sm transition-all backdrop-blur-sm"
                  placeholder="Search products by name or barcode..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>

              {isAdmin ? (
                <button onClick={logout} className="flex items-center gap-2 text-rose-400 hover:text-white font-semibold px-4 py-2.5 rounded-xl transition-all border border-rose-500/30 hover:bg-rose-500/20 hover:shadow-[0_0_15px_rgba(244,63,94,0.3)]">
                  <LogOut className="h-5 w-5" />
                  <span className="hidden sm:inline">Admin Exit</span>
                </button>
              ) : (
                <button onClick={() => setShowLogin(true)} className="flex items-center gap-2 text-fuchsia-400 hover:text-white font-semibold px-4 py-2.5 rounded-xl transition-all border border-fuchsia-500/30 hover:bg-fuchsia-500/20 hover:shadow-[0_0_15px_rgba(217,70,239,0.3)]">
                  <UserCircle className="h-5 w-5" />
                  <span className="hidden sm:inline">Admin Login</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </nav>

      {/* Login Modal */}
      <AnimatePresence>
        {showLogin && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={() => setShowLogin(false)}
            />
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="bg-slate-900 border border-slate-700/50 rounded-3xl p-8 w-full max-w-sm shadow-2xl z-10 relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>
              
              <h2 className="text-3xl font-extrabold mb-2 text-white">Admin Access</h2>
              <p className="text-sm text-slate-400 mb-8">Authenticate to manage inventory (pwd: admin123)</p>
              
              <form onSubmit={handleLogin} className="space-y-6 relative z-10">
                <div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full px-5 py-3 bg-slate-950 border border-slate-700 text-white rounded-xl focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 outline-none transition-all placeholder-slate-600"
                    placeholder="Enter security key..."
                    autoFocus
                  />
                  {error && <p className="text-rose-400 text-sm mt-2 flex items-center gap-1"><AlertTriangle className="w-4 h-4"/> {error}</p>}
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowLogin(false)} className="flex-1 px-4 py-3 text-slate-300 bg-slate-800 rounded-xl hover:bg-slate-700 transition-colors font-semibold">
                    Cancel
                  </button>
                  <button type="submit" className="flex-1 px-4 py-3 text-white bg-gradient-to-r from-fuchsia-600 to-purple-600 rounded-xl hover:from-fuchsia-500 hover:to-purple-500 transition-all shadow-lg hover:shadow-fuchsia-500/25 font-semibold">
                    Authenticate
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
