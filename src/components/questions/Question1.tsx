import { useState, useEffect, useRef } from 'react';
import { VirtualKeyboard } from '../VirtualKeyboard';

interface Question1Props {
  onSave: (data: unknown, observations: string) => void;
  savedData?: unknown;
  savedObservations: string;
}

export function Question1({ onSave, savedData, savedObservations }: Question1Props) {
  const [fullName, setFullName] = useState('');
  const [observations, setObservations] = useState(savedObservations);
  const [activeInput, setActiveInput] = useState<'name' | 'observations'>('name');
  const nameInputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    if (savedData && typeof savedData === 'object' && 'fullName' in savedData) {
      setFullName((savedData as { fullName: string }).fullName);
    }
  }, [savedData]);

  useEffect(() => {
    const timer = setTimeout(() => {
      onSave({ fullName }, observations);
    }, 500);
    return () => clearTimeout(timer);
  }, [fullName, observations]);

  const handleVirtualInput = (text: string) => {
    if (activeInput === 'name') {
      setFullName(prev => prev + text);
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    } else {
      setObservations(prev => prev + text);
    }
  };

  const handleVirtualBackspace = () => {
    if (activeInput === 'name') {
      setFullName(prev => prev.slice(0, -1));
      if (nameInputRef.current) {
        nameInputRef.current.focus();
      }
    } else {
      setObservations(prev => prev.slice(0, -1));
    }
  };

  return (
    <div className="card-minimal space-y-10">
      <div className="space-y-6">
        <div className="flex items-center gap-3">
          <span className="w-8 h-8 rounded-full bg-indigo-50 text-indigo-600 flex items-center justify-center font-bold text-sm">1</span>
          <h2 className="text-2xl font-light tracking-tight text-slate-900 uppercase">
            Escrita do Nome
          </h2>
        </div>

        <div className="space-y-4">
          <label className="label-minimal block">Digite seu Nome Completo</label>
          <textarea
            ref={nameInputRef}
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            onFocus={() => setActiveInput('name')}
            className={`w-full px-6 py-5 border-2 rounded-3xl transition-all min-h-[160px] text-2xl font-light tracking-tight focus:outline-none focus:ring-4 ${
              activeInput === 'name' 
                ? 'border-indigo-400 bg-white ring-indigo-500/10' 
                : 'border-slate-100 bg-slate-50'
            }`}
            placeholder="Comece a escrever..."
          />
        </div>
      </div>

      <div className="flex justify-center py-4">
        <div className="w-full">
          <VirtualKeyboard
            onInput={handleVirtualInput}
            onBackspace={handleVirtualBackspace}
            inputValue={fullName}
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
