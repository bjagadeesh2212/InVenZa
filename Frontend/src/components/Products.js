import React, { useEffect, useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useSearch } from '../context/SearchContext';
import { useAuth } from '../context/AuthContext';
import { Plus, Edit2, Trash2, MinusIcon, PlusIcon, Package, TrendingUp, AlertTriangle, Layers, Tag, ChevronUp, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Products() {
  const { searchQuery } = useSearch();
  const { isAdmin } = useAuth();
  const [productData, setProductData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sortConfig, setSortConfig] = useState({ key: 'name', direction: 'asc' });

  useEffect(() => {
    getProducts();
  }, []);

  const getProducts = async () => {
    try {
      const res = await fetch("http://localhost:3001/products");
      const data = await res.json();
      if (res.status === 201) {
        setProductData(data);
      }
    } catch (err) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  const deleteProduct = async (id) => {
    if (!window.confirm("Are you sure you want to delete this product?")) return;
    try {
      const response = await fetch(`http://localhost:3001/deleteproduct/${id}`, { method: "DELETE" });
      if (response.status === 201) getProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const updateQuantity = async (id, action) => {
    try {
      const response = await fetch(`http://localhost:3001/updatequantity/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action })
      });
      if (response.status === 201) getProducts();
    } catch (err) {
      console.log(err);
    }
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredProducts = productData.filter((item) => {
    const q = searchQuery.toLowerCase();
    return (
      (item.ProductName && item.ProductName.toLowerCase().includes(q)) ||
      (item.ProductBarcode && String(item.ProductBarcode).includes(q))
    );
  });

  const inStock = filteredProducts.filter(item => (item.ProductQuantity || 0) > 0);
  const outOfStock = filteredProducts.filter(item => (item.ProductQuantity || 0) === 0);

  const sortProducts = (products) => {
    return [...products].sort((a, b) => {
      let valA, valB;
      switch (sortConfig.key) {
        case 'name':
          valA = (a.ProductName || '').toLowerCase();
          valB = (b.ProductName || '').toLowerCase();
          break;
        case 'price':
          valA = a.ProductPrice || 0;
          valB = b.ProductPrice || 0;
          break;
        case 'quantity':
          valA = a.ProductQuantity || 0;
          valB = b.ProductQuantity || 0;
          break;
        case 'value':
          valA = (a.ProductPrice || 0) * (a.ProductQuantity || 0);
          valB = (b.ProductPrice || 0) * (b.ProductQuantity || 0);
          break;
        default:
          return 0;
      }

      if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
      if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
      return 0;
    });
  };

  const sortedInStock = sortProducts(inStock);
  const sortedOutOfStock = sortProducts(outOfStock);

  const totalValue = filteredProducts.reduce((acc, curr) => acc + (curr.ProductPrice * (curr.ProductQuantity || 0)), 0);
  const lowStockItems = filteredProducts.filter(item => (item.ProductQuantity || 0) < 5 && (item.ProductQuantity || 0) > 0).length;

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 }).format(value);
  };

  const SortIcon = ({ columnKey }) => {
    if (sortConfig.key !== columnKey) {
      return <div className="flex flex-col opacity-30 ml-2"><ChevronUp className="h-3 w-3 -mb-1" /><ChevronDown className="h-3 w-3" /></div>;
    }
    return sortConfig.direction === 'asc' ? <ChevronUp className="h-4 w-4 ml-2 text-fuchsia-400" /> : <ChevronDown className="h-4 w-4 ml-2 text-fuchsia-400" />;
  };

  const renderHeader = (label, key, customClass = "") => (
    <th className={`px-6 py-6 cursor-pointer hover:bg-slate-700/50 transition-colors select-none ${customClass}`} onClick={() => handleSort(key)}>
      <div className="flex items-center">
        {label}
        <SortIcon columnKey={key} />
      </div>
    </th>
  );

  const renderRow = (element, index) => {
    const qty = element.ProductQuantity || 0;
    const isLow = qty > 0 && qty < 5;
    const isZero = qty === 0;

    return (
      <motion.tr
        key={element._id}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, x: -20 }}
        transition={{ delay: index * 0.02 }}
        className={`hover:bg-slate-800/40 transition-colors group ${isZero ? 'opacity-70' : ''}`}
      >
        <td className="px-8 py-5">
          <div className="flex items-center gap-5">
            <div className={`p-3 rounded-2xl flex-shrink-0 shadow-inner ${isZero ? 'bg-slate-800/50 text-slate-500 border border-slate-700/50' : isLow ? 'bg-amber-500/10 text-amber-400 border border-amber-500/20' : 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/20'}`}>
              <Package className="h-6 w-6" />
            </div>
            <div>
              <p className="text-white font-bold text-lg mb-1">{element.ProductName}</p>
              <p className="text-slate-400 text-xs flex items-center gap-1.5 font-mono bg-slate-950/50 px-2 py-1 rounded inline-flex border border-slate-700/50">
                <Tag className="h-3 w-3" /> {element.ProductBarcode}
              </p>
            </div>
          </div>
        </td>
        <td className="px-6 py-5">
          <span className="text-slate-200 font-bold bg-slate-950/50 px-4 py-2 rounded-xl border border-slate-700/50 tracking-wide font-mono shadow-sm">
            {formatCurrency(element.ProductPrice)}
          </span>
        </td>
        <td className="px-6 py-5">
          <div>
            <div className="flex items-center gap-3 mb-3">
              {isAdmin && (
                <button
                  onClick={() => updateQuantity(element._id, "decrement")}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white hover:shadow-md transition-all border border-slate-700"
                >
                  <MinusIcon className="h-4 w-4" />
                </button>
              )}
              <span className={`font-black text-xl w-10 text-center drop-shadow-md ${isZero ? 'text-rose-500' : isLow ? 'text-amber-400' : 'text-emerald-400'}`}>
                {qty}
              </span>
              {isAdmin && (
                <button
                  onClick={() => updateQuantity(element._id, "increment")}
                  className="p-1.5 rounded-lg bg-slate-800 text-slate-300 hover:bg-slate-700 hover:text-white hover:shadow-md transition-all border border-slate-700"
                >
                  <PlusIcon className="h-4 w-4" />
                </button>
              )}
            </div>
            <div className="w-32 h-2 bg-slate-950 rounded-full overflow-hidden border border-slate-800">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: isZero ? '0%' : isLow ? '33%' : '100%' }}
                className={`h-full ${isZero ? 'bg-transparent' : isLow ? 'bg-gradient-to-r from-amber-500 to-orange-400' : 'bg-gradient-to-r from-emerald-500 to-teal-400'}`}>
              </motion.div>
            </div>
          </div>
        </td>
        <td className="px-6 py-5">
          <span className="text-lg font-black text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-400 drop-shadow-sm">
            {formatCurrency(element.ProductPrice * qty)}
          </span>
        </td>
        {isAdmin && (
          <td className="px-8 py-5">
            <div className="flex items-center justify-end gap-3">
              <NavLink to={`/updateproduct/${element._id}`}>
                <button className="p-3 text-indigo-400 hover:bg-indigo-500/20 hover:text-indigo-300 rounded-xl transition-all border border-transparent hover:border-indigo-500/30">
                  <Edit2 className="h-5 w-5" />
                </button>
              </NavLink>
              <button
                onClick={() => deleteProduct(element._id)}
                className="p-3 text-red-400 hover:bg-red-500/20 hover:text-red-300 rounded-xl transition-all border border-transparent hover:border-red-500/30"
              >
                <Trash2 className="h-5 w-5" />
              </button>
            </div>
          </td>
        )}
      </motion.tr>
    );
  };

  return (
    <div className="w-full">
      {/* Dashboard Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-fuchsia-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-fuchsia-500/20"></div>
          <div className="flex items-center gap-5 relative z-10">
            <div className="p-4 bg-fuchsia-500/10 text-fuchsia-400 rounded-2xl border border-fuchsia-500/20"><Layers className="h-7 w-7" /></div>
            <div>
              <p className="text-sm text-slate-400 font-semibold mb-1">Total Models Listed</p>
              <h3 className="text-3xl font-black text-white">{filteredProducts.length}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-emerald-500/20"></div>
          <div className="flex items-center gap-5 relative z-10">
            <div className="p-4 bg-emerald-500/10 text-emerald-400 rounded-2xl border border-emerald-500/20"><TrendingUp className="h-7 w-7" /></div>
            <div>
              <p className="text-sm text-slate-400 font-semibold mb-1">Net Inventory Value</p>
              <h3 className="text-3xl font-black text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-teal-400">{formatCurrency(totalValue)}</h3>
            </div>
          </div>
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="bg-slate-900/60 backdrop-blur-xl border border-slate-700/50 p-6 rounded-3xl shadow-xl relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-2xl -mr-10 -mt-10 transition-all group-hover:bg-amber-500/20"></div>
          <div className="flex items-center gap-5 relative z-10">
            <div className="p-4 bg-amber-500/10 text-amber-400 rounded-2xl border border-amber-500/20"><AlertTriangle className="h-7 w-7" /></div>
            <div>
              <p className="text-sm text-slate-400 font-semibold mb-1">Low Stock Alerts (1-4)</p>
              <h3 className="text-3xl font-black text-amber-400">{lowStockItems} <span className="text-base font-medium text-slate-500">items</span></h3>
            </div>
          </div>
        </motion.div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-end sm:items-center mb-6 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            Stock Directory
          </h1>
          <p className="text-slate-400 mt-2 font-medium">Detailed breakdown of all available assets and pricing</p>
        </div>
        {isAdmin && (
          <NavLink to="/insertproduct">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-xl flex items-center gap-2 font-bold shadow-lg shadow-indigo-500/25 hover:shadow-indigo-500/40 transition-all border border-indigo-400/20"
            >
              <Plus className="h-5 w-5" />
              Log New Asset
            </motion.button>
          </NavLink>
        )}
      </div>

      <div className="bg-slate-900/60 backdrop-blur-xl rounded-3xl shadow-2xl border border-slate-700/50 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-800/80 border-b border-slate-700/50 text-slate-300 text-sm uppercase tracking-wider font-bold">
                {renderHeader('Asset Intelligence', 'name', 'px-8 pl-8')}
                {renderHeader('Unit Price (₹)', 'price')}
                {renderHeader('Stock Status', 'quantity')}
                {renderHeader('Gross Ext. Value', 'value')}
                {isAdmin && <th className="px-8 py-6 text-right">Actions</th>}
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-700/50">
              <AnimatePresence>
                {sortedInStock.map((element, index) => renderRow(element, index))}

                {sortedOutOfStock.length > 0 && (
                  <tr className="bg-rose-500/5 border-y border-rose-500/20">
                    <td colSpan={isAdmin ? 5 : 4} className="px-8 py-4 text-center font-bold text-rose-400 tracking-widest uppercase text-sm">
                      --- Out of Stock ---
                    </td>
                  </tr>
                )}

                {sortedOutOfStock.map((element, index) => renderRow(element, sortedInStock.length + index))}
              </AnimatePresence>
            </tbody>
          </table>

          {filteredProducts.length === 0 && !loading && (
            <div className="p-20 text-center text-slate-400 flex flex-col items-center justify-center">
              <div className="bg-slate-800/50 p-8 rounded-full inline-block mb-6 shadow-inner border border-slate-700">
                <Package className="h-16 w-16 text-slate-500" />
              </div>
              <p className="text-2xl font-bold text-white mb-2">No assets located</p>
              <p className="text-base text-slate-500">Broaden your search matrix or log new stock entities.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
