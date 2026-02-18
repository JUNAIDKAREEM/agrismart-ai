
import React, { useState } from 'react';
import { ViewState } from '../types';
import { useLanguage } from '../contexts/LanguageContext';

interface RegisterPageProps {
  onRegister: (userData: any) => void;
  onNavigate: (view: ViewState) => void;
}

const RegisterPage: React.FC<RegisterPageProps> = ({ onRegister, onNavigate }) => {
  const { t } = useLanguage();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const userData = { email, name: name || email.split('@')[0], token: 'mock-token-' + Date.now() };
    onRegister(userData);
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center px-6 py-12">
      <div className="bg-white p-10 md:p-14 rounded-[3rem] shadow-2xl border border-stone-100 max-w-md w-full animate-in zoom-in-95 duration-500">
        <div className="flex justify-center mb-10">
          <div className="bg-emerald-600 p-4 rounded-3xl shadow-xl shadow-emerald-200">
            <svg className="w-10 h-10 text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" /></svg>
          </div>
        </div>
        
        <h2 className="text-4xl font-black text-stone-900 text-center mb-3">{t('createAccount')}</h2>
        <p className="text-stone-400 text-center mb-10 font-bold uppercase tracking-widest text-[10px]">{t('tagline')}</p>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('fullName')}</label>
            <input 
              type="text" 
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-6 py-5 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-lg"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('email')}</label>
            <input 
              type="email" 
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-6 py-5 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-lg"
              placeholder="farmer@example.com"
            />
          </div>
          <div>
            <label className="block text-xs font-black text-stone-400 uppercase tracking-widest mb-2 px-1">{t('password')}</label>
            <input 
              type="password" 
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-6 py-5 bg-stone-50 border border-stone-100 rounded-2xl focus:ring-2 focus:ring-emerald-500 outline-none transition-all text-lg"
              placeholder="••••••••"
            />
          </div>
          
          <button 
            type="submit"
            className="w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-6 rounded-2xl shadow-2xl shadow-emerald-200 transition-all active:scale-[0.98] text-xl"
          >
            {t('register')}
          </button>
        </form>
        
        <div className="mt-10 text-center space-y-6">
          <p className="text-stone-500 font-bold text-sm">
            {t('alreadyAccount')} <button onClick={() => onNavigate('login')} className="text-emerald-600 font-black hover:underline">{t('signIn')}</button>
          </p>
          <button onClick={() => onNavigate('landing')} className="text-stone-400 text-xs font-black uppercase tracking-widest hover:text-emerald-600 transition-colors">{t('backToHome')}</button>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
