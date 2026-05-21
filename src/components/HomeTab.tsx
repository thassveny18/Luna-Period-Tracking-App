/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { getPhaseForDateWithConfig, getPhaseLabel, SymptomKey, LogEntry, SYMPTOMS_LIST, CycleConfig } from '../types';

interface HomeTabProps {
  selectedDate: string;
  logs: LogEntry[];
  config: CycleConfig;
  onNavigateToLog: () => void;
  onNavigateToInsights: () => void;
}

export default function HomeTab({
  selectedDate,
  logs,
  config,
  onNavigateToLog,
  onNavigateToInsights,
}: HomeTabProps) {
  const [showInsightModal, setShowInsightModal] = useState(false);
  const activePhase = getPhaseForDateWithConfig(selectedDate, config);
  
  // Find current log if exists
  const todayLog = logs.find((l) => l.date === selectedDate);
  
  // Custom definitions based on current selected phase
  const getPhaseData = () => {
    switch (activePhase) {
      case 'menstrual':
        return {
          phaseLabel: 'Menstrual Phase',
          dayText: 'Day 1',
          daysLeft: `${config.periodLength} days remaining`,
          progressPercent: 12,
          energy: 'Gentle Energy',
          energyDetail: 'Listen to your body',
          mood: 'Quiet & Introspective',
          insight: 'Your estrogen and progesterone are low. A grand time for quiet rest, warm teas, and soft boundaries.',
          workout: 'Rest or Yin Yoga',
          workoutDesc: 'Super low impact style to nourish your slow energy today.',
          fuel: 'Iron-rich broths & seeds',
          fuelDesc: 'Focus on warm, iron-dense foods to restore essential minerals.',
        };
      case 'follicular':
        return {
          phaseLabel: 'Follicular Phase',
          dayText: 'Day 8',
          daysLeft: `${Math.max(1, Math.floor(config.cycleLength * 0.45) - config.periodLength)} days remaining`,
          progressPercent: 40,
          energy: 'Rising Energy',
          energyDetail: 'Optimism is peaking',
          mood: 'Social & Creative',
          insight: 'Your estrogen is steadily building! Tap into this phase' + "'" + 's natural brainstorm potential and say yes to social invites.',
          workout: 'Brisk Walks or Pilates',
          workoutDesc: 'Moderate cardiovascular movement matching your rising physical drive.',
          fuel: 'Fresh salads & fermented foods',
          fuelDesc: 'Light foods that support liver metabolism of growing hormones.',
        };
      case 'ovulatory':
        return {
          phaseLabel: 'Ovulatory Phase',
          dayText: 'Day 14',
          daysLeft: `${Math.max(1, Math.floor(config.cycleLength * 0.15))} days remaining`,
          progressPercent: 65,
          energy: 'Peak Energy',
          energyDetail: 'Radiating magnetic power',
          mood: 'Vibrant & Confident',
          insight: 'Estrogen peaks today! Great day for hard conversations, creative presentations, or demanding strength sessions.',
          workout: 'HIIT or Strength Training',
          workoutDesc: 'Power through dynamic movements to honor peak endurance.',
          fuel: 'Anti-inflammatory inputs',
          fuelDesc: 'High-antioxidant fruits and brassica veggies to assist hormone paths.',
        };
      case 'luteal':
      default:
        return {
          phaseLabel: 'Luteal Phase',
          dayText: 'Day 22',
          daysLeft: 'Steady state remaining',
          progressPercent: 88,
          energy: 'Steady Energy',
          energyDetail: 'Grounding yourself',
          mood: 'Calm & Reflective',
          insight: 'Your estrogen peaks today — great day for hard conversations or creative work. Progesterone will soon take the lead.',
          workout: 'Pilates or Yoga',
          workoutDesc: 'Low impact movement to honor your steady energy levels today.',
          fuel: 'Leafy greens & complex carbs',
          fuelDesc: 'Magnesium-rich foods to support hormone balance and mood.',
        };
    }
  };

  const phaseData = getPhaseData();

  // Progress ring variables
  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (phaseData.progressPercent / 100) * circumference;

  return (
    <div className="space-y-6 pb-28">
      {/* Decorative Blur Background Element */}
      <div className="absolute top-20 right-10 -z-10 w-44 h-44 bg-primary-fixed/20 blur-3xl rounded-full"></div>
      
      {/* Date Switch Indicator Banner */}
      <div className="p-3 bg-surface-container rounded-2xl flex items-center justify-between text-on-surface">
        <div className="flex items-center gap-2">
          <span className="text-xl select-none" role="img" aria-label="Event">📅</span>
          <span className="text-xs font-semibold">Viewing details for: <strong className="text-primary">{selectedDate}</strong></span>
        </div>
        <button 
          onClick={onNavigateToLog} 
          className="text-xs text-primary font-bold bg-white/80 hover:bg-white px-3.5 py-1.5 rounded-full shadow-sm cursor-pointer border border-outline-variant/30 active:scale-95 transition-transform"
        >
          Add Log
        </button>
      </div>

      {/* The Moon Wheel Section */}
      <section className="flex flex-col items-center justify-center py-6 relative overflow-hidden">
        <div className="absolute -z-10 w-64 h-64 bg-primary-fixed opacity-15 blur-3xl rounded-full top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"></div>
        
        <div className="relative w-72 h-72 flex items-center justify-center">
          {/* Outer Progress Ring SVG representing lunar path */}
          <svg className="absolute w-full h-full -rotate-90 scale-95" viewBox="0 0 100 100">
            <circle
              className="text-surface-container-highest"
              cx="50"
              cy="50"
              fill="none"
              r={radius}
              stroke="currentColor"
              strokeWidth="2"
            />
            <circle
              className="text-primary transition-all duration-750 ease-out"
              cx="50"
              cy="50"
              fill="none"
              r={radius}
              stroke="currentColor"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              strokeLinecap="round"
              strokeWidth="3.5"
            />
          </svg>
          
          {/* Inner Glow Moon Element */}
          <div className="w-56 h-56 rounded-full moon-gradient glow-subtle flex flex-col items-center justify-center text-center p-8 border-4 border-surface-bright shadow-inner cursor-pointer hover:scale-[1.02] active:scale-[0.99] transition-all duration-300">
            <span className="text-[11px] font-bold text-on-secondary-fixed-variant tracking-widest uppercase mb-1 drop-shadow-sm">
              {phaseData.phaseLabel}
            </span>
            <span className="font-serif text-5xl font-bold text-on-secondary-fixed leading-none my-1">
              🌙
            </span>
            <span className="text-xs tracking-wider text-on-secondary-fixed-variant/95 italic font-medium leading-normal prose">
              {todayLog?.flowLevel !== 'None' && todayLog?.flowLevel ? 'phase started' : phaseData.daysLeft}
            </span>
          </div>
          
          {/* Floating Decor Stars (Representing cycle milestones) */}
          <div className="absolute top-4 right-8 w-2 h-2 rounded-full bg-secondary drop-shadow"></div>
          <div className="absolute bottom-12 left-4 w-3.5 h-3.5 rounded-full bg-primary-container/40"></div>
          <div className="absolute top-24 left-10 w-1.5 h-1.5 rounded-full bg-tertiary"></div>
        </div>
      </section>

      {/* Energy & Mood Bento Grid */}
      <section className="grid grid-cols-2 gap-4">
        <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20 hover:border-outline transition-all glow-subtle shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center gap-2 text-primary">
            <span className="text-xl select-none" role="img" aria-label="Energy">⚡</span>
            <h3 className="text-[10px] font-bold uppercase tracking-wider">Energy</h3>
          </div>
          <div>
            <p className="text-sm font-bold text-on-surface font-serif mt-1">{phaseData.energy}</p>
            <p className="text-[10px] text-on-surface-variant/70 leading-none">{phaseData.energyDetail}</p>
          </div>
        </div>
        
        <div className="bg-surface-container-low p-4 rounded-2xl border border-outline-variant/20 hover:border-outline transition-all glow-subtle shadow-sm flex flex-col justify-between min-h-[110px]">
          <div className="flex items-center gap-2 text-secondary">
            <span className="text-xl select-none" role="img" aria-label="Mood">🌸</span>
            <h3 className="text-[10px] font-bold uppercase tracking-wider">Mood</h3>
          </div>
          <div>
            <p className="text-sm font-bold text-on-surface font-serif mt-1">{todayLog?.moodLevel ? todayLog.moodLevel : phaseData.mood}</p>
            <p className="text-[10px] text-on-surface-variant/70 leading-none">Balanced hormones</p>
          </div>
        </div>
      </section>

      {/* Today's Insight (Hero Card) */}
      <section>
        <div className="relative overflow-hidden bg-primary-container text-on-primary-container p-6 rounded-3xl glow-subtle group hover:shadow-md transition-all duration-300">
          <div className="absolute top-0 right-0 p-4 opacity-10 transform translate-x-4 -translate-y-4 pointer-events-none">
            <span className="text-8xl select-none">💡</span>
          </div>
          
          <div className="relative z-10 space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-lg select-none" role="img" aria-label="Insight icon">✨</span>
              <h2 className="text-[11px] font-semibold tracking-wider uppercase text-white/90">Today's Insight</h2>
            </div>
            
            <p className="font-serif text-base font-medium leading-relaxed max-w-xl text-white">
              {phaseData.insight}
            </p>
            
            <button
              onClick={() => setShowInsightModal(true)}
              className="mt-2 bg-white text-primary hover:bg-white/90 active:scale-95 px-5 py-2 rounded-full text-xs font-semibold shadow-sm transition-all cursor-pointer"
            >
              Read more
            </button>
          </div>
        </div>
      </section>

      {/* Cycle Syncing Advice Section */}
      <section className="space-y-4">
        <div className="flex justify-between items-end">
          <h2 className="font-serif text-xl font-bold text-on-surface">Cycle Syncing</h2>
          <button 
            onClick={onNavigateToInsights} 
            className="text-xs font-bold text-primary hover:opacity-80 transition-opacity cursor-pointer"
          >
            View all
          </button>
        </div>
        
        <div className="flex overflow-x-auto gap-4 pb-4 scrollbar-hide -mx-1 px-1">
          {/* Workout Card */}
          <div className="min-w-[280px] max-w-[280px] bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col group hover:shadow-md transition-all">
            <div className="h-40 relative overflow-hidden">
              <img
                alt="Pilates Workout"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuCV7oIVHm0_EYNs8ZyJCxJ8piZg2BfVp-OxMzEhhEh5Ze0nJulVahv16Pz8g2-xl9W2uYLw3sEP0VlMiqrB0Owzpnwbx7eA4D5bp2QP3bNZmsG4IREtLZYu2jGQmx-7lz8Sc4V5U2u34cJsvSglKAVhlaFXczf2sEgu_DDeNJNccRdeNfPjdUBHWbJY0PfqrFOAuxKtts1tPJg0vDyyDm0vNoJ9ILfYVxp6MiE8_BYSn2yNCup3YZDFrTEAVBRKxhXKWt8JrKT-rQ"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-secondary font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <span className="select-none">🏋️</span>
                Workout
              </div>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-serif text-sm font-bold text-on-surface">{phaseData.workout}</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                {phaseData.workoutDesc}
              </p>
            </div>
          </div>

          {/* Fuel Card */}
          <div className="min-w-[280px] max-w-[280px] bg-white rounded-2xl overflow-hidden shadow-sm border border-outline-variant/30 flex flex-col group hover:shadow-md transition-all">
            <div className="h-40 relative overflow-hidden">
              <img
                alt="Healthy Fuel"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBCHzdu-OHUSxw7FfNBLYm9YvoOMogIqIYpX6zF80EfzRkjcT4n4wM2JtS2js7WWT781A139KnJGnV32yVBvRMbU4b_dNH6OfqgmSg88QWv8OdoKUFKQ76o-wV2EH_N2ENMNyF-b4oCJmtBNLxdY0OG-7Y1VkUpdHNRirc782BwWU8fFNbfGhH9tbPXm9EOfrZxjNGxytzk5XwryI4pWvDCzrx6OaPb9ULHZZBc3kYjHzzKtYKwCEBzg-Nyk3KAkCFIQrRJE38giA"
                referrerPolicy="no-referrer"
              />
              <div className="absolute top-2.5 left-2.5 bg-white/95 backdrop-blur-sm px-3 py-1 rounded-full text-primary font-bold text-[10px] uppercase tracking-wider flex items-center gap-1.5 shadow-sm">
                <span className="select-none">🍴</span>
                Fuel
              </div>
            </div>
            <div className="p-4 space-y-1">
              <h4 className="font-serif text-sm font-bold text-on-surface">{phaseData.fuel}</h4>
              <p className="text-[11px] text-on-surface-variant leading-relaxed">
                {phaseData.fuelDesc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Aesthetic Quote or Space Divider */}
      <section className="py-6 text-center italic text-on-surface-variant/65">
        <p className="text-xs font-light">"The moon does not fight the transition of her phases."</p>
      </section>

      {/* Modal Slideover / Popup overlay for detailed health insight */}
      {showInsightModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs transition-all">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-outline-variant/30 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-surface-container-high">
              <div className="flex items-center gap-2 text-primary">
                <span className="text-base select-none">✨</span>
                <h3 className="font-serif text-sm font-bold">{getPhaseLabel(activePhase)}</h3>
              </div>
              <button 
                onClick={() => setShowInsightModal(false)}
                className="text-on-surface-variant/70 hover:text-primary cursor-pointer p-1"
                aria-label="Close"
              >
                <span className="text-sm select-none">❌</span>
              </button>
            </div>
            <p className="text-[11px] text-on-surface-variant/90 leading-relaxed font-sans">
              During the <strong>{phaseData.phaseLabel}</strong>, your body undergoes critical systemic waves. 
              {activePhase === 'menstrual' && " Estrogen starts down low. This naturally drops heat and metabolism, meaning your body favors slow cellular restoration. This is the optimal time to schedule self-reflection, enjoy warm iron-dense foods, and perform low-impact Yin or Restoratives."}
              {activePhase === 'follicular' && " Estrogen is rebuilding, firing up neurotransmitters that drive social confidence, visual memory, and optimism. It's an excellent period for dynamic work meetings, brainstorming, aerobic workouts, and seed-cycling strategies."}
              {activePhase === 'ovulatory' && " Estrogen levels peak alongside luteinizing hormone (LH), raising your confidence and general immune threshold. High stamina indicates robust capacity for hard conversations, creative execution, high-intensity workouts, and clean raw-food digestion."}
              {activePhase === 'luteal' && " Progesterone rises, encouraging calming responses but slowing down physical recovery cycles slightly. Great day for nesting efforts, detail-oriented task routines, yoga, and warm sweet potatoes to steady glycemic profiles."}
            </p>
            <div className="pt-2">
              <button
                onClick={() => setShowInsightModal(false)}
                className="w-full py-2.5 bg-primary text-white rounded-full font-semibold text-xs transition-all active:scale-95 shadow cursor-pointer text-center"
              >
                Understood, thank you
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
