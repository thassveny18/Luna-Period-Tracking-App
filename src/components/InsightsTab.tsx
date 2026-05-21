/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';

export default function InsightsTab() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [selectedMonthTrend, setSelectedMonthTrend] = useState<string | null>(null);

  const handleExport = () => {
    setShowExportModal(true);
    setDownloadSuccess(false);
  };

  const triggerDownloadAction = () => {
    setDownloadSuccess(true);
    setTimeout(() => {
      setShowExportModal(false);
      setDownloadSuccess(false);
    }, 2000);
  };

  const trends = [
    { name: 'Oct', height: '70%', days: 28 },
    { name: 'Nov', height: '65%', days: 27 },
    { name: 'Dec', height: '90%', days: 31 },
    { name: 'Jan', height: '75%', days: 29 },
  ];

  const heatMapData = [
    {
      symptom: 'Bloating',
      emoji: '⚡',
      cols: [
        { phase: 'Menstrual', percent: '85%', opacity: 'opacity-100', isHigh: true },
        { phase: 'Follicular', percent: '20%', opacity: 'opacity-40', isHigh: false },
        { phase: 'Ovulatory', percent: '10%', opacity: 'opacity-20', isHigh: false },
        { phase: 'Luteal', percent: '65%', opacity: 'opacity-80', isHigh: false }
      ]
    },
    {
      symptom: 'Fatigue',
      emoji: '😐',
      cols: [
        { phase: 'Menstrual', percent: '78%', opacity: 'opacity-100', isHigh: true },
        { phase: 'Follicular', percent: '10%', opacity: 'opacity-10', isHigh: false },
        { phase: 'Ovulatory', percent: '30%', opacity: 'opacity-30', isHigh: false },
        { phase: 'Luteal', percent: '92%', opacity: 'opacity-100', isHigh: true }
      ]
    },
    {
      symptom: 'Anxiety',
      emoji: '🧠',
      cols: [
        { phase: 'Menstrual', percent: '55%', opacity: 'opacity-70', isHigh: false },
        { phase: 'Follicular', percent: '15%', opacity: 'opacity-20', isHigh: false },
        { phase: 'Ovulatory', percent: '8%', opacity: 'opacity-10', isHigh: false },
        { phase: 'Luteal', percent: '74%', opacity: 'opacity-100', isHigh: true }
      ]
    },
    {
      symptom: 'Focus',
      emoji: '😊',
      cols: [
        { phase: 'Menstrual', percent: '15%', opacity: 'opacity-20', isHigh: false },
        { phase: 'Follicular', percent: '88%', opacity: 'opacity-100', isHigh: true },
        { phase: 'Ovulatory', percent: '95%', opacity: 'opacity-100', isHigh: true },
        { phase: 'Luteal', percent: '35%', opacity: 'opacity-40', isHigh: false }
      ]
    }
  ];

  return (
    <div className="space-y-6 pb-28">
      {/* Header view */}
      <section className="mb-2 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none">
            📈 Wellness Analytics
          </p>
          <h2 className="font-serif text-3xl font-bold text-on-surface">Insights &amp; Patterns</h2>
          <p className="text-on-surface-variant font-medium text-xs max-w-xl font-sans">
            Deepening the conversation between your body and your journal.
          </p>
        </div>
        
        <button
          onClick={handleExport}
          className="flex items-center justify-center gap-2 bg-[#944433] hover:bg-[#b25c49] text-white active:scale-95 px-5 py-3 rounded-2xl text-xs font-bold shadow-md cursor-pointer transition-all w-fit font-sans"
        >
          <span className="text-sm select-none">📄</span>
          Doctor Export
        </button>
      </section>

      {/* Main Grid: Correlation & Cycle length trends */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Correlation Engine: Primary Bento Card */}
        <div className="lg:col-span-8 bg-secondary-container rounded-[28px] p-6 relative overflow-hidden flex flex-col justify-between min-h-[290px] shadow-sm border border-secondary/15">
          <div className="z-10 space-y-3">
            <span className="inline-block px-3 py-1 bg-on-secondary-fixed-variant/10 text-on-secondary-fixed-variant rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">
              ✨ Correlation Engine
            </span>
            <h3 className="font-serif text-2xl font-bold text-on-secondary-fixed max-w-md leading-tight">
              You log poor sleep 3 days before your period 80% of the time.
            </h3>
            <p className="text-xs text-on-secondary-fixed-variant/90 max-w-xs leading-relaxed font-sans font-medium">
              Consider increasing magnesium intake during your luteal phase to support rest.
            </p>
          </div>
          
          <div className="z-10 flex gap-3 mt-4">
            <div className="bg-on-secondary-fixed-variant/5 px-4 py-2 rounded-xl backdrop-blur-md border border-on-secondary-fixed-variant/10 shadow-xs">
              <p className="text-on-secondary-fixed-variant text-[10px] font-bold uppercase tracking-wider">Frequency</p>
              <p className="text-on-secondary-fixed font-serif font-bold text-base leading-tight">High</p>
            </div>
            <div className="bg-on-secondary-fixed-variant/5 px-4 py-2 rounded-xl backdrop-blur-md border border-on-secondary-fixed-variant/10 shadow-xs">
              <p className="text-on-secondary-fixed-variant text-[10px] font-bold uppercase tracking-wider font-sans">Cycle Day</p>
              <p className="text-on-secondary-fixed font-serif font-bold text-base leading-tight">25-28</p>
            </div>
          </div>
          
          {/* Abstract background vector floating moon icons */}
          <div className="absolute right-[-10px] bottom-[-20px] w-52 h-52 bg-on-secondary-fixed-variant/5 rounded-full blur-2xl pointer-events-none" />
          <span className="absolute right-4 bottom-4 text-on-secondary-fixed-variant/10 text-9xl select-none pointer-events-none">
            📈
          </span>
        </div>

        {/* Cycle Length Trends Bar Chart */}
        <div className="lg:col-span-4 bg-surface-container rounded-[28px] p-6 shadow-sm border border-outline-variant/10 flex flex-col justify-between min-h-[290px]">
          <h4 className="font-serif text-lg font-bold text-on-surface">Cycle Length Trends</h4>
          
          <div className="flex items-end justify-between h-36 gap-2.5 px-2 mt-4">
            {trends.map((t) => (
              <div
                key={t.name}
                className="flex flex-col items-center flex-1 cursor-pointer"
                onMouseEnter={() => setSelectedMonthTrend(`${t.name}: ${t.days} Days`)}
                onMouseLeave={() => setSelectedMonthTrend(null)}
              >
                <div className="w-full relative group">
                  <div
                    className="w-full bg-[#944433]/40 rounded-t-lg chart-bar hover:bg-[#944433] transition-all"
                    style={{ height: t.height, minHeight: '10%' }}
                  />
                  {/* Tooltip trigger */}
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 scale-0 group-hover:scale-100 transition-transform bg-on-surface text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm whitespace-nowrap z-10">
                    {t.days} Days
                  </div>
                </div>
                <p className="text-xs font-bold text-on-surface-variant/75 mt-3">{t.name}</p>
              </div>
            ))}
          </div>
          
          <div className="mt-5 pt-4 border-t border-outline-variant/30 flex justify-between items-center text-sans">
            <div>
              <p className="text-xs text-on-surface-variant font-medium leading-none font-sans">Average Length</p>
              <p className="text-xl font-bold font-serif text-primary mt-1">29 Days</p>
            </div>
            {selectedMonthTrend && (
              <span className="text-[10px] font-bold uppercase text-secondary bg-secondary-container/40 px-2.5 py-0.5 rounded-full font-sans">
                {selectedMonthTrend}
              </span>
            )}
          </div>
        </div>

      </div>

      {/* Symptom Frequency Heatmap Table card */}
      <section className="bg-surface-container rounded-[28px] p-6 shadow-sm border border-outline-variant/10">
        <div className="flex flex-col md:flex-row md:items-center justify-between mb-6 gap-3">
          <div>
            <h4 className="font-serif text-lg font-bold text-on-surface">Symptom Frequency Heatmap</h4>
            <p className="text-xs text-on-surface-variant font-medium">Correlation between mental and physical wellbeing.</p>
          </div>
          
          <div className="flex gap-3 text-[10px] font-bold text-on-surface-variant/85 uppercase tracking-wider font-sans">
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#fcf9f4] border border-[#e5e2dd]" /> Low
            </span>
            <span className="flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#944433]" /> High-Level
            </span>
          </div>
        </div>

        {/* Scrollable grid representation of symptoms heatmap */}
        <div className="overflow-x-auto scrollbar-hide -mx-2 px-2">
          <table className="w-full min-w-[700px] border-separate border-spacing-x-2 border-spacing-y-3 font-sans">
            <thead>
              <tr className="text-left text-xs font-bold text-on-surface-variant/80 uppercase tracking-widest leading-none">
                <th className="w-36 pb-1">Symptom</th>
                <th className="text-center pb-1">Menstrual</th>
                <th className="text-center pb-1">Follicular</th>
                <th className="text-center pb-1">Ovulatory</th>
                <th className="text-center pb-1">Luteal</th>
              </tr>
            </thead>
            <tbody>
              {heatMapData.map((row) => (
                <tr key={row.symptom} className="hover:bg-surface-container-high/20 transition-all rounded-xl">
                  {/* Row heading */}
                  <td className="font-semibold text-xs text-on-surface-variant flex items-center gap-2 py-2 select-none">
                    <span className="text-lg" role="img" aria-label={row.symptom}>{row.emoji}</span>
                    {row.symptom}
                  </td>
                  
                  {/* Heatmap cells */}
                  {row.cols.map((col, idx) => (
                    <td key={idx} className="p-0 text-center">
                      <div
                        className={`h-11 rounded-xl flex items-center justify-center transition-all duration-300 font-bold text-xs relative overflow-hidden group border border-outline-variant/10 hover:shadow-xs cursor-default ${
                          col.isHigh
                            ? 'bg-[#944433] text-white'
                            : 'bg-warm-gray bg-[#fbf8f5] text-on-surface-variant'
                        } ${col.opacity}`}
                      >
                        <span className="z-10">{col.percent}</span>
                        {/* Interactive overlay on hover */}
                        <div className="absolute inset-0 bg-black/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                      </div>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Health Summary & Recommendations Bento */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Lunar Rhythm Status */}
        <div className="bg-tertiary-fixed rounded-[28px] p-6 shadow-sm border border-tertiary/10 flex flex-col justify-between min-h-[220px]">
          <div className="space-y-2">
            <h4 className="font-serif text-lg font-bold text-on-tertiary-fixed">Lunar Rhythm Status</h4>
            <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed font-sans font-medium">
              Your hormonal fluctuations are currently tracking with a 92% consistency compared to your 6-month average. Your cycle is perfectly rhythmic and predictable.
            </p>
          </div>
          
          <div className="flex items-center gap-3 mt-4">
            <div className="w-14 h-14 rounded-full border-4 border-on-tertiary-fixed-variant/15 flex items-center justify-center bg-white/20 select-none shadow-inner">
              <span className="text-2xl select-none" role="img" aria-label="Bedtime">🌙</span>
            </div>
            <div>
              <p className="text-sm font-bold text-on-tertiary-fixed font-serif leading-tight">Waxing Gibbous Phase</p>
              <p className="text-[11px] text-on-tertiary-fixed-variant font-medium">Energy levels are currently peak</p>
            </div>
          </div>
        </div>

        {/* Customized Recommendation list */}
        <div className="bg-surface-container-high rounded-[28px] p-6 shadow-sm border border-outline-variant/30 flex flex-col justify-between min-h-[220px]">
          <h4 className="font-serif text-lg font-bold text-on-surface mb-3">Recommended for You</h4>
          
          <div className="space-y-3 flex-1 flex flex-col justify-center">
            {/* Recommendation 1 */}
            <div className="flex items-start gap-3 p-3 bg-white rounded-2xl border border-outline-variant/10 shadow-xs hover:shadow transition-shadow">
              <div className="bg-[#944433]/15 p-2 rounded-xl text-primary select-none flex items-center justify-center">
                <span className="text-sm select-none">🍛</span>
              </div>
              <div className="font-sans leading-normal">
                <p className="text-xs font-bold text-on-surface">Iron-Rich Prep</p>
                <p className="text-[11px] text-on-surface-variant max-w-xs leading-tight">Focus on organic leafy greens and organic lentils starting in 3 days.</p>
              </div>
            </div>

            {/* Recommendation 2 */}
            <div className="flex items-start gap-4 p-3 bg-white rounded-2xl border border-outline-variant/10 shadow-xs hover:shadow transition-shadow">
              <div className="bg-[#944433]/15 p-2 rounded-xl text-secondary select-none flex items-center justify-center">
                <span className="text-sm select-none">🧘</span>
              </div>
              <div className="font-sans leading-normal">
                <p className="text-xs font-bold text-on-surface">Restorative Yoga</p>
                <p className="text-[11px] text-on-surface-variant max-w-xs leading-tight">Gentle hip openers will safely support transition of luteal fatigue.</p>
              </div>
            </div>
          </div>
        </div>

      </div>

      {/* PDF Export Success Modal dialog */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full shadow-2xl border border-outline-variant/30 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-surface-container-high">
              <div className="flex items-center gap-2 text-primary">
                <span className="text-sm select-none">📄</span>
                <h3 className="font-serif text-base font-bold">Luna - Wellness PDF Export</h3>
              </div>
              <button 
                onClick={() => setShowExportModal(false)}
                className="text-on-surface-variant/70 hover:text-primary cursor-pointer p-1"
                aria-label="Close"
              >
                <span className="text-xs select-none">❌</span>
              </button>
            </div>
            
            <div className="p-4 bg-surface-container-low rounded-2xl space-y-2 border border-outline-variant/20 text-xs font-sans leading-relaxed text-on-surface-variant">
              <div className="flex justify-between text-[11px] font-bold text-primary mb-1 uppercase tracking-wider">
                <span>Subject: Maya V.</span>
                <span>Date: May 2026</span>
              </div>
              <p>
                This clinical-grade summary represents wellness cycle insights spanning <strong>September 2023 - May 2026</strong>. 
                Luna has calculated your average cycle threshold at <strong>28 Days</strong> with an average bleeding period of <strong>5 Days</strong>. 
                Your hormonal trends track with a remarkable <strong>92% predictability rating</strong>.
              </p>
              <div className="bg-white p-2.5 rounded-lg border border-outline-variant/10 text-[10px] space-y-1">
                <p className="font-bold text-on-surface">Key Symptom Observations:</p>
                <p>• <strong>Bloating Intensity:</strong> Peaks 85% during Menstrual entry states.</p>
                <p>• <strong>Fatigue Fluctuations:</strong> Clinically correlates with 92% Luteal phase entries.</p>
                <p>• <strong>Body Pain Scan Mapping:</strong> Consistent lower-pelvis nodes triggered on Cycle Day 1 &amp; 2.</p>
              </div>
            </div>

            {downloadSuccess && (
              <div className="p-3 bg-green-50 text-green-800 rounded-xl text-center text-xs font-bold font-sans animate-bounce border border-green-100">
                ✨ Report downloaded successfully (Luna_Maya_Report.pdf)
              </div>
            )}

            {!downloadSuccess && (
              <div className="text-[10px] italic text-center text-on-surface-variant/60">
                *Ready for clinical consultation. Safe key encryption is locked.
              </div>
            )}

            <div className="flex gap-2 pt-2 font-sans">
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 py-2.5 border border-outline-variant text-xs font-bold text-on-surface-variant hover:bg-neutral-50 rounded-xl transition-all active:scale-95 cursor-pointer text-center"
              >
                Cancel
              </button>
              <button
                onClick={triggerDownloadAction}
                className="flex-1 py-2.5 bg-[#944433] text-white hover:bg-[#b25c49] text-xs font-bold rounded-xl transition-all active:scale-95 shadow cursor-pointer text-center"
              >
                Download PDF
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
