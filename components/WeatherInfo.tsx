
import React, { useState } from 'react';
import { getWeatherData } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
  onBack: () => void;
}

const WeatherInfo: React.FC<Props> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [city, setCity] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ text: string; sources: any[] } | null>(null);

  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city) return;
    setLoading(true);
    try {
      const data = await getWeatherData(city, language);
      setResult(data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <button onClick={onBack} className="flex items-center gap-2 text-stone-500 hover:text-emerald-600 font-bold group">
        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
        {t('backToDashboard')}
      </button>

      <div className="bg-white rounded-[2rem] shadow-xl border border-stone-100 p-8">
        <h2 className="text-3xl font-black text-stone-900 mb-8">{t('weatherInsights')}</h2>
        
        <form onSubmit={handleSearch} className="flex gap-3">
          <input
            type="text"
            required
            placeholder={t('enterCity')}
            value={city}
            onChange={(e) => setCity(e.target.value)}
            className="flex-1 px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-emerald-600 hover:bg-emerald-700 text-white font-black px-8 rounded-2xl shadow-xl transition-all active:scale-95 disabled:opacity-50"
          >
            {loading ? '...' : t('checkWeather')}
          </button>
        </form>
      </div>

      {result && (
        <div className="bg-white p-10 rounded-[2.5rem] border border-stone-100 shadow-2xl animate-in slide-in-from-bottom duration-500">
          <div className="flex items-center gap-4 mb-8">
            <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl shadow-sm">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 15a4 4 0 004 4h9a5 5 0 10-.1-9.999 5.002 5.002 0 10-9.78 2.096A4.001 4.001 0 003 15z" /></svg>
            </div>
            <h3 className="text-2xl font-black text-stone-900">{t('weatherInsights')} - {city}</h3>
          </div>
          
          <div className="prose prose-stone max-w-none mb-10 text-stone-600 leading-relaxed text-lg whitespace-pre-wrap">
            {result.text}
          </div>

          {result.sources.length > 0 && (
            <div className="border-t pt-6">
              <p className="text-[10px] font-black text-stone-400 uppercase tracking-[0.2em] mb-4">{t('verifiedSources')}</p>
              <div className="flex flex-wrap gap-3">
                {result.sources.map((src: any, i: number) => (
                  <a key={i} href={src.web?.uri} target="_blank" rel="noopener noreferrer" className="text-xs font-black text-emerald-600 hover:bg-emerald-50 px-4 py-2 rounded-xl border border-emerald-100 transition-all">
                    {src.web?.title || 'Weather Source'}
                  </a>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default WeatherInfo;
