import { FileUp, Info } from "lucide-react";
import { DraftRequest } from "../types";

interface Props {
  request: DraftRequest;
  onChange: (updates: Partial<DraftRequest>) => void;
}

export function DataInput({ request, onChange }: Props) {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-500 flex items-center gap-2">
          문서 제목
          <Info size={14} className="text-gray-300" />
        </label>
        <input
          type="text"
          value={request.title}
          onChange={(e) => onChange({ title: e.target.value })}
          placeholder="예: K-계열 장갑차 제어 장치 기술 사양서"
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-hanwha-orange focus:border-transparent outline-none transition-all"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-500">배경 및 추가 컨텍스트</label>
        <textarea
          value={request.description}
          onChange={(e) => onChange({ description: e.target.value })}
          rows={3}
          placeholder="문서 작성의 배경이나 특이사항을 입력하세요."
          className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-hanwha-orange focus:border-transparent outline-none transition-all resize-none"
        />
      </div>

      <div className="space-y-2">
        <label className="text-sm font-bold uppercase tracking-wider text-gray-500 flex justify-between items-center">
          <span>소스 데이터 (회의록, 메모, 기술 사양 등)</span>
          <span className="text-[10px] bg-gray-100 px-2 py-1 rounded text-gray-400 font-mono">MD / TXT / RAW</span>
        </label>
        <div className="relative">
          <textarea
            value={request.sourceData}
            onChange={(e) => onChange({ sourceData: e.target.value })}
            rows={10}
            placeholder="초안 생성을 위한 기초 데이터를 붙여넣으세요. 회의록이나 제품 매뉴얼의 텍스트를 그대로 입력하면 AI가 구조화합니다."
            className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-hanwha-orange focus:border-transparent outline-none transition-all font-mono text-sm leading-relaxed"
          />
          <div className="absolute bottom-4 right-4 flex gap-2">
            <button className="flex items-center gap-2 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-600 text-xs rounded transition-colors border border-gray-200">
              <FileUp size={14} />
              파일 첨부 (시뮬레이션)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
