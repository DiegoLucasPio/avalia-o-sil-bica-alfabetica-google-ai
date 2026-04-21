import { useState } from 'react';
import { Question3A } from './Question3A';
import { Question3B } from './Question3B';
import { HoverClickWrapper } from '../HoverClickWrapper';

interface Question3Props {
  onSaveA: (data: unknown, observations: string) => void;
  onSaveB: (data: unknown, observations: string) => void;
  savedDataA?: unknown;
  savedDataB?: unknown;
  savedObservationsA: string;
  savedObservationsB: string;
}

export function Question3({
  onSaveA,
  onSaveB,
  savedDataA,
  savedDataB,
  savedObservationsA,
  savedObservationsB,
}: Question3Props) {
  const [subScreen, setSubScreen] = useState(0);

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm font-semibold text-gray-500 uppercase tracking-wide">
          Questão 3 — Tela {subScreen + 1} de 2
        </span>
        <div className="flex gap-2">
          <HoverClickWrapper onAction={() => setSubScreen(0)}>
            <button
              onClick={() => setSubScreen(0)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                subScreen === 0
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Tela 1
            </button>
          </HoverClickWrapper>
          <HoverClickWrapper onAction={() => setSubScreen(1)}>
            <button
              onClick={() => setSubScreen(1)}
              className={`px-4 py-1.5 rounded-full text-sm font-semibold transition-colors ${
                subScreen === 1
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
              }`}
            >
              Tela 2
            </button>
          </HoverClickWrapper>
        </div>
      </div>

      {subScreen === 0 ? (
        <Question3A
          onSave={onSaveA}
          savedData={savedDataA}
          savedObservations={savedObservationsA}
        />
      ) : (
        <Question3B
          onSave={onSaveB}
          savedData={savedDataB}
          savedObservations={savedObservationsB}
        />
      )}

      <div className="mt-4 flex justify-between">
        <HoverClickWrapper onAction={() => setSubScreen(0)} disabled={subScreen === 0}>
          <button
            onClick={() => setSubScreen(0)}
            disabled={subScreen === 0}
            className="px-5 py-2 bg-gray-200 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-300 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            ← Tela Anterior
          </button>
        </HoverClickWrapper>
        <HoverClickWrapper onAction={() => setSubScreen(1)} disabled={subScreen === 1}>
          <button
            onClick={() => setSubScreen(1)}
            disabled={subScreen === 1}
            className="px-5 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
          >
            Próxima Tela →
          </button>
        </HoverClickWrapper>
      </div>
    </div>
  );
}
