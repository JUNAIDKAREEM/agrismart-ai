
import React, { useState } from 'react';
import { SoilType, Season, Recommendation } from '../types';
import { getCropRecommendation } from '../services/geminiService';
import { useLanguage } from '../contexts/LanguageContext';

interface Props {
  onBack: () => void;
}

const CropRecommendation: React.FC<Props> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [location, setLocation] = useState('');
  const [soil, setSoil] = useState<SoilType>(SoilType.LOAMY);
  const [season, setSeason] = useState<Season>(Season.SUMMER);
  const [loading, setLoading] = useState(false);
  const [recommendations, setRecommendations] = useState<Recommendation[] | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!location) return;

    setLoading(true);
    setError(null);
    try {
      const data = await getCropRecommendation(location, soil, season, language);
      setRecommendations(data);
    } catch (err) {
      console.error(err);
      setError('Failed to fetch recommendations. Please try again.');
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

      <div className="bg-white rounded-[2rem] shadow-xl border border-stone-100 p-8 md:p-10">
        <h2 className="text-3xl font-black text-stone-900 mb-8">{t('cropRec')}</h2>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('district')}</label>
            <input
              type="text"
              required
              placeholder="e.g. Pune, Maharashtra"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('soilType')}</label>
              <select
                value={soil}
                onChange={(e) => setSoil(e.target.value as SoilType)}
                className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-pointer"
              >
                {Object.values(SoilType).map(t => <option key={t} value={t}>{t}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('season')}</label>
              <select
                value={season}
                onChange={(e) => setSeason(e.target.value as Season)}
                className="w-full px-5 py-4 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all cursor-pointer"
              >
                {Object.values(Season).map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 px-8 rounded-2xl shadow-xl transition-all active:scale-[0.98] disabled:opacity-50 text-lg"
          >
            {loading ? t('analyzingAI') : t('getRecs')}
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 bg-red-50 text-red-700 rounded-2xl border border-red-100 font-bold animate-shake">
          {error}
        </div>
      )}

      {recommendations && (
        <div className="space-y-6 animate-in slide-in-from-bottom duration-500">
          <h3 className="text-xl font-black text-stone-800 px-2">{t('cropRec')} - {location}</h3>
          <div className="grid gap-6">
            {recommendations.map((rec, i) => (
              <div key={i} className="bg-white p-8 rounded-[2rem] border border-stone-100 shadow-xl hover:shadow-2xl transition-all">
                <div className="flex justify-between items-start mb-6 gap-4">
                  <h4 className="text-3xl font-black text-emerald-800">{rec.cropName}</h4>
                  <span className="bg-emerald-100 text-emerald-800 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full shadow-inner">
                    {rec.profitPotential}
                  </span>
                </div>
                <p className="text-stone-600 leading-relaxed mb-6 text-lg">{rec.explanation}</p>
                <div className="flex flex-wrap gap-3">
                  {rec.requirements.map((req, j) => (
                    <span key={j} className="bg-stone-50 text-stone-500 text-xs font-bold px-4 py-2 rounded-xl border border-stone-100">
                      {req}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CropRecommendation;
