
import React from 'react';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface LandingPageProps {
  onNavigate: (view: ViewState) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onNavigate }) => {
  const { t } = useLanguage();
  return (
    <div className="min-h-screen bg-white">
      <section className="relative overflow-hidden bg-emerald-900 text-white py-20 px-6">
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none animate-float">
          <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
            <path fill="#FFFFFF" d="M44.7,-76.4C58.3,-69.2,70.1,-58.5,78.7,-45.6C87.3,-32.7,92.7,-17.6,91.8,-2.6C90.9,12.4,83.7,27.3,73.8,40.1C63.9,52.9,51.3,63.6,37.3,71C23.3,78.3,7.9,82.3,-7.4,81.3C-22.7,80.3,-37.9,74.3,-50.7,65.2C-63.5,56.1,-74,43.9,-79.8,29.9C-85.6,15.9,-86.7,0.1,-83.1,-14.3C-79.5,-28.7,-71.2,-41.7,-60.1,-50.2C-49,-58.7,-35.1,-62.7,-21.9,-70C-8.7,-77.3,3.8,-87.9,18.5,-87.3C33.2,-86.7,31.1,-83.6,44.7,-76.4Z" transform="translate(100 100)" />
          </svg>
        </div>
        
        <div className="max-w-4xl mx-auto relative z-10">
          <h2 className="text-5xl md:text-7xl font-black mb-6 leading-tight">
            {t('heroTitle').split(' Intelligent.')[0]} <br />
            <span className="text-emerald-400">Farming is Intelligent.</span>
          </h2>
          <p className="text-xl text-emerald-100/80 mb-10 max-w-2xl leading-relaxed">
            {t('heroDesc')}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4">
            <button 
              onClick={() => onNavigate('register')}
              className="px-10 py-5 bg-emerald-500 hover:bg-emerald-400 text-white font-black rounded-2xl shadow-xl transition-all active:scale-95 text-lg"
            >
              {t('getStarted')}
            </button>
            <button 
              onClick={() => onNavigate('login')}
              className="px-10 py-5 bg-white/10 hover:bg-white/20 text-white font-black rounded-2xl backdrop-blur-md border border-white/20 transition-all active:scale-95 text-lg"
            >
              {t('signIn')}
            </button>
          </div>
        </div>
      </section>

      <section className="py-24 px-6 max-w-4xl mx-auto">
        <h3 className="text-xs font-black text-emerald-600 uppercase tracking-widest mb-4">{t('features')}</h3>
        <h4 className="text-3xl font-black text-stone-900 mb-12">Designed for the modern field.</h4>
        
        <div className="grid md:grid-cols-2 gap-8">
          {[
            { title: t('cropRec'), icon: "🌱", desc: t('cropRecDesc') },
            { title: t('diseaseDet'), icon: "🔍", desc: t('diseaseDetDesc') },
            { title: t('weatherInsights'), icon: "⚡", desc: t('weatherInsightsDesc') },
            { title: t('marketPrices'), icon: "📈", desc: t('marketPricesDesc') },
            { title: t('aiAdvisor'), icon: "🧠", desc: "24/7 agricultural expert to answer your complex farming questions." }
          ].map((feat, idx) => (
            <div key={idx} className="p-8 bg-stone-50 rounded-3xl border border-stone-100 hover:shadow-lg transition-shadow">
              <div className="text-4xl mb-4">{feat.icon}</div>
              <h5 className="text-xl font-black text-stone-800 mb-2">{feat.title}</h5>
              <p className="text-stone-500 leading-relaxed">{feat.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="bg-stone-50 py-12 px-6 border-t">
        <div className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-stone-400 text-sm font-medium">© 2024 AgriSmart AI. Empowering rural innovation.</p>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
