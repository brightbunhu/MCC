import React, { useState } from 'react';
import { FiShoppingBag, FiInfo } from 'react-icons/fi';
import { useCMSStore } from '../../store/useCMSStore';
import { useCartStore } from '../../store/useCartStore';
import PageTransition from '../../components/PageTransition';

const Merchandise = () => {
  const products = useCMSStore((state) => state.merchandise);
  const addToCart = useCartStore((state) => state.addToCart);

  const [activeTab, setActiveTab] = useState('All');
  const [selectedSizes, setSelectedSizes] = useState({}); // mapping: {productId: sizeString}

  const tabs = ['All', 'T-Shirts', 'Hoodies', 'Caps', 'Mugs'];

  const filteredProducts = products.filter((prod) => {
    return activeTab === 'All' ? true : prod.category === activeTab;
  });

  const handleSelectSize = (productId, size) => {
    setSelectedSizes({ ...selectedSizes, [productId]: size });
  };

  const handleAddToCart = (product) => {
    // If multiple sizes exist and none is selected, select the first size by default
    const chosenSize = selectedSizes[product.id] || product.sizes[0];
    addToCart(product, chosenSize);
  };

  return (
    <PageTransition>
      {/* Header banner */}
      <section className="relative py-16 bg-navy-950 border-b border-white/5">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=1440&q=80')] bg-cover bg-center opacity-10" />
        <div className="relative max-w-4xl mx-auto px-4 text-center space-y-4">
          <span className="text-xs text-primary font-bold uppercase tracking-widest">Support Shop</span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-white">MCC Merchandise</h1>
          <p className="text-slate-400 text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Support our sacred music recording sessions by purchasing high-quality MCC branded gear.
          </p>
        </div>
      </section>

      {/* Product Catalog */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Category Filter tabs */}
        <div className="flex justify-center bg-white/5 p-2 rounded-2xl border border-white/5 max-w-lg mx-auto overflow-x-auto no-scrollbar">
          <div className="flex space-x-1">
            {tabs.map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-all flex-shrink-0 ${
                  activeTab === tab
                    ? 'bg-primary text-navy-900 glow-primary'
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {tab === 'All' ? 'All Products' : tab}
              </button>
            ))}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="text-center py-20 bg-white/5 rounded-3xl border border-white/5">
            <FiShoppingBag className="mx-auto text-slate-600 text-5xl mb-4" />
            <p className="text-slate-400 font-bold">No products in stock</p>
            <p className="text-xs text-slate-500 mt-1">Please explore our other collections or check back soon.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {filteredProducts.map((prod) => {
              const activeSize = selectedSizes[prod.id] || prod.sizes[0];
              return (
                <div 
                  key={prod.id}
                  className="group bg-navy-950 border border-white/5 rounded-3xl overflow-hidden hover:border-primary/20 transition-all duration-300 flex flex-col justify-between shadow-lg"
                >
                  
                  {/* Photo container */}
                  <div className="aspect-square relative overflow-hidden bg-navy-900">
                    <img 
                      src={prod.image} 
                      alt={prod.name} 
                      className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-500"
                    />
                    
                    {/* Stock Alert Badge */}
                    {prod.stock <= 5 && (
                      <span className="absolute top-4 right-4 bg-red-500/90 text-white font-bold text-[9px] uppercase tracking-wider px-2 py-0.5 rounded">
                        Low Stock ({prod.stock})
                      </span>
                    )}
                  </div>

                  {/* Description Details */}
                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="text-sm font-bold text-white group-hover:text-primary transition-colors leading-snug line-clamp-2">
                          {prod.name}
                        </h3>
                        <span className="text-sm font-extrabold text-primary flex-shrink-0 ml-2">
                          ${prod.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 leading-relaxed line-clamp-3">
                        {prod.description}
                      </p>
                    </div>

                    {/* Sizing selection pills */}
                    {prod.sizes && prod.sizes.length > 0 && prod.sizes[0] !== 'One Size' && prod.sizes[0] !== 'Standard' && (
                      <div className="space-y-1.5">
                        <span className="text-[10px] text-slate-500 font-bold block">Select Size:</span>
                        <div className="flex gap-1.5">
                          {prod.sizes.map((sz) => (
                            <button
                              key={sz}
                              onClick={() => handleSelectSize(prod.id, sz)}
                              className={`w-7 h-7 rounded-lg text-[10px] font-bold transition-all border flex items-center justify-center ${
                                activeSize === sz
                                  ? 'bg-primary border-primary text-navy-900 font-extrabold'
                                  : 'bg-navy-900 border-slate-700 text-slate-400 hover:text-white'
                              }`}
                            >
                              {sz}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Action trigger */}
                    <button
                      onClick={() => handleAddToCart(prod)}
                      className="w-full py-2.5 bg-navy-800 border border-slate-700 text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider group-hover:bg-primary group-hover:text-navy-900 group-hover:border-primary flex items-center justify-center space-x-1.5 transition-all duration-300"
                    >
                      <FiShoppingBag />
                      <span>Add to Cart</span>
                    </button>
                  </div>

                </div>
              );
            })}
          </div>
        )}

        {/* E-Commerce Prepared Notice */}
        <div className="p-6 rounded-2xl border border-white/5 bg-white/5 text-slate-400 text-xs flex gap-3 max-w-3xl">
          <FiInfo className="text-primary text-xl flex-shrink-0 mt-0.5" />
          <div className="space-y-1">
            <span className="font-bold text-white block">Phase 2 E-Commerce architecture ready:</span>
            <p className="leading-relaxed">
              Products catalogue and shopping cart arrays are linked to Zustand. In the upcoming MERN Stack phase, these triggers will connect to an Express server backed by PostgreSQL with Ecocash & Paynow payment gateway APIs.
            </p>
          </div>
        </div>
      </section>
    </PageTransition>
  );
};

export default Merchandise;
