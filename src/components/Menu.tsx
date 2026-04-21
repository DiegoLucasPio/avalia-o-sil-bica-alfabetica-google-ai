import imgChave from '@assets/3A_1775227765987.png';
import imgPrincess from '@assets/4A_1775228475020.png';
import imgLeitura from '@assets/5A_BOTÃO1_1775228900044.png';
import imgBilhete from '@assets/6_FUNDO1_1775229190250.png';
import imgCorpo from '@assets/9_FUNDO_1775261535347.png';
import { HoverClickWrapper } from './HoverClickWrapper';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { MousePointer2, Touchpad, ScanFace } from 'lucide-react';

const GRID_NUMBERS = [
  ['50', '',   '52', '',   '',   '55', '',   '',   '58', ''  ],
  ['',   '61', '',   '63', '',   '',   '66', '',   '',   '69'],
  ['',   '',   '72', '',   '74', '',   '',   '77', '',   '79'],
  ['',   '81', '',   '',   '',   '85', '86', '',   '88', ''  ],
  ['',   '',   '',   '93', '',   '95', '',   '97', '',   '99'],
];

function MiniGrid() {
  const cols = 10;
  const rows = 5;
  const cw = 9;
  const ch = 8;
  const w = cols * cw;
  const h = rows * ch;
  return (
    <svg viewBox={`0 0 ${w} ${h}`} width={w * 0.9} height={h * 0.9} style={{ display: 'block' }}>
      {GRID_NUMBERS.map((row, ri) =>
        row.map((val, ci) => (
          <g key={`${ri}-${ci}`}>
            <rect
              x={ci * cw}
              y={ri * ch}
              width={cw}
              height={ch}
              fill={val ? '#f1f5f9' : '#ffffff'}
              stroke="#94a3b8"
              strokeWidth="0.4"
            />
            {val && (
              <text
                x={ci * cw + cw / 2}
                y={ri * ch + ch / 2 + 1.5}
                textAnchor="middle"
                fontSize="4"
                fontWeight="bold"
                fill="#1e293b"
              >
                {val}
              </text>
            )}
          </g>
        ))
      )}
    </svg>
  );
}

type Question = {
  number: number;
  title: string;
  color: string;
  icon?: string;
  iconImg?: string;
  iconAlt?: string;
  iconNode?: React.ReactNode;
};

const QUESTIONS: Question[] = [
  { number: 1,  title: 'MEU NOME',           icon: '✏️',         color: 'border-slate-300' },
  { number: 2,  title: 'MINHA IDADE',         icon: '🖐️',         color: 'border-emerald-400 bg-emerald-50' },
  { number: 3,  title: 'ESCREVA AS PALAVRAS', iconImg: imgChave,    iconAlt: 'Chave',    color: 'border-slate-300' },
  { number: 4,  title: 'COMPLETE AS FRASES',  iconImg: imgPrincess, iconAlt: 'Princesa', color: 'border-slate-300' },
  { number: 5,  title: 'LEITURA',             iconImg: imgLeitura,  iconAlt: 'Leitura',  color: 'border-slate-300' },
  { number: 6,  title: 'BILHETE',             iconImg: imgBilhete,  iconAlt: 'Bilhete',  color: 'border-slate-300' },
  { number: 7,  title: 'SEQUÊNCIA NUMÉRICA',  iconNode: <MiniGrid />,                    color: 'border-slate-300' },
  { number: 8,  title: 'ADIÇÃO E SUBTRAÇÃO',  iconNode: <span className="flex gap-1 text-3xl font-black text-gray-700">＋ －</span>, color: 'border-slate-300' },
  { number: 9,  title: 'MEU CORPO',            iconImg: imgCorpo,   iconAlt: 'Meu corpo',    color: 'border-slate-300' },
  { number: 10, title: 'SEQUÊNCIA LÓGICA',    iconNode: <span className="flex gap-0.5 text-2xl font-black text-gray-700">→ → →</span>, color: 'border-slate-300' },
  { number: 11, title: 'COR VERMELHA',        icon: '🔴',          color: 'border-slate-300' },
  { number: 12, title: 'POSIÇÕES',            icon: '⚽',          color: 'border-slate-300' },
  { number: 13, title: 'DIFERENTE',           icon: '🦋',          color: 'border-slate-300' },
  { number: 14, title: 'HIGIENE',             icon: '🪥',          color: 'border-slate-300' },
];

interface MenuProps {
  onSelectType: (type: 'initial' | 'final', questionNumber?: number) => void;
}

export function Menu({ onSelectType }: MenuProps) {
  const { 
    interactionMode, setInteractionMode, 
    headTracking, setHeadTracking 
  } = useAccessibility();

  return (
    <div className="bg-[#F8FAFC] px-6 py-12 min-h-screen">
      <div className="max-w-7xl mx-auto">
        <div className="flex justify-end mb-4 gap-3">
          <div className="bg-white border border-slate-100 rounded-2xl p-1.5 flex gap-1 shadow-sm">
            <HoverClickWrapper onAction={() => setHeadTracking(!headTracking)}>
              <button
                onClick={() => setHeadTracking(!headTracking)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                  headTracking
                    ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                <ScanFace size={14} />
                Controle Cabeça: {headTracking ? 'ON' : 'OFF'}
              </button>
            </HoverClickWrapper>
          </div>

          <div className="bg-white border border-slate-100 rounded-2xl p-1.5 flex gap-1 shadow-sm">
            <HoverClickWrapper onAction={() => setInteractionMode('click')}>
              <button
                onClick={() => setInteractionMode('click')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                  interactionMode === 'click'
                    ? 'bg-slate-900 text-white'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                <MousePointer2 size={14} />
                Modo Clique
              </button>
            </HoverClickWrapper>
            <HoverClickWrapper onAction={() => setInteractionMode('hover')}>
              <button
                onClick={() => setInteractionMode('hover')}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-wider transition-all ${
                  interactionMode === 'hover'
                    ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200'
                    : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                }`}
              >
                <Touchpad size={14} />
                Modo Hover
              </button>
            </HoverClickWrapper>
          </div>
        </div>

        <div className="mb-12">
          <div className="flex items-center gap-2 mb-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
            <span className="label-minimal text-emerald-600">Sessão Iniciada</span>
          </div>
          <div className="flex justify-between items-end">
            <h1 className="text-4xl font-light tracking-tight text-slate-900">
              Questões <span className="text-slate-400 text-2xl font-extralightitalic">/ Geral</span>
            </h1>
            <div className="text-right">
              <div className="text-3xl font-light text-slate-900 mb-1">1/14</div>
              <div className="label-minimal">Concluídas (7%)</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-6 mb-12">
          {QUESTIONS.map(({ number, title, icon, iconImg, iconAlt, iconNode }) => (
            <HoverClickWrapper
              key={number}
              onAction={() => onSelectType('initial', number)}
              className="w-full flex"
            >
              <button
                onClick={() => onSelectType('initial', number)}
                className="w-full card-minimal hover:shadow-md hover:border-indigo-100 flex flex-col items-center justify-center p-6 min-h-[200px]"
              >
                <div className="mb-6 group-hover:scale-110 transition-transform h-16 flex items-center justify-center grayscale group-hover:grayscale-0 transition-all duration-300 opacity-60 group-hover:opacity-100">
                  {iconNode ? (
                    iconNode
                  ) : iconImg ? (
                    <img src={iconImg} alt={iconAlt} className="h-16 w-auto object-contain" referrerPolicy="no-referrer" />
                  ) : (
                    <span className="text-5xl">{icon}</span>
                  )}
                </div>
                <h3 className="text-sm font-bold text-slate-900 tracking-tight leading-tight mb-2">
                  {title}
                </h3>
                <p className="label-minimal text-[10px]">
                  Questão {number}
                </p>
                {number === 2 && (
                  <div className="mt-4 px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-md text-[11px] font-bold">
                    200 OK
                  </div>
                )}
              </button>
            </HoverClickWrapper>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <HoverClickWrapper onAction={() => window.location.href = '/relatorio'}>
            <button
              onClick={() => window.location.href = '/relatorio'}
              className="btn-minimal-primary px-10 py-4 flex items-center gap-3"
            >
              📊 VER RELATÓRIO
            </button>
          </HoverClickWrapper>

          <HoverClickWrapper onAction={() => {}}>
            <button
              className="btn-minimal-secondary px-10 py-4 text-rose-600 hover:text-rose-700 hover:bg-rose-50 border-none bg-transparent"
            >
              RESETAR PROGRESSO
            </button>
          </HoverClickWrapper>
        </div>

        <div className="mt-20 p-8 bg-slate-50 border border-slate-100 rounded-3xl flex items-center gap-4">
          <div className="w-2 h-2 bg-indigo-500 rounded-full animate-pulse"></div>
          <p className="text-xs text-slate-500 font-medium tracking-wide">
            Centro de Formação Paulo Freire — Sistema de Gestão de Avaliações / Hortolândia-SP
          </p>
        </div>
      </div>
    </div>
  );
}
