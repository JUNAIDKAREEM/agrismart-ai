
import React, { useState, useEffect } from 'react';
import { getMarketPrices } from '../services/geminiService';
import { MOCK_PRICES } from '../constants';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
  onBack: () => void;
}

const MarketPrices: React.FC<Props> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [region, setRegion] = useState('India');
  const [loading, setLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<{ text: string; sources: any[] } | null>(null);

  const fetchPrices = async () => {
    setLoading(true);
    try {
      const data = await getMarketPrices(region, language);
      setAiResponse(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPrices();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-stone-500 hover:text-emerald-600 font-bold group">
        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        {t('backToDashboard')}
      </button>

      <div className="bg-white rounded-[2rem] shadow-xl border border-stone-100 p-8">
        <div className="flex justify-between items-center mb-10">
          <h2 className="text-3xl font-black text-stone-900">{t('marketPrices')}</h2>
          <button 
            onClick={fetchPrices}
            disabled={loading}
            className="bg-stone-50 hover:bg-stone-100 px-6 py-3 rounded-2xl text-emerald-600 font-black flex items-center gap-3 transition-all active:scale-95 border border-stone-100 shadow-sm"
          >
            <svg className={`w-5 h-5 ${loading ? 'animate-spin' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
            {t('refresh')}
          </button>
        </div>

        <div className="grid gap-4">
          {MOCK_PRICES.map((item, i) => (
            <div key={i} className="flex justify-between items-center p-6 bg-stone-50 rounded-2xl border border-stone-100 hover:shadow-md transition-all">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-stone-100">
                  {item.crop === 'Rice' && '🌾'}
                  {item.crop === 'Wheat' && '🍞'}
                  {item.crop === 'Maize' && '🌽'}
                  {item.crop === 'Cotton' && '☁️'}
                  {item.crop === 'Tomato' && '🍅'}
                </div>
                <div>
                  <h4 className="font-black text-stone-800 text-lg">{item.crop}</h4>
                  <p className="text-stone-400 text-xs font-bold uppercase tracking-widest">{item.unit}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-black text-stone-900 text-xl">{item.price}</p>
                <p className={`text-sm font-black mt-1 px-3 py-1 rounded-lg inline-block ${item.trend === 'up' ? 'bg-green-100 text-green-700' : item.trend === 'down' ? 'bg-red-100 text-red-700' : 'bg-stone-200 text-stone-600'}`}>
                  {item.change}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-2xl">
        <h3 className="text-xl font-black text-stone-900 mb-8 flex items-center gap-4">
          <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl shadow-sm">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
          </div>
          {t('aiMarketAnalysis')}
        </h3>
        {loading ? (
          <div className="flex flex-col items-center py-16 animate-pulse">
            <div className="w-12 h-12 border-4 border-emerald-600 border-t-transparent rounded-full animate-spin"></div>
            <p className="mt-6 text-stone-500 font-bold uppercase tracking-widest text-xs">{t('searchingWeb')}</p>
          </div>
        ) : aiResponse ? (
          <div className="animate-in fade-in duration-700">
            <div className="prose prose-stone max-w-none text-stone-600 leading-relaxed text-lg mb-8 whitespace-pre-wrap">
              {aiResponse.text}
            </div>
            {aiResponse.sources.length > 0 && (
              <div className="pt-8 border-t border-stone-100">
                <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-4">Verified Market Sources</p>
                <div className="flex flex-wrap gap-3">
                  {aiResponse.sources.map((src: any, i: number) => (
                    <a key={i} href={src.web?.uri} target="_blank" rel="noopener noreferrer" className="text-xs font-black bg-stone-50 text-emerald-700 px-4 py-2 rounded-xl border border-stone-100 hover:bg-emerald-50 transition-all">
                      {src.web?.title || 'Market Source'}
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default MarketPrices;
