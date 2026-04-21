import { useState } from 'react';
import { HoverClickWrapper } from './HoverClickWrapper';

interface IntroFormProps {
  onSubmit: (data: {
    student_name: string;
    school_unit: string;
    teacher_name: string;
    assessment_date: string;
  }) => void;
}

export function IntroForm({ onSubmit }: IntroFormProps) {
  const [formData, setFormData] = useState({
    student_name: '',
    school_unit: '',
    teacher_name: '',
    assessment_date: new Date().toISOString().split('T')[0],
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  return (
    <div className="card-minimal max-w-2xl mx-auto">
      <div className="text-center mb-10">
        <h1 className="text-3xl font-light tracking-tight text-slate-900 mb-2">
          Nova Avaliação Pedagógica
        </h1>
        <p className="badge-minimal bg-indigo-50 text-indigo-600 inline-block">A.E.E. (SA)</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-8">
        <div className="space-y-2">
          <label className="label-minimal block">
            Nome do Aluno *
          </label>
          <input
            type="text"
            required
            value={formData.student_name}
            onChange={(e) => setFormData({ ...formData, student_name: e.target.value })}
            className="input-minimal"
            placeholder="Nome completo do aluno"
          />
        </div>

        <div className="space-y-2">
          <label className="label-minimal block">
            Unidade Escolar *
          </label>
          <input
            type="text"
            required
            value={formData.school_unit}
            onChange={(e) => setFormData({ ...formData, school_unit: e.target.value })}
            className="input-minimal"
            placeholder="Nome da unidade escolar"
          />
        </div>

        <div className="space-y-2">
          <label className="label-minimal block">
            Professor(a) do AEE *
          </label>
          <input
            type="text"
            required
            value={formData.teacher_name}
            onChange={(e) => setFormData({ ...formData, teacher_name: e.target.value })}
            className="input-minimal"
            placeholder="Nome do professor responsável"
          />
        </div>

        <div className="space-y-2">
          <label className="label-minimal block">
            Data da Avaliação *
          </label>
          <input
            type="date"
            required
            value={formData.assessment_date}
            onChange={(e) => setFormData({ ...formData, assessment_date: e.target.value })}
            className="input-minimal"
          />
        </div>

        <HoverClickWrapper onAction={() => onSubmit(formData)} className="w-full">
          <button
            type="submit"
            className="w-full py-4 btn-minimal-primary text-base"
          >
            Iniciar Avaliação
          </button>
        </HoverClickWrapper>
      </form>

      <div className="mt-10 pt-10 border-t border-slate-50 text-center text-[10px] uppercase tracking-widest text-slate-400 font-medium space-y-1">
        <p>Centro de Formação dos Profissionais em Educação - Paulo Freire</p>
        <p>Hortolândia / SP</p>
      </div>
    </div>
  );
}
