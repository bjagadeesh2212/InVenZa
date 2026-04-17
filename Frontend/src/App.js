import './App.css';
import Home from './components/Home';
import Navbar from './components/Navbar';
import Products from './components/Products';
import InsertProduct from './components/InsertProduct'
import UpdateProduct from './components/UpdateProduct';
import About from './components/About';
import { SearchProvider } from './context/SearchContext';
import { AuthProvider } from './context/AuthContext';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <AuthProvider>
      <SearchProvider>
        <div className="App bg-slate-950 min-h-screen text-slate-200 relative selection:bg-fuchsia-500/30 font-sans">
          {/* Ambient Colorful Background */}
          <div className="fixed inset-0 overflow-hidden pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-purple-600/20 blur-[120px]"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-blue-600/20 blur-[120px]"></div>
            <div className="absolute top-[40%] left-[60%] w-[30%] h-[30%] rounded-full bg-rose-600/10 blur-[100px]"></div>
            <div className="absolute top-[20%] right-[20%] w-[20%] h-[20%] rounded-full bg-emerald-500/10 blur-[80px]"></div>
          </div>
          
          <Router>
            <div className="relative z-10 flex flex-col min-h-screen">
              <Navbar title="INVENZA" about="Insights"></Navbar>
              <div className="pt-24 pb-12 flex-grow px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto w-full transition-all">
                <Routes>
                  <Route exact path="/" element={<Home />} />
                  <Route path="/products" element={<Products />} />
                  <Route path="/insertproduct" element={<InsertProduct />} />
                  <Route path="/updateproduct/:id" element={<UpdateProduct />} />
                  <Route path="/about" element={<About />} />
                </Routes>
              </div>
            </div>
          </Router>
        </div>
      </SearchProvider>
    </AuthProvider>
  );
}

export default App;
