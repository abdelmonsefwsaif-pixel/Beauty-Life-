
import React from 'react';
import { Globe, User, ShoppingCart, Search, Menu } from 'lucide-react';
import { ViewType, Language } from '../types';
import { TRANSLATIONS, NAV_ITEMS } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setView: (view: ViewType) => void;
  lang: Language;
  setLang: (lang: Language) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setView, lang, setLang }) => {
  const t = TRANSLATIONS[lang];
  const isRtl = lang === 'ar';

  return (
    <div className={`min-h-screen flex flex-col ${isRtl ? 'rtl' : 'ltr'}`} dir={isRtl ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="sticky top-0 z-50 glass border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <h1 
              className="text-2xl font-bold tracking-tighter cursor-pointer text-indigo-600"
              onClick={() => setView('store')}
            >
              {t.storeName}
            </h1>
            <nav className="hidden md:flex items-center gap-6">
              {NAV_ITEMS.map((item) => (
                <button
                  key={item.key}
                  onClick={() => setView(item.key as ViewType)}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors hover:text-indigo-600 ${
                    activeView === item.key ? 'text-indigo-600' : 'text-slate-600'
                  }`}
                >
                  {item.icon}
                  {lang === 'en' ? item.labelEn : item.labelAr}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden lg:flex relative items-center">
              <input 
                type="text" 
                placeholder={t.search}
                className="pl-10 pr-4 py-2 bg-white border border-gray-200 rounded-full text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <Search className="absolute left-3 text-gray-400" size={16} />
            </div>

            <button 
              onClick={() => setLang(lang === 'en' ? 'ar' : 'en')}
              className="p-2 hover:bg-gray-100 rounded-full transition-colors flex items-center gap-1 text-sm font-medium"
            >
              <Globe size={18} />
              <span className="uppercase">{lang}</span>
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors relative">
              <ShoppingCart size={20} />
              <span className="absolute -top-1 -right-1 bg-indigo-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">2</span>
            </button>

            <button className="p-2 hover:bg-gray-100 rounded-full transition-colors">
              <User size={20} />
            </button>
            
            <button className="md:hidden p-2 hover:bg-gray-100 rounded-full transition-colors">
              <Menu size={20} />
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">{t.storeName}</h3>
            <p className="text-slate-400 text-sm">{t.tagline}</p>
          </div>
          <div>
            <h4 className="font-bold mb-4">{t.categories}</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>Menswear</li>
              <li>Womenswear</li>
              <li>Accessories</li>
              <li>Digital Design</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Customer Care</h4>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>Shipping & Returns</li>
              <li>Size Guide</li>
              <li>Terms of Service</li>
              <li>Privacy Policy</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold mb-4">Newsletter</h4>
            <div className="flex gap-2">
              <input 
                type="email" 
                placeholder="Email address" 
                className="bg-slate-800 border-none rounded px-3 py-2 text-sm w-full"
              />
              <button className="bg-indigo-600 px-4 py-2 rounded text-sm font-bold">Join</button>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-4 mt-12 pt-8 border-t border-slate-800 text-center text-slate-500 text-sm">
          &copy; 2024 {t.storeName}. All rights reserved. Built with Gemini AI.
        </div>
      </footer>
    </div>
  );
};

export default Layout;
