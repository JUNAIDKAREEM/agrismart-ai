
import React, { useState, useEffect } from 'react';
import { ViewState } from './types';
import LandingPage from './components/LandingPage';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import Dashboard from './components/Dashboard';
import CropRecommendation from './components/CropRecommendation';
import DiseaseDetection from './components/DiseaseDetection';
import WeatherInfo from './components/WeatherInfo';
import MarketPrices from './components/MarketPrices';
import { LanguageProvider, useLanguage } from './contexts/LanguageContext';
import { Language } from './translations';

const AppContent: React.FC = () => {
  const [user, setUser] = useState<any>(null);
  const [currentView, setCurrentView] = useState<ViewState>('landing');
  const [isInitialLoad, setIsInitialLoad] = useState(true);
  const { language, setLanguage, t } = useLanguage();

  useEffect(() => {
    const savedUser = localStorage.getItem('agrismart_user');
    if (savedUser) {
      const parsedUser = JSON.parse(savedUser);
      setUser(parsedUser);
      setCurrentView('dashboard');
    }
    setIsInitialLoad(false);
  }, []);

  const handleLogin = (userData: any) => {
    setUser(userData);
    localStorage.setItem('agrismart_user', JSON.stringify(userData));
    setCurrentView('dashboard');
  };

  const handleLogout = () => {
    localStorage.removeItem('agrismart_user');
    setUser(null);
    setCurrentView('landing');
  };

  const renderView = () => {
    if (isInitialLoad) return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );

    switch (currentView) {
      case 'landing':
        return <LandingPage onNavigate={setCurrentView} />;
      case 'login':
        return <LoginPage onLogin={handleLogin} onNavigate={setCurrentView} />;
      case 'register':
        return <RegisterPage onRegister={handleLogin} onNavigate={setCurrentView} />;
      case 'dashboard':
        return user ? <Dashboard onViewChange={setCurrentView} /> : <LandingPage onNavigate={setCurrentView} />;
      case 'crop-rec':
        return user ? <CropRecommendation onBack={() => setCurrentView('dashboard')} /> : <LandingPage onNavigate={setCurrentView} />;
      case 'disease-det':
        return user ? <DiseaseDetection onBack={() => setCurrentView('dashboard')} /> : <LandingPage onNavigate={setCurrentView} />;
      case 'weather':
        return user ? <WeatherInfo onBack={() => setCurrentView('dashboard')} /> : <LandingPage onNavigate={setCurrentView} />;
      case 'market':
        return user ? <MarketPrices onBack={() => setCurrentView('dashboard')} /> : <LandingPage onNavigate={setCurrentView} />;
      default:
        return <LandingPage onNavigate={setCurrentView} />;
    }
  };

  const isPublicView = ['landing', 'login', 'register'].includes(currentView);

  return (
    <div className="min-h-screen flex flex-col bg-stone-50">
      <header className={`${isPublicView ? 'bg-white' : 'bg-emerald-700 text-white'} p-4 shadow-md sticky top-0 z-50 transition-colors`}>
        <div className="max-w-4xl mx-auto flex justify-between items-center gap-4">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => setCurrentView(user ? 'dashboard' : 'landing')}>
            <div className={`${isPublicView ? 'bg-emerald-600 text-white' : 'bg-white text-emerald-700'} p-1.5 rounded-lg shadow-sm`}>
              <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
            </div>
            <h1 className="text-lg font-black tracking-tight">{t('appTitle')}</h1>
          </div>
          
          <div className="flex items-center gap-2 md:gap-4">
            <select 
              value={language}
              onChange={(e) => setLanguage(e.target.value as Language)}
              className={`text-xs font-bold py-2 px-3 rounded-xl outline-none focus:ring-2 focus:ring-emerald-400 transition-all cursor-pointer ${isPublicView ? 'bg-stone-100 border border-stone-200 text-stone-700' : 'bg-emerald-600 border border-emerald-500 text-white'}`}
            >
              <option value="en">English</option>
              <option value="te">తెలుగు (Telugu)</option>
              <option value="hi">हिन्दी (Hindi)</option>
              <option value="mr">मराठी (Marathi)</option>
              <option value="ur">اردو (Urdu)</option>
            </select>

            {!isPublicView && (
              <>
                <nav className="hidden md:flex gap-4 items-center">
                  <button onClick={() => setCurrentView('dashboard')} className="hover:text-emerald-200 transition text-xs font-black uppercase tracking-wider">{t('home')}</button>
                  <button onClick={() => setCurrentView('market')} className="hover:text-emerald-200 transition text-xs font-black uppercase tracking-wider">{t('market')}</button>
                  <button 
                    onClick={handleLogout}
                    className="bg-white/10 hover:bg-white/20 px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest border border-white/20 transition-all active:scale-95"
                  >
                    {t('logout')}
                  </button>
                </nav>
                <div className="md:hidden">
                  <button onClick={handleLogout} className="text-[10px] font-black uppercase tracking-widest bg-emerald-600 px-3 py-2 rounded-xl border border-emerald-500 active:scale-95">{t('logout')}</button>
                </div>
              </>
            )}

            {isPublicView && currentView === 'landing' && (
              <div className="hidden sm:flex gap-2">
                <button onClick={() => setCurrentView('login')} className="text-xs font-black uppercase tracking-widest px-4 py-2 text-stone-600 hover:text-emerald-600 transition">{t('signIn')}</button>
                <button onClick={() => setCurrentView('register')} className="text-xs font-black uppercase tracking-widest px-4 py-2 bg-emerald-600 text-white rounded-xl shadow-lg shadow-emerald-200 active:scale-95 transition-all">{t('register')}</button>
              </div>
            )}
          </div>
        </div>
      </header>

      <main className={`flex-1 w-full ${isPublicView ? '' : 'max-w-4xl mx-auto p-4 md:p-6 pb-24'}`}>
        {renderView()}
      </main>

      {!isPublicView && (
        <footer className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t p-3 flex justify-around items-center glass z-[60]">
          <button onClick={() => setCurrentView('dashboard')} className={`flex flex-col items-center gap-1 ${currentView === 'dashboard' ? 'text-emerald-600' : 'text-stone-400'}`}>
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
            <span className="text-[10px] font-black uppercase tracking-widest">{t('home')}</span>
          </button>
          <button onClick={() => setCurrentView('market')} className={`flex flex-col items-center gap-1 ${currentView === 'market' ? 'text-emerald-600' : 'text-stone-400'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
            <span className="text-[10px] font-black uppercase tracking-widest">{t('market')}</span>
          </button>
          <button onClick={() => setCurrentView('weather')} className={`flex flex-col items-center gap-1 ${currentView === 'weather' ? 'text-emerald-600' : 'text-stone-400'}`}>
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
            <span className="text-[10px] font-black uppercase tracking-widest">{t('weather')}</span>
          </button>
        </footer>
      )}
    </div>
  );
};

const App: React.FC = () => (
  <LanguageProvider>
    <AppContent />
  </LanguageProvider>
);

export default App;
