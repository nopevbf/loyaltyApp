
import React from 'react';
import { AIInsight } from '../types';

interface InsightsPanelProps {
  insight: AIInsight | null;
  isLoading: boolean;
  onRefresh: () => void;
}

const InsightsPanel: React.FC<InsightsPanelProps> = ({ insight, isLoading, onRefresh }) => {
  return (
    <div className="bg-gradient-to-br from-indigo-600 to-violet-700 rounded-2xl p-6 text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
      
      <div className="flex items-center justify-between mb-6 relative z-10">
        <div className="flex items-center gap-2">
          <svg className="w-6 h-6 text-indigo-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
          </svg>
          <h3 className="text-lg font-bold">Smart Segment Insights</h3>
        </div>
        <button 
          onClick={onRefresh}
          disabled={isLoading}
          className="bg-white/20 hover:bg-white/30 disabled:opacity-50 transition-colors px-4 py-1.5 rounded-full text-xs font-semibold backdrop-blur-sm border border-white/20 flex items-center gap-2"
        >
          {isLoading ? (
            <div className="w-3 h-3 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
          ) : (
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
            </svg>
          )}
          Analyze Segment
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-4 animate-pulse">
          <div className="h-4 bg-white/20 rounded w-3/4"></div>
          <div className="h-4 bg-white/20 rounded w-1/2"></div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="h-24 bg-white/20 rounded-xl"></div>
            <div className="h-24 bg-white/20 rounded-xl"></div>
            <div className="h-24 bg-white/20 rounded-xl"></div>
          </div>
        </div>
      ) : insight ? (
        <div className="space-y-6 relative z-10">
          <p className="text-indigo-50 leading-relaxed text-sm">
            {insight.summary}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {insight.recommendations.map((rec, idx) => (
              <div key={idx} className="bg-white/10 border border-white/20 rounded-xl p-4 backdrop-blur-md">
                <div className="text-[10px] font-bold text-indigo-200 uppercase mb-2">Strategy {idx + 1}</div>
                <div className="text-xs font-medium leading-relaxed">{rec}</div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="text-center py-8">
          <p className="text-indigo-200 text-sm">Click the button above to generate AI-driven insights for this segment.</p>
        </div>
      )}
    </div>
  );
};

export default InsightsPanel;
