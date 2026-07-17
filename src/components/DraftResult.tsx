import ReactMarkdown from "react-markdown";
import { Copy, Download, Edit3, Check } from "lucide-react";
import { useState } from "react";
import { motion } from "motion/react";

interface Props {
  draft: string;
  onReset: () => void;
}

export function DraftResult({ draft, onReset }: Props) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(draft);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([draft], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Aero-Draft-${new Date().toISOString().slice(0, 10)}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold flex items-center gap-3">
          <Edit3 className="text-hanwha-orange" />
          생성된 초안 미리보기
        </h2>
        <div className="flex gap-2">
          <button
            onClick={handleCopy}
            className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-200 hover:bg-gray-50 rounded-lg text-sm transition-all"
          >
            {copied ? <Check size={16} className="text-green-500" /> : <Copy size={16} />}
            {copied ? '복사됨' : '클립보드 복사'}
          </button>
          <button
            onClick={handleDownload}
            className="flex items-center gap-2 px-4 py-2 bg-hanwha-orange text-white hover:bg-orange-600 rounded-lg text-sm transition-all shadow-sm"
          >
            <Download size={16} />
            다운로드 (.md)
          </button>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card p-8 min-h-[500px]"
      >
        <div className="markdown-body">
          <ReactMarkdown>{draft}</ReactMarkdown>
        </div>
      </motion.div>

      <div className="flex justify-center pt-4">
        <button
          onClick={onReset}
          className="text-gray-400 hover:text-hanwha-orange text-sm font-bold uppercase tracking-widest transition-colors"
        >
          새로운 문서 작성하기
        </button>
      </div>
    </div>
  );
}
