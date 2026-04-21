import { useState, useEffect, useCallback } from 'react';
import { HoverClickWrapper } from './components/HoverClickWrapper';
import { Menu } from './components/Menu';
import { Header } from './components/Header';
import { IntroForm } from './components/IntroForm';
import { Question1 } from './components/questions/Question1';
import { Question2 } from './components/questions/Question2';
import { Question3 } from './components/questions/Question3';
import { Question4 } from './components/questions/Question4';
import { Question5 } from './components/questions/Question5';
import { Question6 } from './components/questions/Question6';
import { Question7 } from './components/questions/Question7';
import { Question8 } from './components/questions/Question8';
import { Question9 } from './components/questions/Question9';
import { Question10 } from './components/questions/Question10';
import { Question11 } from './components/questions/Question11';
import { Question12 } from './components/questions/Question12';
import { Question13 } from './components/questions/Question13';
import { Question14 } from './components/questions/Question14';
import { Summary } from './components/Summary';
import { HeadCursor } from './components/HeadCursor';
import { api } from './lib/api';
import type { Assessment } from './lib/api';

const TOTAL_QUESTIONS = 14;
const SUMMARY_STEP = TOTAL_QUESTIONS + 1;

function App() {
  const [showMenu, setShowMenu] = useState(true);
  const [assessmentType, setAssessmentType] = useState<'initial' | 'final' | null>(null);
  const [currentStep, setCurrentStep] = useState(0);
  const [assessment, setAssessment] = useState<Assessment | null>(null);
  const [responses, setResponses] = useState<Record<number, { data: unknown; observations: string }>>({});

  const handleMenuSelect = (type: 'initial' | 'final', questionNumber?: number) => {
    setAssessmentType(type);
    setShowMenu(false);
    setCurrentStep(questionNumber || 0);
  };

  const handleIntroSubmit = async (data: {
    student_name: string;
    school_unit: string;
    teacher_name: string;
    assessment_date: string;
  }) => {
    try {
      const newAssessment = await api.createAssessment({
        ...data,
        assessment_type: assessmentType || 'initial',
      });
      setAssessment(newAssessment);
      setCurrentStep(1);
    } catch (err) {
      console.error('Error creating assessment:', err);
    }
  };

  const handleResponseSave = async (questionNumber: number, data: unknown, observations: string) => {
    if (!assessment) return;

    setResponses(prev => ({
      ...prev,
      [questionNumber]: { data, observations }
    }));

    try {
      await api.saveResponse(assessment.id, questionNumber, data, observations);
    } catch (err) {
      console.error('Error saving response:', err);
    }
  };

  const handleNext = useCallback(() => {
    setCurrentStep(prev => Math.min(prev + 1, SUMMARY_STEP));
  }, []);

  const handlePrevious = useCallback(() => {
    setCurrentStep(prev => Math.max(prev - 1, 1));
  }, []);

  const handleBackToMenu = useCallback(() => {
    setShowMenu(true);
    setAssessmentType(null);
    setCurrentStep(0);
  }, []);

  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      // Don't trigger shortcuts if user is typing in an input or textarea
      const isTyping = 
        document.activeElement instanceof HTMLInputElement || 
        document.activeElement instanceof HTMLTextAreaElement;

      if (isTyping && e.key !== 'Escape') return;

      if (e.key === 'ArrowRight') {
        if (!showMenu && currentStep > 0 && currentStep < SUMMARY_STEP) {
          handleNext();
        }
      } else if (e.key === 'ArrowLeft') {
        if (!showMenu && currentStep > 1 && currentStep < SUMMARY_STEP) {
          handlePrevious();
        }
      } else if (e.key === 'Enter') {
        if (!showMenu) {
          handleBackToMenu();
        }
      }
    };

    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, [showMenu, currentStep, handleNext, handlePrevious, handleBackToMenu]);

  const renderCurrentStep = () => {
    if (currentStep === 0) {
      return <IntroForm onSubmit={handleIntroSubmit} />;
    }

    if (currentStep === SUMMARY_STEP) {
      return <Summary assessment={assessment!} responses={responses} />;
    }

    switch (currentStep) {
      case 1:
        return (
          <Question1
            onSave={(data, obs) => handleResponseSave(1, data, obs)}
            savedData={responses[1]?.data}
            savedObservations={responses[1]?.observations || ''}
          />
        );
      case 2:
        return (
          <Question2
            onSave={(data, obs) => handleResponseSave(2, data, obs)}
            savedData={responses[2]?.data}
            savedObservations={responses[2]?.observations || ''}
          />
        );
      case 3:
        return (
          <Question3
            onSaveA={(data, obs) => handleResponseSave(3, data, obs)}
            onSaveB={(data, obs) => handleResponseSave(4, data, obs)}
            savedDataA={responses[3]?.data}
            savedDataB={responses[4]?.data}
            savedObservationsA={responses[3]?.observations || ''}
            savedObservationsB={responses[4]?.observations || ''}
          />
        );
      case 4:
        return (
          <Question4
            onSave={(data, obs) => handleResponseSave(5, data, obs)}
            savedData={responses[5]?.data}
            savedObservations={responses[5]?.observations || ''}
          />
        );
      case 5:
        return (
          <Question5
            onSave={(data, obs) => handleResponseSave(6, data, obs)}
            savedData={responses[6]?.data}
            savedObservations={responses[6]?.observations || ''}
          />
        );
      case 6:
        return (
          <Question6
            onSave={(data, obs) => handleResponseSave(7, data, obs)}
            savedData={responses[7]?.data}
            savedObservations={responses[7]?.observations || ''}
          />
        );
      case 7:
        return (
          <Question7
            onSave={(data, obs) => handleResponseSave(8, data, obs)}
            savedData={responses[8]?.data}
            savedObservations={responses[8]?.observations || ''}
          />
        );
      case 8:
        return (
          <Question8
            onSave={(data, obs) => handleResponseSave(9, data, obs)}
            savedData={responses[9]?.data}
            savedObservations={responses[9]?.observations || ''}
          />
        );
      case 9:
        return (
          <Question9
            onSave={(data, obs) => handleResponseSave(10, data, obs)}
            savedData={responses[10]?.data}
            savedObservations={responses[10]?.observations || ''}
          />
        );
      case 10:
        return (
          <Question10
            onSave={(data, obs) => handleResponseSave(11, data, obs)}
            savedData={responses[11]?.data}
            savedObservations={responses[11]?.observations || ''}
          />
        );
      case 11:
        return (
          <Question11
            onSave={(data, obs) => handleResponseSave(12, data, obs)}
            savedData={responses[12]?.data}
            savedObservations={responses[12]?.observations || ''}
          />
        );
      case 12:
        return (
          <Question12
            onSave={(data, obs) => handleResponseSave(13, data, obs)}
            savedData={responses[13]?.data}
            savedObservations={responses[13]?.observations || ''}
          />
        );
      case 13:
        return (
          <Question13
            onSave={(data, obs) => handleResponseSave(14, data, obs)}
            savedData={responses[14]?.data}
            savedObservations={responses[14]?.observations || ''}
          />
        );
      case 14:
        return (
          <Question14
            onSave={(data, obs) => handleResponseSave(15, data, obs)}
            savedData={responses[15]?.data}
            savedObservations={responses[15]?.observations || ''}
          />
        );
      default:
        return null;
    }
  };

  if (showMenu) {
    return <Menu onSelectType={handleMenuSelect} />;
  }

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <HeadCursor />
      <Header assessment={assessment} onBackToMenu={handleBackToMenu} />

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="max-w-4xl mx-auto">
          {renderCurrentStep()}

          {currentStep > 0 && currentStep < SUMMARY_STEP && (
            <div className="mt-12 flex justify-between items-center">
              <HoverClickWrapper onAction={handlePrevious} disabled={currentStep === 1}>
                <button
                  onClick={handlePrevious}
                  disabled={currentStep === 1}
                  className="btn-minimal-secondary px-8 py-3 disabled:opacity-30"
                >
                  Anterior
                </button>
              </HoverClickWrapper>

              <div className="text-right">
                <div className="text-2xl font-light text-slate-900 leading-none">
                  {currentStep} <span className="text-slate-400 text-lg">/ {TOTAL_QUESTIONS}</span>
                </div>
                <div className="label-minimal mt-1 text-[10px]">Progresso da Avaliação</div>
              </div>

              <HoverClickWrapper onAction={handleNext}>
                <button
                  onClick={handleNext}
                  className="btn-minimal-primary px-8 py-3"
                >
                  {currentStep === TOTAL_QUESTIONS ? 'Finalizar' : 'Próxima'}
                </button>
              </HoverClickWrapper>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

export default App;
