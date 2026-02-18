
import React, { useState, useRef, useEffect, useCallback } from 'react';
import { analyzePlantDisease } from '../services/geminiService';
import { DiseaseAnalysis } from '../types';
import { useLanguage } from '../contexts/LanguageContext';
// Import Icons to resolve the "Cannot find name 'Icons'" error
import { Icons } from '../constants';

interface Props {
  onBack: () => void;
}

const DiseaseDetection: React.FC<Props> = ({ onBack }) => {
  const { t, language } = useLanguage();
  const [image, setImage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<DiseaseAnalysis | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = useCallback((file: File) => {
    const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
    if (!validTypes.includes(file.type)) {
      setError('Invalid file type. Please upload a PNG or JPG image.');
      setSuccessMsg(null);
      return;
    }
    setError(null);
    setSuccessMsg(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      setImage(reader.result as string);
      setResult(null);
      setSuccessMsg('Image ready for analysis!');
    };
    reader.readAsDataURL(file);
  }, []);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) processFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) processFile(file);
  };

  const handlePaste = useCallback((e: ClipboardEvent) => {
    const items = e.clipboardData?.items;
    if (!items) return;
    for (let i = 0; i < items.length; i++) {
      if (items[i].type.indexOf('image') !== -1) {
        const file = items[i].getAsFile();
        if (file) {
          processFile(file);
          break;
        }
      }
    }
  }, [processFile]);

  useEffect(() => {
    window.addEventListener('paste', handlePaste);
    return () => window.removeEventListener('paste', handlePaste);
  }, [handlePaste]);

  const handleAnalyze = async () => {
    if (!image) return;
    setLoading(true);
    setError(null);
    setSuccessMsg(null);
    try {
      const data = await analyzePlantDisease(image, language);
      setResult(data);
    } catch (err) {
      console.error(err);
      setError('Diagnosis failed. Please ensure the image shows clear leaf symptoms.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setImage(null);
    setResult(null);
    setError(null);
    setSuccessMsg(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <div className="space-y-6 max-w-3xl mx-auto animate-in fade-in slide-in-from-top-4 duration-700">
      <button 
        onClick={onBack} 
        className="flex items-center gap-2 text-stone-500 hover:text-emerald-600 transition-all font-bold group"
      >
        <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1 rtl:group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
        </svg>
        {t('backToHub')}
      </button>

      <div className="bg-white rounded-[2.5rem] shadow-2xl border border-stone-100 overflow-hidden">
        <div className="p-8 md:p-14">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <span className="bg-emerald-100 text-emerald-700 text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-[0.2em]">AI Diagnostics</span>
              <h2 className="text-4xl font-black text-stone-900 mt-3">{t('diseaseDet')}</h2>
            </div>
          </div>

          <div 
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={() => !image && fileInputRef.current?.click()}
            className={`
              relative border-4 border-dashed rounded-[2.5rem] aspect-video flex flex-col items-center justify-center cursor-pointer transition-all duration-500 overflow-hidden
              ${isDragging ? 'border-emerald-500 bg-emerald-50 scale-[0.98] shadow-inner' : 'border-stone-100 bg-stone-50/30 hover:bg-white hover:border-emerald-300 hover:shadow-2xl'}
              ${image ? 'border-none shadow-2xl scale-100' : 'p-10'}
            `}
          >
            {image ? (
              <div className="relative w-full h-full group">
                <img src={image} className="w-full h-full object-cover rounded-[2rem]" alt="Preview" />
                <div className="absolute inset-0 bg-stone-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-center rounded-[2rem]">
                  <button onClick={(e) => { e.stopPropagation(); reset(); }} className="bg-white text-red-600 px-8 py-4 rounded-2xl font-black shadow-2xl hover:bg-red-50 hover:scale-105 transition-all">
                    Clear & Replace
                  </button>
                </div>
              </div>
            ) : (
              <>
                <div className={`p-6 rounded-3xl mb-6 transition-all duration-500 ${isDragging ? 'bg-emerald-500 text-white rotate-12 scale-125' : 'bg-white text-emerald-600 shadow-xl'}`}>
                  <svg className="w-12 h-12" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
                </div>
                <h3 className="text-xl font-black text-stone-800 text-center px-6 leading-tight">{t('dragDrop')}</h3>
                <p className="text-stone-400 text-sm mt-2 font-bold uppercase tracking-widest">{t('supports')}</p>
              </>
            )}
            <input type="file" accept=".png, .jpg, .jpeg" ref={fileInputRef} onChange={handleFileChange} className="hidden" />
          </div>

          {image && !result && (
            <button
              onClick={handleAnalyze}
              disabled={loading}
              className="mt-10 w-full bg-emerald-600 hover:bg-emerald-700 text-white font-black py-5 px-8 rounded-3xl shadow-[0_20px_50px_rgba(16,185,129,0.3)] transition-all active:scale-[0.98] disabled:opacity-50 flex items-center justify-center gap-4 text-xl"
            >
              {loading ? (
                <>
                  <div className="w-6 h-6 border-3 border-white border-t-transparent rounded-full animate-spin"></div>
                  {t('analyzingAI')}
                </>
              ) : t('analyzeHealth')}
            </button>
          )}
        </div>
      </div>

      {result && (
        <div className="bg-white rounded-[3rem] border border-stone-100 shadow-2xl overflow-hidden animate-in zoom-in-95 duration-700">
          <div className="bg-gradient-to-br from-emerald-600 to-emerald-800 p-12 text-white">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
              <div>
                <p className="text-emerald-100 text-[10px] font-black uppercase tracking-[0.3em] mb-3 opacity-80">AI Diagnosis Confirmed</p>
                <h3 className="text-5xl font-black leading-tight tracking-tighter">{result.name}</h3>
              </div>
              <div className="bg-white/10 backdrop-blur-xl rounded-[2.5rem] p-10 text-center min-w-[160px] border border-white/20">
                <p className="text-[10px] font-black uppercase opacity-60 mb-2 tracking-widest">{t('confidence')}</p>
                <p className="text-6xl font-black tabular-nums">
                  {/* Convert decimal (0-1) to percentage (0-100) */}
                  {Math.round(result.confidence * 100)}%
                </p>
              </div>
            </div>
          </div>
          
          <div className="p-10 md:p-16 space-y-12">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-emerald-800 font-black uppercase tracking-widest text-xs">
                  <div className="p-3 bg-emerald-100 rounded-2xl text-emerald-600 shadow-sm">
                    {/* Fixed missing Icons name reference */}
                    <Icons.Leaf />
                  </div>
                  {t('treatment')}
                </div>
                <div className="bg-stone-50 p-10 rounded-[2.5rem] text-stone-700 text-lg leading-relaxed border border-stone-100 shadow-sm">
                  {result.treatment}
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-3 text-amber-800 font-black uppercase tracking-widest text-xs">
                  <div className="p-3 bg-amber-100 rounded-2xl text-amber-600 shadow-sm">
                    {/* Fixed missing Icons name reference */}
                    <Icons.Leaf />
                  </div>
                  {t('prevention')}
                </div>
                <div className="bg-stone-50 p-10 rounded-[2.5rem] text-stone-700 text-lg leading-relaxed border border-stone-100 shadow-sm">
                  {result.prevention}
                </div>
              </div>
            </div>

            <button 
              onClick={reset}
              className="w-full py-6 text-emerald-600 font-black hover:bg-emerald-50 rounded-[2.5rem] border-2 border-emerald-100 transition-all flex items-center justify-center gap-3 active:scale-95 group"
            >
              <svg className="w-6 h-6 transition-transform group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" /></svg>
              {t('scanNew')}
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DiseaseDetection;
