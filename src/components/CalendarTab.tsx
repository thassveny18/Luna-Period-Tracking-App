/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { LogEntry, CyclePhase, getPhaseForDateWithConfig, CycleConfig, getEmoji } from '../types';

interface CalendarTabProps {
  selectedDate: string;
  onDateChange: (date: string) => void;
  logs: LogEntry[];
  config: CycleConfig;
  onNavigateToLog: () => void;
}

export default function CalendarTab({
  selectedDate,
  onDateChange,
  logs,
  config,
  onNavigateToLog,
}: CalendarTabProps) {
  const [activeGoal, setActiveGoal] = useState<'wellness' | 'conception' | 'contraception'>('wellness');
  
  // Parse year and month from the current selectedDate so that starting month matches the active day (May 2026)
  const initialDate = new Date(selectedDate + 'T12:00:00');
  const [currentYear, setCurrentYear] = useState(initialDate.getFullYear() || 2026);
  const [currentMonth, setCurrentMonth] = useState(initialDate.getMonth() !== undefined ? initialDate.getMonth() : 4);

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  // Actual Calendar Days Generator
  const generateDaysForCurrentMonth = () => {
    const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
    const firstDayIndex = new Date(currentYear, currentMonth, 1).getDay(); // Day of week (0 = Sunday, etc)
    const list: { dayNum: number; dateStr: string; isPeak?: boolean; hasPeriodDot?: boolean; label: string }[] = [];

    // Empty lead cells
    for (let i = 0; i < firstDayIndex; i++) {
      list.push({ dayNum: 0, dateStr: '', label: '' });
    }

    // Days representation
    for (let d = 1; d <= daysInMonth; d++) {
      const monthStr = (currentMonth + 1) < 10 ? `0${currentMonth + 1}` : `${currentMonth + 1}`;
      const dayStr = d < 10 ? `0${d}` : `${d}`;
      const dateStr = `${currentYear}-${monthStr}-${dayStr}`;
      
      const phase = getPhaseForDateWithConfig(dateStr, config);
      const isPeak = phase === 'ovulatory'; // peak fertile window
      
      // Look up if any log for this date indicates flow
      const dayLog = logs.find((l) => l.date === dateStr);
      const hasPeriodDot = dayLog ? (dayLog.flowLevel !== 'None') : (phase === 'menstrual');

      list.push({
        dayNum: d,
        dateStr,
        isPeak,
        hasPeriodDot,
        label: d.toString()
      });
    }

    return list;
  };

  const days = generateDaysForCurrentMonth();

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((y) => y - 1);
    } else {
      setCurrentMonth((m) => m - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((y) => y + 1);
    } else {
      setCurrentMonth((m) => m + 1);
    }
  };

  // Find the log of the selected date to display
  const selectedLog = logs.find((l) => l.date === selectedDate);
  const selectedPhase = getPhaseForDateWithConfig(selectedDate, config);

  const getPhaseStyles = (dateStr: string, phase: CyclePhase) => {
    if (!dateStr) return '';
    const day = parseInt(dateStr.split('-')[2], 10);
    
    // Prediction styling border for future calendar dates
    const isPredicted = day >= 19;
    const isToday = dateStr === '2026-05-21';
    let baseStyles = '';

    switch (phase) {
      case 'menstrual':
        baseStyles = 'bg-primary text-white shadow-sm';
        break;
      case 'follicular':
        baseStyles = 'bg-[#e3eff2] text-[#2c535e] border border-[#d2e4e8]';
        break;
      case 'ovulatory':
        baseStyles = 'bg-[#725365] text-white opacity-95';
        break;
      case 'luteal':
      default:
        baseStyles = 'bg-[#fcfaf7] text-[#55433f] border border-outline-variant/10';
        break;
    }

    if (isPredicted) {
      baseStyles += ' predicted-border';
    }

    if (isToday) {
      baseStyles += ' ring-2 ring-[#7d525f] ring-offset-1 scale-102';
    }

    return baseStyles;
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Hero Header & Focus Goal Toggle */}
      <section className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-1">
          <p className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none">
            {getEmoji('calendar_today')} Your Rhythm Sanctuary
          </p>
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrevMonth}
              className="p-2 bg-white hover:bg-neutral-100 rounded-lg text-xs font-bold border border-outline-variant/30 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              aria-label="Previous Month"
            >
              ◀️
            </button>
            <h2 className="font-serif text-2xl font-bold text-on-surface min-w-[160px] text-center">
              {monthNames[currentMonth]} {currentYear}
            </h2>
            <button
              onClick={handleNextMonth}
              className="p-2 bg-white hover:bg-neutral-100 rounded-lg text-xs font-bold border border-outline-variant/30 flex items-center justify-center cursor-pointer active:scale-95 transition-transform"
              aria-label="Next Month"
            >
              ▶️
            </button>
          </div>
        </div>
        
        <div className="bg-surface-container-high p-1 rounded-full flex items-center gap-1 w-full md:w-auto font-sans shadow-inner">
          {(['wellness', 'conception', 'contraception'] as const).map((goal) => (
            <button
              key={goal}
              onClick={() => setActiveGoal(goal)}
              className={`flex-1 md:flex-none px-4 py-2 rounded-full text-xs font-bold capitalize transition-all duration-200 cursor-pointer ${
                activeGoal === goal
                  ? 'bg-primary text-white shadow'
                  : 'text-on-surface-variant/80 hover:bg-surface-container-highest/50'
              }`}
            >
              {goal}
            </button>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Main Calendar Card */}
        <section className="lg:col-span-8 bg-white rounded-3xl p-5 shadow-[0_4px_24px_0_rgba(59,33,49,0.06)] border border-surface-container/60">
          {/* Weekday Labels */}
          <div className="grid grid-cols-7 mb-4">
            {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((wd, idx) => (
              <div key={idx} className="text-center text-xs font-bold text-on-surface-variant/70 uppercase tracking-wider py-1.5 opacity-80">
                {wd}
              </div>
            ))}
          </div>

          {/* Days Grid */}
          <div className="grid grid-cols-7 gap-2.5">
            {days.map((dayItem, index) => {
              if (dayItem.dayNum === 0) {
                return <div key={`empty-${index}`} className="aspect-square" />;
              }

              const isSelected = selectedDate === dayItem.dateStr;
              const datePhase = getPhaseForDateWithConfig(dayItem.dateStr, config);
              const isToday = dayItem.dateStr === '2026-05-21';

              return (
                <button
                  key={`day-${dayItem.dayNum}`}
                  onClick={() => onDateChange(dayItem.dateStr)}
                  className={`aspect-square rounded-xl flex flex-col items-center justify-center relative hover:scale-[1.03] transition-all duration-150 cursor-pointer group ${getPhaseStyles(
                    dayItem.dateStr,
                    datePhase
                  )} ${
                    isSelected
                      ? 'ring-2 ring-[#7d525f] ring-offset-1 scale-102 font-extrabold shadow-md'
                      : ''
                  }`}
                  id={`cal-day-${dayItem.dayNum}`}
                >
                  <span className="text-xs font-semibold">{dayItem.dayNum}</span>
                  
                  {isToday && (
                    <span className="absolute top-[2px] right-[2px] bg-white text-primary text-[7px] font-bold px-[3.5px] py-[1px] rounded-full scale-90 border border-primary/20 pointer-events-none shadow-xs">
                      Today
                    </span>
                  )}

                  {/* Flow level dot inside day */}
                  {dayItem.hasPeriodDot && (
                    <div className="absolute bottom-1 w-2 h-2 text-center text-[8px] flex items-center justify-center">
                      🔴
                    </div>
                  )}

                  {/* Peak icon inside day */}
                  {dayItem.isPeak && !dayItem.hasPeriodDot && (
                    <div className="absolute bottom-1 w-2.5 h-2.5 text-center text-[8px] flex items-center justify-center">
                      ✨
                    </div>
                  )}
                </button>
              );
            })}
          </div>

          {/* Legend Definitions */}
          <div className="mt-6 flex flex-wrap gap-4 pt-5 border-t border-surface-container/80 items-center justify-between text-[10px] font-bold text-on-surface-variant/80 uppercase tracking-widest font-sans">
            <div className="flex items-center gap-1.5 cursor-help">
              <div className="w-3.5 h-3.5 rounded-md bg-primary" />
              <span>Menstrual</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-help">
              <div className="w-3.5 h-3.5 rounded-md bg-[#e3eff2] border border-[#d2e4e8]" />
              <span>Follicular</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-help">
              <div className="w-3.5 h-3.5 rounded-md bg-[#725365]" />
              <span>Ovulatory</span>
            </div>
            <div className="flex items-center gap-1.5 cursor-help">
              <div className="w-3.5 h-3.5 rounded-md bg-[#fcfaf7] border border-outline-variant" />
              <span>Luteal</span>
            </div>
            <div className="flex items-center gap-2 border-l border-surface-container pl-4">
              <span>🔴 Flow</span>
              <span>✨ Peak</span>
            </div>
          </div>
        </section>

        {/* Selected Date Context & Logs Panel */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Active Context Helper phase advice */}
          <div className="bg-primary-container text-white p-6 rounded-3xl shadow-sm relative overflow-hidden flex flex-col justify-between">
            <div className="relative z-10 space-y-2">
              <h3 className="font-serif text-lg font-bold leading-tight flex items-center gap-2">
                <span>{getEmoji('bedtime')}</span>
                <span>{selectedDate === '2026-05-21' ? 'Cycle Day 1' : `Selected Day: ${selectedDate}`}</span>
              </h3>
              <p className="text-xs opacity-90 leading-relaxed font-sans max-w-sm">
                {selectedPhase === 'menstrual' && 'Your menstrual phase has begun. Focus on full rest and gentle stretching movement today.'}
                {selectedPhase === 'follicular' && 'Estrogen waves are steadily building. Ideal to start structural drafts or complex collaborative discussions.'}
                {selectedPhase === 'ovulatory' && 'Peak ovulation energy surges today. A great window for hard presentations, intense physical matches, and high output.'}
                {selectedPhase === 'luteal' && 'A calming lunar transition occurs. Focus on grounding acts, steady details, self-love habits, and nourishing foods.'}
              </p>
              
              <div className="flex items-center gap-1.5 bg-white/20 backdrop-blur-md px-3.5 py-1 rounded-full w-fit mt-1 border border-white/10 shadow-xs">
                <span className="text-[11px]">{getEmoji('auto_awesome')}</span>
                <span className="text-[10px] font-bold uppercase tracking-wider">Dynamic Prediction</span>
              </div>
            </div>
            
            {/* Dec decoration blur circle */}
            <div className="absolute -right-10 -bottom-10 w-36 h-36 bg-white/5 rounded-full blur-2xl" />
          </div>

          {/* Rhythm Variance info banner */}
          <div className="bg-surface-container p-5 rounded-2xl border border-outline-variant/30 flex gap-3 h-auto items-start">
            <span className="text-2xl select-none" role="img" aria-label="History">📈</span>
            <div>
              <h4 className="text-xs font-bold text-on-surface uppercase tracking-wider mb-0.5">Rhythm Variance</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed font-medium">
                Your history shows fluctuating cycle lengths (24–42 days). This natural variation is part of your unique transition.
              </p>
            </div>
          </div>

          {/* Today's Stats Logs Quick View */}
          <div className="bg-surface-container-low p-5 rounded-2xl border border-surface-container-high/65 flex flex-col">
            <div className="flex justify-between items-center mb-3">
              <h4 className="text-[11px] font-bold text-on-surface uppercase tracking-wider">
                Logs on Day
              </h4>
              <button
                onClick={onNavigateToLog}
                className="text-primary font-bold text-xs hover:opacity-80 transition-opacity cursor-pointer flex items-center gap-1 font-sans"
              >
                <span>{getEmoji('add_circle')}</span> Edit
              </button>
            </div>

            {selectedLog ? (
              <div className="space-y-2 font-sans">
                {/* Flow quick stat */}
                <div className="flex items-center justify-between p-2.5 bg-background rounded-xl border border-outline-variant/10 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-xs transition-shadow">
                  <div className="flex items-center gap-2">
                    <span className="text-sm select-none">{getEmoji('water_drop')}</span>
                    <span className="text-xs font-semibold text-on-surface">Flow</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container">
                    {selectedLog.flowLevel}
                  </span>
                </div>
                {/* Mood quick stat */}
                <div className="flex items-center justify-between p-2.5 bg-background rounded-xl border border-outline-variant/10 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-xs transition-shadow">
                  <div className="flex items-center gap-2">
                    <span className="text-sm select-none">{getEmoji('mood')}</span>
                    <span className="text-xs font-semibold text-on-surface">Mood</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container">
                    {selectedLog.moodLevel}
                  </span>
                </div>
                {/* Temp quick stat */}
                <div className="flex items-center justify-between p-2.5 bg-background rounded-xl border border-outline-variant/10 shadow-[0_2px_8px_rgba(0,0,0,0.01)] hover:shadow-xs transition-shadow">
                  <div className="flex items-center gap-2">
                    <span className="text-sm select-none">🌡️</span>
                    <span className="text-xs font-semibold text-on-surface">Basal Temp</span>
                  </div>
                  <span className="text-[10px] font-bold uppercase bg-secondary-container px-3 py-1 rounded-full text-on-secondary-container flex items-center gap-1">
                    {selectedLog.basalTemp ? `${selectedLog.basalTemp}°F` : '97.4°F'}
                  </span>
                </div>
              </div>
            ) : (
              <div className="py-4 text-center space-y-2">
                <p className="text-xs text-on-surface-variant/70 italic">No logs recorded for {selectedDate}.</p>
                <button
                  onClick={onNavigateToLog}
                  className="px-4 py-1.5 bg-background hover:bg-neutral-100 border border-outline-variant text-[10px] font-bold rounded-full text-primary transition-all active:scale-95 cursor-pointer shadow-xs flex items-center justify-center gap-1 mx-auto"
                >
                  <span>{getEmoji('add_circle')}</span> Create Log Today
                </button>
              </div>
            )}
          </div>
        </aside>
      </div>

      {/* Monthly Summary Statistics Bento Grid */}
      <section className="space-y-4">
        <h3 className="font-serif text-lg font-bold text-on-surface">Cycle Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          <div className="bg-surface-container-highest p-5 rounded-3xl flex flex-col justify-between h-40 group hover:bg-primary-container hover:text-white transition-all duration-300 shadow-sm border border-transparent hover:border-primary/20">
            <span className="text-2xl select-none" role="img" aria-label="Calendar">📅</span>
            <div>
              <p className="text-3xl font-serif font-bold text-on-surface group-hover:text-white transition-colors">
                {config.cycleLength}
              </p>
              <p className="text-[10px] font-bold text-on-surface-variant group-hover:text-white/80 transition-colors mt-0.5 uppercase tracking-wider">
                Average Cycle Length
              </p>
            </div>
          </div>
          
          <div className="bg-surface-container-high p-5 rounded-3xl flex flex-col justify-between h-40 group hover:border-[#7d525f] border border-transparent shadow-sm">
            <span className="text-2xl select-none" role="img" aria-label="Vintage">🌸</span>
            <div>
              <p className="text-3xl font-serif font-bold text-on-surface">
                {config.periodLength}
              </p>
              <p className="text-[10px] font-bold text-on-surface-variant mt-0.5 uppercase tracking-wider">
                Average Period Duration
              </p>
            </div>
          </div>
          
          <div className="bg-surface-container-low p-5 rounded-3xl flex flex-col justify-between h-40 border border-outline-variant/30 shadow-sm">
            <span className="text-2xl select-none" role="img" aria-label="Stats">📊</span>
            <div>
              <div className="flex items-center gap-1.5">
                <p className="text-3xl font-serif font-bold text-on-surface">
                  89%
                </p>
                <span className="text-sm select-none">📈</span>
              </div>
              <p className="text-[10px] font-bold text-on-surface-variant mt-0.5 uppercase tracking-wider">
                Prediction Consistency
              </p>
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
