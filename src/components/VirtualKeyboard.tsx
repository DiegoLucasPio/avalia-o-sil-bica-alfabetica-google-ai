import { useEffect } from 'react';
import { Delete } from 'lucide-react';
import { HoverClickWrapper } from './HoverClickWrapper';

interface VirtualKeyboardProps {
  onInput: (text: string) => void;
  onBackspace: () => void;
  inputValue?: string;
}

export function VirtualKeyboard({ onInput, onBackspace }: VirtualKeyboardProps) {
  const rows = [
    ['1', '2', '3', '4', '5', '6', '7', '8', '9', '0'],
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['Z', 'X', 'C', 'V', 'B', 'N', 'M'],
  ];

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toUpperCase();

      if (key === 'BACKSPACE') {
        onBackspace();
        e.preventDefault();
        return;
      }

      if (key === ' ') {
        onInput(' ');
        e.preventDefault();
        return;
      }

      if (key === 'ENTER') {
        onInput('\n');
        e.preventDefault();
        return;
      }

      if (/^[A-Z0-9]$/.test(key)) {
        onInput(key);
        e.preventDefault();
      }
    };

    window.addEventListener('keydown', handleKeyDown);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [onInput, onBackspace]);

  const handleKeyClick = (key: string) => {
    onInput(key);
  };

  return (
    <div className="bg-slate-900 rounded-3xl p-6 space-y-3 shadow-2xl overflow-hidden">
      <div className="flex justify-between items-center mb-4 px-2">
        <h4 className="label-minimal text-slate-500">Teclado Virtual</h4>
      </div>

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="flex gap-2.5 justify-center">
          {row.map((key) => (
            <HoverClickWrapper key={key} onAction={() => handleKeyClick(key)} className="flex-1">
              <button
                onClick={() => handleKeyClick(key)}
                className="w-full px-2 py-3.5 bg-slate-800 text-slate-300 font-bold text-lg rounded-2xl hover:bg-slate-700 hover:text-white transition-all transform active:scale-95 border border-slate-700/50"
                style={{ minWidth: '45px' }}
              >
                {key}
              </button>
            </HoverClickWrapper>
          ))}

          {rowIndex === 2 && (
            <HoverClickWrapper onAction={onBackspace}>
              <button
                onClick={onBackspace}
                className="px-5 py-3.5 bg-rose-500/10 text-rose-500 rounded-2xl hover:bg-rose-500 hover:text-white transition-all transform active:scale-95 border border-rose-500/20"
                style={{ minWidth: '65px' }}
              >
                <Delete size={22} />
              </button>
            </HoverClickWrapper>
          )}
        </div>
      ))}

      <div className="flex gap-2.5 pt-3">
        <HoverClickWrapper onAction={() => onInput(' ')} className="flex-1">
          <button
            onClick={() => onInput(' ')}
            className="w-full px-4 py-4 bg-slate-800 text-slate-400 font-bold rounded-2xl hover:bg-slate-700 hover:text-white transition-all transform active:scale-95 border border-slate-700/50 text-xs tracking-widest uppercase"
          >
            ESPAÇO
          </button>
        </HoverClickWrapper>
        <HoverClickWrapper onAction={() => onInput('\n')} className="flex-1">
          <button
            onClick={() => onInput('\n')}
            className="w-full px-4 py-4 bg-indigo-500/10 text-indigo-400 font-bold rounded-2xl hover:bg-indigo-500 hover:text-white transition-all transform active:scale-95 border border-indigo-500/20 text-xs tracking-widest uppercase"
          >
            ENTER
          </button>
        </HoverClickWrapper>
      </div>
    </div>
  );
}
