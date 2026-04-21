import { useState, useEffect, useRef } from 'react';
import { VirtualKeyboard } from '../VirtualKeyboard';

interface Question2Props {
  onSave: (data: unknown, observations: string) => void;
  savedData?: unknown;
  savedObservations: string;
}

export function Question2({ onSave, savedData, savedObservations }: Question2Props) {
  const [birthday, setBirthday] = useState('');
  const [observations, setObservations] = useState(savedObservations);
  const [activeInput, setActiveInput] = useState<'birthday' | 'observations'>('birthday');
  const birthdayInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (savedData && typeof savedData === 'object' && 'birthday' in savedData) {
      setBirthday((savedData as { birthday: string }).birthday);
    }
  }, [savedData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSave({ birthday }, observations);
    }, 500);
    return () => clearTimeout(timer);
  }, [birthday, observations]);

  const handleVirtualInput = (text: string) => {
    if (activeInput === 'birthday') {
      setBirthday(prev => prev + text);
      if (birthdayInputRef.current) {
        birthdayInputRef.current.focus();
      }
    } else {
      setObservations(prev => prev + text);
    }
  };

  const handleVirtualBackspace = () => {
    if (activeInput === 'birthday') {
      setBirthday(prev => prev.slice(0, -1));
      if (birthdayInputRef.current) {
        birthdayInputRef.current.focus();
      }
    } else {
      setObservations(prev => prev.slice(0, -1));
    }
  };

  return (
    <div className="card-minimal space-y-10">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">2</span>
          <h2 className="text-2xl font-light tracking-tight text-slate-900 uppercase">
            Escrita da Data
          </h2>
        </div>

        <div className="space-y-4">
          <label className="label-minimal block">Data do seu Aniversário (Dia e Mês)</label>
          <textarea
            ref={birthdayInputRef}
            value={birthday}
            onChange={(e) => setBirthday(e.target.value)}
            onFocus={() => setActiveInput('birthday')}
            className={`w-full px-6 py-5 border-2 rounded-3xl transition-all min-h-[160px] text-2xl font-light tracking-tight focus:outline-none focus:ring-4 ${
              activeInput === 'birthday' 
                ? 'border-indigo-400 bg-white ring-indigo-500/10' 
                : 'border-slate-100 bg-slate-50'
            }`}
            placeholder="Exemplo: 15 de março..."
          />
        </div>
      </div>

      <div className="flex justify-center py-4">
        <div className="w-full">
          <VirtualKeyboard
            onInput={handleVirtualInput}
            onBackspace={handleVirtualBackspace}
            inputValue={birthday}
          />
        </div>
      </div>

      <div className="pt-10 border-t border-slate-50 space-y-4">
        <label className="label-minimal block">
          Observações Pedagógicas
        </label>
        <textarea
          value={observations}
          onChange={(e) => setObservations(e.target.value)}
          onFocus={() => setActiveInput('observations')}
          className={`w-full px-5 py-4 border-2 rounded-2xl transition-all min-h-[120px] text-sm focus:outline-none focus:ring-4 ${
            activeInput === 'observations' 
              ? 'border-indigo-400 bg-white ring-indigo-500/10' 
              : 'border-slate-100 bg-slate-50'
          }`}
          placeholder="Notas do professor sobre o desempenho do aluno..."
        />
      </div>
    </div>
  );
}
