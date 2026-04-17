import React, { useEffect, useState } from 'react';
import { NavLink, useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, Save, AlertCircle, Edit3 } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

export default function UpdateProduct() {
  const [productName, setProductName] = useState("");
  const [productPrice, setProductPrice] = useState("");
  const [productBarcode, setProductBarcode] = useState("");
  const [productQuantity, setProductQuantity] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const { id } = useParams();
  const { isAdmin } = useAuth();

  useEffect(() => {
    const getProduct = async () => {
      try {
        const res = await fetch(`http://localhost:3001/products/${id}`);
        const data = await res.json();
  
        if (res.status === 201) {
          setProductName(data.ProductName || "");
          setProductPrice(data.ProductPrice || "");
          setProductBarcode(data.ProductBarcode || "");
          setProductQuantity(data.ProductQuantity || 1);
        }
      } catch (err) {
        console.log(err);
      }
    };
    
    getProduct();
  }, [id]);

  if (!isAdmin) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <div className="bg-slate-900/60 p-12 rounded-3xl border border-rose-500/20 backdrop-blur-xl shadow-2xl inline-block relative overflow-hidden">
           <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/20 rounded-full blur-2xl -mr-10 -mt-10 pointer-events-none"></div>
           <h2 className="text-4xl font-black text-white mb-4">Security Lockdown</h2>
           <p className="text-lg text-slate-400">Level 4 Clearance Required. Authenticate via Admin portal to proceed.</p>
           <NavLink to="/products" className="mt-8 inline-block text-fuchsia-400 font-bold hover:text-fuchsia-300 transition-colors">Abort and Return</NavLink>
        </div>
      </div>
    );
  }

  const updateProduct = async (e) => {
    e.preventDefault();
    if (!productName || !productPrice || !productBarcode) {
        setError("Critical data fields missing.");
        return;
    }

    setLoading(true);
    setError("");

    try {
        const response = await fetch(`http://localhost:3001/updateproduct/${id}`, {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ 
              ProductName: productName, 
              ProductPrice: Number(productPrice), 
              ProductBarcode: Number(productBarcode),
              ProductQuantity: Number(productQuantity)
            })
        });

        if (response.status === 201) {
            navigate('/products');
        } else {
            setError("Network anomaly detected during modification.");
        }
    } catch (err) {
        setError("Secure connection severed. Please retry.");
    } finally {
        setLoading(false);
    }
  }

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="max-w-3xl mx-auto py-12 px-4 sm:px-6">
      <NavLink to="/products" className="inline-flex items-center text-sm font-semibold text-slate-400 hover:text-fuchsia-400 transition-colors mb-8 group">
        <div className="p-2 bg-slate-900 border border-slate-800 rounded-xl mr-3 group-hover:bg-slate-800 group-hover:border-slate-700 transition-all shadow-sm"><ArrowLeft className="h-4 w-4" /></div>
        Abandon Modification
      </NavLink>
      
      <div className="bg-slate-900/60 backdrop-blur-xl rounded-[2rem] shadow-2xl border border-slate-700/50 p-10 sm:p-12 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-fuchsia-500/10 rounded-full blur-[100px] -mr-20 -mt-20 pointer-events-none"></div>
        <div className="absolute bottom-0 left-0 w-80 h-80 bg-amber-500/10 rounded-full blur-[100px] -ml-20 -mb-20 pointer-events-none"></div>

        <h1 className="text-4xl font-black text-white mb-3 relative z-10 flex items-center gap-3">
          <Edit3 className="h-8 w-8 text-fuchsia-500" /> Modify Asset Data
        </h1>
        <p className="text-slate-400 mb-12 relative z-10 font-medium tracking-wide">Update corporate ledger specifications.</p>
        
        {error && (
          <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="mb-8 p-5 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start gap-4 shadow-inner">
            <AlertCircle className="h-6 w-6 text-rose-400 flex-shrink-0 mt-0.5" />
            <p className="text-sm text-rose-300 font-bold pt-0.5">{error}</p>
          </motion.div>
        )}

        <form onSubmit={updateProduct} className="space-y-8 relative z-10">
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-3 tracking-wide uppercase">Asset Designation <span className="text-rose-500">*</span></label>
            <input 
              type="text" 
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              className="w-full px-6 py-4 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 outline-none transition-all bg-slate-950/80 text-white placeholder-slate-600 shadow-inner font-semibold text-lg"
              placeholder="e.g. Quantum Processor" 
              required 
            />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-3 tracking-wide uppercase">Market Value (₹) <span className="text-rose-500">*</span></label>
              <input 
                type="number" 
                value={productPrice}
                onChange={(e) => setProductPrice(e.target.value)}
                className="w-full px-6 py-4 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 outline-none transition-all bg-slate-950/80 text-white placeholder-slate-600 font-mono text-lg shadow-inner"
                min="0"
                step="0.01"
                required 
              />
            </div>
            
            <div>
              <label className="block text-sm font-bold text-slate-300 mb-3 tracking-wide uppercase">Registry Barcode <span className="text-rose-500">*</span></label>
              <input 
                type="number" 
                value={productBarcode}
                onChange={(e) => setProductBarcode(e.target.value.slice(0, 12))}
                maxLength={12}
                className="w-full px-6 py-4 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 outline-none transition-all bg-slate-950/80 text-white placeholder-slate-600 font-mono text-lg tracking-widest shadow-inner"
                required 
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-bold text-slate-300 mb-3 tracking-wide uppercase">Volume Ingest</label>
            <input 
              type="number" 
              value={productQuantity}
              onChange={(e) => setProductQuantity(e.target.value)}
              className="w-full md:w-1/2 px-6 py-4 rounded-2xl border border-slate-700 focus:ring-2 focus:ring-fuchsia-500 focus:border-fuchsia-500 outline-none transition-all bg-slate-950/80 text-white placeholder-slate-600 font-mono text-lg shadow-inner"
              min="0"
            />
          </div>

          <div className="pt-10 mt-10 border-t border-slate-800/80 flex flex-col sm:flex-row gap-5">
            <button 
              type="button" 
              onClick={() => navigate('/products')}
              className="flex-1 px-8 py-4.5 text-slate-300 bg-slate-800/80 border border-slate-700 rounded-2xl hover:bg-slate-700 transition-all font-bold text-lg"
            >
              Cancel Process
            </button>
            <button 
              type="submit" 
              disabled={loading}
              className="flex-1 px-8 py-4.5 text-white bg-gradient-to-r from-fuchsia-600 to-indigo-600 rounded-2xl hover:from-fuchsia-500 hover:to-indigo-500 transition-all font-black text-lg flex justify-center items-center gap-3 disabled:opacity-70 shadow-[0_0_20px_rgba(236,72,153,0.3)] hover:shadow-[0_0_30px_rgba(236,72,153,0.5)] border border-indigo-400/20"
            >
              {loading ? (
                <div className="h-6 w-6 border-4 border-white border-t-transparent flex-shrink-0 animate-spin rounded-full"></div>
              ) : (
                <Save className="h-6 w-6" />
              )}
              {loading ? 'Re-writing...' : 'Overwrite Ledger'}
            </button>
          </div>
        </form>
      </div>
    </motion.div>
  );
}
