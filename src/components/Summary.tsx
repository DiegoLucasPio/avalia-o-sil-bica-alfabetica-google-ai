import { HoverClickWrapper } from './HoverClickWrapper';
import { CheckCircle } from 'lucide-react';
import type { Assessment } from '../lib/api';

interface SummaryProps {
  assessment: Assessment;
  responses: Record<number, { data: unknown; observations: string }>;
}

export function Summary({ assessment, responses }: SummaryProps) {
  const completedQuestions = Object.keys(responses).length;
  const totalQuestions = 14;

  return (
    <div className="card-minimal max-w-4xl mx-auto overflow-hidden">
      <div className="text-center py-10">
        <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle size={40} className="text-emerald-500" />
        </div>
        <h1 className="text-4xl font-light tracking-tight text-slate-900 mb-2">
          Avaliação Concluída
        </h1>
        <p className="text-slate-500">
          O registro pedagógico foi processado e salvo no sistema.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 py-10 border-y border-slate-50">
        <div className="space-y-6">
          <h3 className="label-minimal">Métricas de Conclusão</h3>
          <div>
            <div className="flex justify-between items-end mb-3">
              <span className="text-sm font-medium text-slate-600">Taxa de Resposta</span>
              <span className="text-3xl font-light text-slate-900">
                {Math.round((completedQuestions / totalQuestions) * 100)}%
              </span>
            </div>
            <div className="w-full bg-slate-100 rounded-full h-1.5">
              <div
                className="bg-emerald-400 h-full rounded-full transition-all duration-1000"
                style={{ width: `${(completedQuestions / totalQuestions) * 100}%` }}
              ></div>
            </div>
            <p className="text-[10px] text-slate-400 mt-2 uppercase tracking-widest font-bold">
              {completedQuestions} de {totalQuestions} perguntas respondidas
            </p>
          </div>
        </div>

        <div className="space-y-6">
          <h3 className="label-minimal">Status do Estudante</h3>
          <div className="bg-[#F8FAFC] rounded-2xl p-6 border border-slate-100">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-bold mb-1">ID Estudante</div>
                <p className="text-xs font-mono text-slate-600 truncate">{assessment.id.slice(0, 8)}...</p>
              </div>
              <div>
                <div className="text-[10px] uppercase text-slate-400 font-bold mb-1">Status Interno</div>
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded text-[10px] font-bold uppercase">Processado</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="py-10 space-y-6">
        <h3 className="label-minimal px-1">Mapa de Questões</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-3">
          {Array.from({ length: totalQuestions }, (_, i) => i + 1).map((num) => (
            <div
              key={num}
              className={`p-3 rounded-xl border transition-all text-center ${
                responses[num]
                  ? 'bg-white border-emerald-100 text-emerald-700 shadow-sm'
                  : 'bg-slate-50 border-slate-100 text-slate-300'
              }`}
            >
              <div className="text-[10px] font-bold uppercase tracking-tighter mb-0.5">Q{num}</div>
              <div className="text-xs font-bold">{responses[num] ? 'OK' : '...'}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="pt-10 flex flex-col items-center gap-6 border-t border-slate-50 text-center">
        <HoverClickWrapper onAction={() => window.print()}>
          <button
            onClick={() => window.print()}
            className="btn-minimal-primary px-12 py-4 flex items-center gap-3"
          >
            🖨️ IMPRIMIR RELATÓRIO PDF
          </button>
        </HoverClickWrapper>
        
        <div className="space-y-1">
          <p className="label-minimal opacity-50">Centro de Formação Paulo Freire</p>
          <p className="text-[10px] text-slate-400">Sistema Autenticado / Logout em {new Date().toLocaleDateString()}</p>
        </div>
      </div>
    </div>
  );
}
