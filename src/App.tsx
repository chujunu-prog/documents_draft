import { useState } from "react";
import { Header } from "./components/Header";
import { TemplateGrid } from "./components/TemplateGrid";
import { DataInput } from "./components/DataInput";
import { DraftResult } from "./components/DraftResult";
import { AppState, TemplateType, DraftRequest } from "./types";
import { motion, AnimatePresence } from "motion/react";
import { ChevronRight, ChevronLeft, Loader2, Wand2 } from "lucide-react";

const INITIAL_REQUEST: DraftRequest = {
  templateType: 'PRD',
  title: '',
  description: '',
  sourceData: '',
};

export default function App() {
  const [state, setState] = useState<AppState>({
    step: 1,
    request: INITIAL_REQUEST,
    generatedDraft: '',
    isLoading: false,
  });

  const nextStep = () => setState(prev => ({ ...prev, step: prev.step + 1 }));
  const prevStep = () => setState(prev => ({ ...prev, step: prev.step - 1 }));

  const updateRequest = (updates: Partial<DraftRequest>) => {
    setState(prev => ({
      ...prev,
      request: { ...prev.request, ...updates }
    }));
  };

  const handleGenerate = async () => {
    setState(prev => ({ ...prev, isLoading: true }));
    try {
      const response = await fetch('/api/generate-draft', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(state.request),
      });

      if (!response.ok) throw new Error('Generation failed');

      const data = await response.json();
      setState(prev => ({
        ...prev,
        generatedDraft: data.draft,
        isLoading: false,
        step: 3
      }));
    } catch (error) {
      console.error(error);
      alert('초안 생성 중 오류가 발생했습니다. 다시 시도해 주세요.');
      setState(prev => ({ ...prev, isLoading: false }));
    }
  };

  const renderStep = () => {
    switch (state.step) {
      case 1:
        return (
          <motion.div
            key="step1"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">문서 종류 선택</h2>
              <p className="text-gray-500">작성하고자 하는 기술 문서의 표준 양식을 선택하세요.</p>
            </div>
            <TemplateGrid 
              selected={state.request.templateType} 
              onSelect={(type) => updateRequest({ templateType: type })} 
            />
            <div className="flex justify-end pt-4">
              <button
                onClick={nextStep}
                className="flex items-center gap-2 px-8 py-3 bg-hanwha-gray-dark text-white rounded-lg font-bold hover:bg-black transition-all shadow-lg"
              >
                다음 단계
                <ChevronRight size={20} />
              </button>
            </div>
          </motion.div>
        );
      case 2:
        return (
          <motion.div
            key="step2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="space-y-8"
          >
            <div className="text-center space-y-2">
              <h2 className="text-3xl font-bold">데이터 입력</h2>
              <p className="text-gray-500">문서의 핵심 사양과 참고 자료를 입력해 주세요.</p>
            </div>
            <div className="glass-card p-8">
              <DataInput request={state.request} onChange={updateRequest} />
            </div>
            <div className="flex justify-between pt-4">
              <button
                onClick={prevStep}
                className="flex items-center gap-2 px-6 py-3 bg-white border border-gray-200 text-gray-600 rounded-lg font-bold hover:bg-gray-50 transition-all"
              >
                <ChevronLeft size={20} />
                이전
              </button>
              <button
                onClick={handleGenerate}
                disabled={!state.request.sourceData || state.isLoading}
                className="flex items-center gap-2 px-8 py-3 bg-hanwha-orange text-white rounded-lg font-bold hover:bg-orange-600 transition-all shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {state.isLoading ? (
                  <>
                    <Loader2 size={20} className="animate-spin" />
                    초안 생성 중...
                  </>
                ) : (
                  <>
                    <Wand2 size={20} />
                    AI 초안 생성 시작
                  </>
                )}
              </button>
            </div>
          </motion.div>
        );
      case 3:
        return (
          <motion.div
            key="step3"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="space-y-8"
          >
            <DraftResult 
              draft={state.generatedDraft} 
              onReset={() => setState({
                step: 1,
                request: INITIAL_REQUEST,
                generatedDraft: '',
                isLoading: false
              })} 
            />
          </motion.div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <Header />
      
      <main className="flex-1 w-full max-w-4xl mx-auto px-6">
        {/* Progress Bar */}
        <div className="mb-12 flex justify-center">
          <div className="flex items-center gap-4">
            {[1, 2, 3].map((s) => (
              <div key={s} className="flex items-center gap-4">
                <div 
                  className={`w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-500 ${
                    state.step >= s 
                      ? 'bg-hanwha-orange text-white ring-4 ring-orange-100' 
                      : 'bg-white text-gray-300 border-2 border-gray-100'
                  }`}
                >
                  {s}
                </div>
                {s < 3 && (
                  <div className={`w-16 h-1 rounded-full transition-all duration-500 ${
                    state.step > s ? 'bg-hanwha-orange' : 'bg-gray-100'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <AnimatePresence mode="wait">
          {renderStep()}
        </AnimatePresence>
      </main>

      {/* Security Footer */}
      <footer className="mt-20 border-t border-gray-200 py-8 px-6 text-center text-gray-400 text-[10px] font-mono tracking-widest uppercase">
        © 2026 HANWHA AEROSPACE | PROPRIETARY & CONFIDENTIAL | INTERNAL USE ONLY
      </footer>
    </div>
  );
}
