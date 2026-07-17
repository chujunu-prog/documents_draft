import { FileText, ClipboardList, Search, Users } from "lucide-react";
import { TemplateType } from "../types";
import { motion } from "motion/react";

const TEMPLATES = [
  {
    id: 'PRD' as TemplateType,
    name: '제품 요구사항 정의서 (PRD)',
    description: '배경, 목표, 기능 요구사항 및 기술 사양 정의',
    icon: FileText,
    color: 'bg-blue-500'
  },
  {
    id: 'Test Procedure' as TemplateType,
    name: '시험 절차서 (Test Procedure)',
    description: '시험 항목, 환경, 절차 및 예상 결과 작성',
    icon: ClipboardList,
    color: 'bg-orange-500'
  },
  {
    id: 'Technical Review' as TemplateType,
    name: '기술 검토서 (Tech Review)',
    description: '현황 분석, 문제점 도출 및 해결 방안 제시',
    icon: Search,
    color: 'bg-purple-500'
  },
  {
    id: 'Meeting Minutes' as TemplateType,
    name: '회의록 (Meeting Minutes)',
    description: '안건, 주요 논의 사항, 결정 사항 및 Action Item',
    icon: Users,
    color: 'bg-green-500'
  }
];

interface Props {
  selected: TemplateType;
  onSelect: (type: TemplateType) => void;
}

export function TemplateGrid({ selected, onSelect }: Props) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {TEMPLATES.map((t) => (
        <motion.button
          key={t.id}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={() => onSelect(t.id)}
          className={`p-6 text-left rounded-xl border-2 transition-all duration-200 ${
            selected === t.id 
              ? 'border-hanwha-orange bg-white shadow-md' 
              : 'border-transparent bg-white/50 hover:bg-white'
          }`}
        >
          <div className={`w-12 h-12 ${t.color} rounded-lg flex items-center justify-center mb-4 text-white shadow-sm`}>
            <t.icon size={24} />
          </div>
          <h3 className="text-lg font-bold mb-1">{t.name}</h3>
          <p className="text-sm text-gray-500 leading-relaxed">{t.description}</p>
        </motion.button>
      ))}
    </div>
  );
}
