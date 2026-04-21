import { HoverClickWrapper } from './HoverClickWrapper';
import { useAccessibility } from '../contexts/AccessibilityContext';
import { MousePointer2, Touchpad, ScanFace } from 'lucide-react';
import type { Assessment } from '../lib/api';

interface HeaderProps {
  assessment: Assessment | null;
  onBackToMenu?: () => void;
}

export function Header({ assessment, onBackToMenu }: HeaderProps) {
  const { 
    interactionMode, setInteractionMode,
    headTracking, setHeadTracking
  } = useAccessibility();

  return (
    <header className="bg-[#F8FAFC] border-b border-slate-100 mb-8">
      <div className="max-w-7xl mx-auto px-6 py-10">
        <div className="flex justify-between items-start mb-8">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <div className="w-3 h-3 bg-emerald-500 rounded-full"></div>
              <span className="label-minimal text-emerald-600">SISTEMA ATIVO</span>
            </div>
            <h1 className="text-4xl font-light tracking-tight text-slate-900">
              API.SA1 <span className="text-slate-400 text-2xl font-extralight italic">/ Painel de Avaliação</span>
            </h1>
            <p className="text-sm text-slate-500 mt-1">
              Departamento de Pedagogia e Formação Continuada
            </p>
          </div>

          <div className="flex gap-4 text-sm font-medium text-slate-500 items-start">
            <div className="bg-white border border-slate-100 rounded-2xl p-1 flex gap-1 shadow-sm">
              <HoverClickWrapper onAction={() => setHeadTracking(!headTracking)}>
                <button
                  onClick={() => setHeadTracking(!headTracking)}
                  title="Controle por Cabeça"
                  className={`p-2 rounded-xl transition-all ${
                    headTracking
                      ? 'bg-blue-600 text-white shadow-sm shadow-blue-200'
                      : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <ScanFace size={16} />
                </button>
              </HoverClickWrapper>
            </div>

            <div className="bg-white border border-slate-100 rounded-2xl p-1 flex gap-1 shadow-sm">
              <HoverClickWrapper onAction={() => setInteractionMode('click')}>
                <button
                  onClick={() => setInteractionMode('click')}
                  title="Modo Clique"
                  className={`p-2 rounded-xl transition-all ${
                    interactionMode === 'click'
                      ? 'bg-slate-900 text-white'
                      : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <MousePointer2 size={16} />
                </button>
              </HoverClickWrapper>
              <HoverClickWrapper onAction={() => setInteractionMode('hover')}>
                <button
                  onClick={() => setInteractionMode('hover')}
                  title="Modo Hover"
                  className={`p-2 rounded-xl transition-all ${
                    interactionMode === 'hover'
                      ? 'bg-indigo-500 text-white shadow-sm shadow-indigo-200'
                      : 'text-slate-400 hover:text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <Touchpad size={16} />
                </button>
              </HoverClickWrapper>
            </div>

            {onBackToMenu && (
              <div className="text-right">
                <HoverClickWrapper onAction={onBackToMenu}>
                  <button
                    onClick={onBackToMenu}
                    className="text-slate-900 underline underline-offset-4 decoration-slate-200 cursor-pointer hover:decoration-indigo-400 transition-all font-medium text-sm"
                  >
                    Voltar ao Menu
                  </button>
                </HoverClickWrapper>
                <div className="text-[10px] uppercase tracking-wider mt-1">Navegação</div>
              </div>
            )}
            <div className="text-right">
              <div className="text-slate-900">v2.4.0-stable</div>
              <div className="text-[10px] uppercase tracking-wider mt-1">Versão do Sistema</div>
            </div>
          </div>
        </div>

        {assessment && (
          <div className="bg-white border border-slate-100 rounded-3xl p-8 shadow-sm">
            <h3 className="label-minimal mb-6">Informações do Aluno</h3>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Unidade Escolar</div>
                <p className="text-slate-900 font-medium">{assessment.school_unit}</p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Professor(a)</div>
                <p className="text-slate-900 font-medium">{assessment.teacher_name}</p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Data</div>
                <p className="text-slate-900 font-medium">
                  {new Date(assessment.assessment_date).toLocaleDateString('pt-BR')}
                </p>
              </div>
              <div>
                <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mb-1">Estudante</div>
                <p className="text-slate-900 font-medium">{assessment.student_name}</p>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
