import React from 'react';
import { AainaInsight } from '../types/place';
import { Lightbulb } from 'lucide-react';

interface AainaInsightBadgeProps {
  insight: AainaInsight;
}

export const AainaInsightBadge: React.FC<AainaInsightBadgeProps> = ({ insight }) => {
  return (
    <div className="my-6 p-5 sm:p-6 rounded-2xl bg-[#F8F5EE] border border-[#D9CEBA] relative overflow-hidden">
      {/* Visual Accent Band */}
      <div className="flex items-center justify-between gap-2 mb-3">
        <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#8C2D19] text-[#FAF8F5] text-[10px] font-mono uppercase tracking-widest font-semibold">
          <Lightbulb className="w-3 h-3" />
          <span>AAINA INSIGHT</span>
        </div>
        <span className="text-[11px] font-mono text-[#736B5E]">
          Interpretation of evidence · Confidence: <strong className="text-[#191816]">{insight.confidence}</strong>
        </span>
      </div>

      <h5 className="text-base sm:text-lg font-serif font-medium text-[#191816] mb-2">
        {insight.title}
      </h5>

      <p className="text-sm font-sans text-[#3E382E] leading-relaxed mb-2.5">
        <strong className="text-[#191816]">Observation:</strong> {insight.observation}
      </p>

      <p className="text-sm font-sans text-[#736B5E] leading-relaxed italic">
        <strong className="not-italic text-[#3E382E]">Analytical Implication:</strong> {insight.implication}
      </p>

      <div className="mt-3 pt-2.5 border-t border-[#E8DFC8]/60 text-[10px] font-mono text-[#736B5E] flex items-center justify-between">
        <span>Distinguished from official government records</span>
        <span>Aaina Place-Intelligence Model</span>
      </div>
    </div>
  );
};
