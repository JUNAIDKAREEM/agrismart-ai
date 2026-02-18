
import React from 'react';
import { ViewState } from '../types';
import { Icons } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface DashboardProps {
  onViewChange: (view: ViewState) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onViewChange }) => {
  const { t } = useLanguage();
  const savedUser = localStorage.getItem('agrismart_user');
  const user = savedUser ? JSON.parse(savedUser) : { name: 'Farmer' };

  const cards = [
    {
      id: 'crop-rec',
      title: t('cropRec'),
      desc: t('cropRecDesc'),
      icon: Icons.Sprout,
      color: 'bg-emerald-100 text-emerald-700',
    },
    {
      id: 'disease-det',
      title: t('diseaseDet'),
      desc: t('diseaseDetDesc'),
      icon: Icons.Leaf,
      color: 'bg-amber-100 text-amber-700',
    },
    {
      id: 'weather',
      title: t('weatherInsights'),
      desc: t('weatherInsightsDesc'),
      icon: Icons.Cloud,
      color: 'bg-blue-100 text-blue-700',
    },
    {
      id: 'market',
      title: t('marketPrices'),
      desc: t('marketPricesDesc'),
      icon: Icons.Chart,
      color: 'bg-purple-100 text-purple-700',
    }
  ];

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <section className="bg-emerald-50 rounded-[2rem] p-8 border border-emerald-100 relative overflow-hidden">
        <div className="relative z-10">
          <h2 className="text-3xl font-black text-emerald-900 mb-2 capitalize">{t('welcome')}, {user.name}!</h2>
          <p className="text-emerald-700 font-medium">{t('tagline')}</p>
        </div>
        <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
          <svg className="w-32 h-32" fill="currentColor" viewBox="0 0 20 20">
            <path d="M11 3a1 1 0 10-2 0v1a1 1 0 102 0V3zM15.657 5.757a1 1 0 00-1.414-1.414l-.707.707a1 1 0 001.414 1.414l.707-.707zM18 10a1 1 0 01-1 1h-1a1 1 0 110-2h1a1 1 0 011-1zM5.05 6.464A1 1 0 106.464 5.05l-.707-.707a1 1 0 00-1.414 1.414l.707.707zM5 10a1 1 0 01-1 1H3a1 1 0 110-2h1a1 1 0 011 1zM8 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM13 16v-1a1 1 0 112 0v1a1 1 0 11-2 0zM14.95 15.05a1 1 0 010-1.414l.707-.707a1 1 0 011.414 1.414l-.707.707a1 1 0 01-1.414 0zM6.464 14.95a1 1 0 01-1.414 0l-.707-.707a1 1 0 011.414-1.414l.707.707a1 1 0 010 1.414z" />
          </svg>
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {cards.map((card) => (
          <button
            key={card.id}
            onClick={() => onViewChange(card.id as ViewState)}
            className="flex flex-col items-start p-8 bg-white border border-stone-200 rounded-[2rem] shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all text-left group active:scale-[0.98]"
          >
            <div className={`p-4 rounded-2xl mb-6 ${card.color} group-hover:scale-110 transition-transform shadow-sm`}>
              <card.icon />
            </div>
            <h3 className="text-xl font-black text-stone-800 mb-2">{card.title}</h3>
            <p className="text-stone-500 text-sm leading-relaxed">{card.desc}</p>
          </button>
        ))}
      </div>

      <section className="bg-white rounded-[2rem] p-8 border border-stone-200">
        <h3 className="text-sm font-black text-stone-400 uppercase tracking-widest mb-6 px-1">{t('quickAdvice')}</h3>
        <div className="flex items-start gap-6 p-6 bg-lime-50 rounded-3xl border border-lime-100">
          <div className="p-3 bg-lime-200 rounded-2xl text-lime-700 shadow-sm flex-shrink-0">
            <Icons.Sprout />
          </div>
          <div>
            <p className="text-stone-800 font-black text-lg">{t('monsoonTipTitle')}</p>
            <p className="text-stone-600 text-sm mt-1 leading-relaxed">{t('monsoonTipDesc')}</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
