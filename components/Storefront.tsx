
import React, { useState } from 'react';
import { Star, ArrowRight, Zap, Download } from 'lucide-react';
import { MOCK_PRODUCTS, TRANSLATIONS } from '../constants';
import { Language, Product } from '../types';

const Storefront: React.FC<{ lang: Language }> = ({ lang }) => {
  const t = TRANSLATIONS[lang];
  const [filter, setFilter] = useState<'all' | 'physical' | 'digital'>('all');

  const products = filter === 'all' 
    ? MOCK_PRODUCTS 
    : MOCK_PRODUCTS.filter(p => p.type === filter);

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative h-[400px] rounded-3xl overflow-hidden bg-slate-900 flex items-center px-12 text-white">
        <img 
          src="https://picsum.photos/seed/fashion-hero/1200/600" 
          alt="Hero" 
          className="absolute inset-0 w-full h-full object-cover opacity-50"
        />
        <div className="relative z-10 max-w-2xl space-y-6">
          <span className="bg-indigo-600 text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full">New Collection</span>
          <h2 className="text-5xl md:text-6xl font-bold leading-tight">
            {lang === 'en' ? 'Redefining Luxury Fashion' : 'إعادة تعريف الأزياء الفاخرة'}
          </h2>
          <p className="text-slate-300 text-lg">
            {t.tagline}
          </p>
          <button className="bg-white text-slate-900 px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-gray-100 transition-transform hover:scale-105">
            {t.buyNow} <ArrowRight size={18} />
          </button>
        </div>
      </section>

      {/* Categories & Filters */}
      <section>
        <div className="flex justify-between items-end mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-2">{t.featuredProducts}</h3>
            <p className="text-slate-500">Curated styles for the discerning individual.</p>
          </div>
          <div className="flex gap-2">
            {(['all', 'physical', 'digital'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  filter === f ? 'bg-indigo-600 text-white' : 'bg-gray-100 text-slate-600 hover:bg-gray-200'
                }`}
              >
                {t[f as keyof typeof t]}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <div key={product.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-gray-100 mb-4">
                <img 
                  src={product.image} 
                  alt={product.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <button className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur py-3 rounded-xl font-bold text-sm opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all">
                  {t.addToCart}
                </button>
                {product.type === 'digital' && (
                  <div className="absolute top-4 right-4 bg-indigo-600 text-white p-2 rounded-lg">
                    <Download size={16} />
                  </div>
                )}
                {product.stock < 10 && product.stock > 0 && (
                  <div className="absolute top-4 left-4 bg-orange-500 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">
                    Low Stock
                  </div>
                )}
              </div>
              <div className="space-y-1">
                <div className="flex justify-between items-start">
                  <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{product.category}</p>
                  <div className="flex items-center gap-1 text-xs font-bold text-amber-500">
                    <Star size={12} fill="currentColor" />
                    {product.rating}
                  </div>
                </div>
                <h4 className="font-bold text-slate-800">{lang === 'en' ? product.name : product.nameAr}</h4>
                <p className="text-indigo-600 font-bold">${product.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Digital Services Banner */}
      <section className="bg-indigo-50 rounded-3xl p-12 flex flex-col md:flex-row items-center gap-12">
        <div className="flex-1 space-y-6">
          <div className="inline-flex items-center gap-2 bg-indigo-100 text-indigo-700 px-3 py-1 rounded-full text-xs font-bold">
            <Zap size={14} /> AI-Powered Services
          </div>
          <h3 className="text-3xl font-bold">{t.digitalServices}</h3>
          <p className="text-slate-600 leading-relaxed">
            Expand your brand with our bespoke digital design services. From UI/UX systems for fashion retailers 
            to AI-driven trend analysis, we bridge the gap between clothing and technology.
          </p>
          <button className="bg-indigo-600 text-white px-8 py-3 rounded-full font-bold hover:bg-indigo-700 transition-colors">
            Explore Services
          </button>
        </div>
        <div className="flex-1">
          <img 
            src="https://picsum.photos/seed/tech/600/400" 
            alt="Digital Services" 
            className="rounded-2xl shadow-2xl"
          />
        </div>
      </section>
    </div>
  );
};

export default Storefront;
