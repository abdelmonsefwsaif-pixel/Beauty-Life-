
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Storefront from './components/Storefront';
import AdminDashboard from './components/AdminDashboard';
import Architecture from './components/Architecture';
import { ViewType, Language } from './types';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('store');
  const [lang, setLang] = useState<Language>('en');

  // Handle RTL direction on body
  useEffect(() => {
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
  }, [lang]);

  const renderContent = () => {
    switch (activeView) {
      case 'store':
        return <Storefront lang={lang} />;
      case 'admin':
        return <AdminDashboard lang={lang} />;
      case 'architecture':
        return <Architecture lang={lang} />;
      default:
        return <Storefront lang={lang} />;
    }
  };

  return (
    <Layout 
      activeView={activeView} 
      setView={setActiveView} 
      lang={lang} 
      setLang={setLang}
    >
      {renderContent()}
    </Layout>
  );
};

export default App;
