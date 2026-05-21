/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SymptomKey, LogEntry, SYMPTOMS_LIST, IntimacyValue, getEmoji } from '../types';

interface LogTabProps {
  selectedDate: string;
  logs: LogEntry[];
  onSaveLog: (updatedLog: LogEntry) => void;
}

export default function LogTab({ selectedDate, logs, onSaveLog }: LogTabProps) {
  // Find current log if exists, otherwise instantiate default
  const existingLog = logs.find((l) => l.date === selectedDate);

  const defaultEntry = (): LogEntry => ({
    date: selectedDate,
    symptoms: [],
    painPoints: [],
    intimacy: 'none',
    journalText: '',
    medications: {
      birthControl: false,
      prenatalVitamin: true,
    },
    basalTemp: 97.4,
    flowLevel: 'None',
    moodLevel: 'Calm',
  });

  // Local state for editing changes
  const [currentEntry, setCurrentEntry] = useState<LogEntry>(defaultEntry());
  const [showSuccessAlert, setShowSuccessAlert] = useState(false);

  // Synchronize when date change occurs
  useEffect(() => {
    if (existingLog) {
      setCurrentEntry(JSON.parse(JSON.stringify(existingLog)));
    } else {
      setCurrentEntry(defaultEntry());
    }
  }, [selectedDate, existingLog]);

  const toggleSymptom = (key: SymptomKey) => {
    setCurrentEntry((prev) => {
      const exists = prev.symptoms.includes(key);
      const symptoms = exists
        ? prev.symptoms.filter((s) => s !== key)
        : [...prev.symptoms, key];
      
      // Auto-set flowLevel or moodLevel if toggled
      let flowLevel = prev.flowLevel;
      let moodLevel = prev.moodLevel;
      
      if (key === 'flow') {
        flowLevel = exists ? 'None' : 'Medium';
      }
      if (key === 'mood') {
        moodLevel = exists ? 'Calm' : 'Fatigued';
      }

      return { ...prev, symptoms, flowLevel, moodLevel };
    });
  };

  const togglePainPoint = (point: string) => {
    setCurrentEntry((prev) => {
      const painPoints = prev.painPoints.includes(point)
        ? prev.painPoints.filter((p) => p !== point)
        : [...prev.painPoints, point];
      return { ...prev, painPoints };
    });
  };

  const setIntimacy = (val: IntimacyValue) => {
    setCurrentEntry((prev) => ({ ...prev, intimacy: val }));
  };

  const setJournalText = (text: string) => {
    setCurrentEntry((prev) => ({ ...prev, journalText: text }));
  };

  const toggleMedication = (type: 'birthControl' | 'prenatalVitamin') => {
    setCurrentEntry((prev) => ({
      ...prev,
      medications: {
        ...prev.medications,
        [type]: !prev.medications[type],
      },
    }));
  };

  const handleSave = () => {
    onSaveLog(currentEntry);
    setShowSuccessAlert(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setTimeout(() => {
      setShowSuccessAlert(false);
    }, 4000);
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Top Welcome Title */}
      <section className="space-y-1">
        <h2 className="font-serif text-3xl font-bold text-on-surface">Log Today</h2>
        <p className="text-on-surface-variant font-medium text-sm">
          How are you feeling, Maya? <span className="text-primary font-bold">({selectedDate})</span>
        </p>
      </section>

      {/* Success Alert Banner */}
      {showSuccessAlert && (
        <div className="bg-primary text-white p-4 rounded-2xl flex items-center gap-3 animate-pulse shadow-md">
          <span className="text-lg select-none">✨</span>
          <div className="text-xs font-semibold flex-1">
            Log saved successfully! Statistics updated.
          </div>
          <button onClick={() => setShowSuccessAlert(false)} className="text-white hover:opacity-80 p-1 cursor-pointer">
            <span className="text-xs select-none">❌</span>
          </button>
        </div>
      )}

      {/* Symptom Grid Selection */}
      <section className="space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-on-surface-variant/80 pl-1">
          Daily Symptoms
        </h3>
        <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
          {SYMPTOMS_LIST.map((sym) => {
            const isActive = currentEntry.symptoms.includes(sym.key);
            return (
              <button
                key={sym.key}
                onClick={() => toggleSymptom(sym.key)}
                className={`flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${
                  isActive
                    ? 'bg-secondary-container text-on-secondary-container border-secondary/35 shadow-subtle scale-102 font-semibold'
                    : 'bg-surface-container hover:bg-surface-container-high border-transparent text-on-surface/90'
                }`}
                id={`sym-tile-${sym.key}`}
              >
                <span className="text-2xl mb-1.5 select-none" role="img" aria-label={sym.label}>
                  {getEmoji(sym.icon)}
                </span>
                <span className="text-[11px] font-sans">
                  {sym.label}
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Dynamic Levels Dropdown for Active Symptoms (Flow and Mood) */}
      {(currentEntry.symptoms.includes('flow') || currentEntry.symptoms.includes('mood')) && (
        <section className="p-4 bg-surface-container rounded-2xl border border-outline-variant/30 space-y-3 animate-in fade-in slide-in-from-top-2 duration-300">
          <h4 className="text-xs font-bold uppercase tracking-wider text-primary">Symptom Levels</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {currentEntry.symptoms.includes('flow') && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-on-surface-variant">Period Flow Intensity</label>
                <select
                  value={currentEntry.flowLevel}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, flowLevel: e.target.value as any }))}
                  className="w-full bg-white border border-outline-variant rounded-xl p-2.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer"
                >
                  <option value="None">None</option>
                  <option value="Light">Light Flow</option>
                  <option value="Medium">Medium Flow</option>
                  <option value="Heavy">Heavy Flow</option>
                </select>
              </div>
            )}
            {currentEntry.symptoms.includes('mood') && (
              <div className="space-y-1">
                <label className="text-xs font-semibold text-on-surface-variant">General Mood State</label>
                <select
                  value={currentEntry.moodLevel}
                  onChange={(e) => setCurrentEntry(prev => ({ ...prev, moodLevel: e.target.value as any }))}
                  className="w-full bg-white border border-outline-variant rounded-xl p-2.5 text-xs text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary cursor-pointer"
                >
                  <option value="Calm">Calm &amp; Reflective</option>
                  <option value="Happy">Happy &amp; Energetic</option>
                  <option value="Fatigued">Fatigued &amp; Low</option>
                  <option value="Irritable">Irritable &amp; Erratic</option>
                  <option value="Anxious">Anxious &amp; Nervous</option>
                </select>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Bento Grid: Body Scan & Intimacy Log */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Body Scan Card */}
        <section className="bg-surface-container-low rounded-2xl p-5 flex flex-col items-center relative overflow-hidden border border-outline-variant/20 shadow-sm">
          <div className="w-full mb-4 flex justify-between items-center text-xs">
            <h3 className="font-semibold text-on-surface-variant uppercase tracking-wider pl-1 font-sans">
              Body Scan
            </h3>
            <span className="text-primary font-semibold font-sans">Cramps / headache nodes</span>
          </div>
          
          <div className="relative w-48 h-80 opacity-90 select-none">
            {/* Outline Image Representation */}
            <div className="w-full h-full flex items-center justify-center">
              <img
                alt="Body Outline Screen Map"
                className="max-h-full grayscale contrast-125 opacity-25"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBEK7BlyL8WdiM-u46z_gN8XHtF76cW11VGYeiyAzhrWwLgG5oPf_di3DVF-3dSoUvbPgmIrV36qO8tKonPU4FS0EiZzIQZViZmCExpgpZB-ttMbarmqIW6HFAW2x4TFWAw9h4lbLgjV87iPx5FnBjqxh0ZJuRibq_OjQiFXKzIHhA31GvS5kTmb9zQ3ZoWYG5JA-U_rGmH0BcoMoSMpl-qjCkvB8huPhOOXWic-7MqnkxIPCBe3DUMIDOqwuHsyMH9dcbGk8RTSA"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Overlay Pain Node tags */}
            {/* Node 1: Head Node */}
            <button
              onClick={() => togglePainPoint('head')}
              className={`body-tag cursor-pointer ${
                currentEntry.painPoints.includes('head') ? '!bg-error ring-error/35 ring-4' : ''
              }`}
              style={{ top: '20%', left: '46%' }}
              aria-label="Head pain node"
            />
            {/* Node 2: Pelvis Left Node */}
            <button
              onClick={() => togglePainPoint('pelvis_left')}
              className={`body-tag cursor-pointer ${
                currentEntry.painPoints.includes('pelvis_left') ? '!bg-error ring-error/35 ring-4' : ''
              }`}
              style={{ top: '56%', left: '41%' }}
              aria-label="Left Pelvis pain node"
            />
            {/* Node 3: Pelvis Right Node */}
            <button
              onClick={() => togglePainPoint('pelvis_right')}
              className={`body-tag cursor-pointer ${
                currentEntry.painPoints.includes('pelvis_right') ? '!bg-error ring-error/35 ring-4' : ''
              }`}
              style={{ top: '56%', left: '52%' }}
              aria-label="Right Pelvis pain node"
            />
          </div>
        </section>

        {/* Intimacy & Daily Notes Column */}
        <div className="flex flex-col gap-6">
          {/* Intimacy Log Section */}
          <section className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 shadow-sm space-y-4">
            <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider pl-1">
              Intimacy Log
            </h3>
            <div className="flex gap-2 font-sans">
              {(['protected', 'unprotected', 'none'] as IntimacyValue[]).map((val) => {
                const isSelected = currentEntry.intimacy === val;
                return (
                  <button
                    key={val}
                    onClick={() => setIntimacy(val)}
                    className={`flex-1 py-3 rounded-full border text-xs font-semibold uppercase tracking-wider select-none cursor-pointer transition-all ${
                      isSelected
                        ? 'bg-secondary-container text-on-secondary-container border-secondary/35 font-bold shadow-sm scale-102'
                        : 'bg-background hover:bg-surface-container-high border-outline-variant/40 text-on-surface-variant/80'
                    }`}
                  >
                    {val}
                  </button>
                );
              })}
            </div>
          </section>

          {/* Daily Journal TextArea */}
          <section className="bg-surface-container rounded-2xl p-5 border border-outline-variant/20 shadow-sm flex flex-col flex-grow">
            <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider mb-2 pl-1">
              Daily Journal
            </h3>
            <textarea
              value={currentEntry.journalText}
              onChange={(e) => setJournalText(e.target.value)}
              className="w-full bg-transparent border-0 focus:ring-0 p-0 text-sm text-on-surface placeholder:text-on-surface-variant/40 resize-none flex-grow outline-none line-clamp-6 leading-relaxed font-sans"
              rows={4}
              placeholder="Write any reflections, cravings, or notable feelings here..."
            />
            <div className="h-[1px] w-full bg-outline-variant mt-2"></div>
          </section>
        </div>
      </div>

      {/* Medications & Supplements Check Toggle Section */}
      <section className="bg-surface-container-high rounded-2xl p-5 border border-outline-variant/20 shadow-sm space-y-4">
        <h3 className="text-xs font-semibold text-on-surface-variant uppercase tracking-wider pl-1 font-sans">
          Medications &amp; Supplements
        </h3>
        <div className="space-y-3">
          {/* Birth Control Pill Check */}
          <div className="flex items-center justify-between p-4 bg-background rounded-2xl border border-outline-variant/10">
            <div className="flex items-center gap-3">
              <span className="text-2xl select-none" role="img" aria-label="Medication">{getEmoji('medication')}</span>
              <div>
                <p className="text-xs font-semibold text-on-surface">Birth Control Pill</p>
                <p className="text-[10px] text-on-surface-variant">Daily at 8:00 PM</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => toggleMedication('birthControl')}
              className={`w-12 h-7 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                currentEntry.medications.birthControl ? 'bg-primary' : 'bg-[#e5e2dd]'
              }`}
              aria-label="Toggle Birth Control"
            >
              <div
                className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                  currentEntry.medications.birthControl ? 'translate-x-5.5' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </div>

          {/* Prenatal Vitamin Check */}
          <div className="flex items-center justify-between p-4 bg-background rounded-2xl border border-outline-variant/10">
            <div className="flex items-center gap-3">
              <span className="text-2xl select-none" role="img" aria-label="Pill">{getEmoji('pill')}</span>
              <div>
                <p className="text-xs font-semibold text-on-surface">Prenatal Vitamin</p>
                <p className="text-[10px] text-on-surface-variant">Daily at breakfast</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => toggleMedication('prenatalVitamin')}
              className={`w-12 h-7 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                currentEntry.medications.prenatalVitamin ? 'bg-primary' : 'bg-[#e5e2dd]'
              }`}
              aria-label="Toggle Prenatal Vitamin"
            >
              <div
                className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                  currentEntry.medications.prenatalVitamin ? 'translate-x-5.5' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </div>
        </div>
      </section>

      {/* Save Big Button */}
      <div className="pt-2 font-sans">
        <button
          onClick={handleSave}
          className="w-full py-4 bg-primary hover:bg-[#b25c49] text-white rounded-full font-bold text-xs shadow-md active:scale-98 transition-all cursor-pointer text-center"
        >
          Save Entry
        </button>
      </div>
    </div>
  );
}
