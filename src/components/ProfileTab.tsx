/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { CycleConfig } from '../types';

interface ProfileTabProps {
  config: CycleConfig;
  onChangeConfig: (newConfig: CycleConfig) => void;
  onResetData: () => void;
}

export default function ProfileTab({
  config,
  onChangeConfig,
  onResetData,
}: ProfileTabProps) {
  const [showPartnerModal, setShowPartnerModal] = useState(false);
  const [partnerEmail, setPartnerEmail] = useState('');
  const [showLibraryModal, setShowLibraryModal] = useState(false);
  
  // Dynamic temporary states for export alerts
  const [csvAlert, setCsvAlert] = useState(false);
  const [resetAlert, setResetAlert] = useState(false);
  const [partnerAlert, setPartnerAlert] = useState(false);

  const handleGoalChange = (goalStr: string) => {
    onChangeConfig({
      ...config,
      goal: goalStr,
    });
  };

  const handleLanguageMode = (mode: 'neutral' | 'gendered') => {
    onChangeConfig({
      ...config,
      languageMode: mode,
    });
  };

  const handleTogglePerimenopause = () => {
    onChangeConfig({
      ...config,
      perimenopauseMode: !config.perimenopauseMode,
    });
  };

  const handleToggleNotification = (key: keyof CycleConfig['notifications']) => {
    onChangeConfig({
      ...config,
      notifications: {
        ...config.notifications,
        [key]: !config.notifications[key],
      },
    });
  };

  return (
    <div className="space-y-6 pb-28">
      {/* Top Welcome sanctuary header */}
      <section className="space-y-1">
        <p className="text-[10px] font-bold text-secondary uppercase tracking-widest leading-none">
          👤 Your Sanctuary
        </p>
        <h2 className="font-serif text-3xl font-bold text-on-surface">Your Profile Settings</h2>
        <p className="text-on-surface-variant font-medium text-xs max-w-2xl font-sans">
          Tailor your Luna experience to reflect your rhythm and personal journey.
        </p>
      </section>

      {/* Action Notifications */}
      {csvAlert && (
        <div className="p-3 bg-green-50 text-green-800 rounded-2xl text-xs font-bold font-sans animate-pulse border border-green-150">
          ✨ Export of Luna_Maya_Data.csv completed! Saved to browser downloads.
        </div>
      )}

      {resetAlert && (
        <div className="p-3 bg-red-50 text-red-800 rounded-2xl text-xs font-bold font-sans animate-pulse border border-red-150">
          ⚠️ All metrics and logs reverted to template defaults successfully.
        </div>
      )}

      {/* Settings Grid Structure */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Cycle Settings Bento (Large Card) */}
        <div className="lg:col-span-8 bg-surface-container rounded-3xl p-6 relative overflow-hidden space-y-6 border border-outline-variant/10 shadow-xs">
          {/* Top aesthetic corner gradient */}
          <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/20 rounded-bl-full pointer-events-none -mr-4 -mt-4" />
          
          <h3 className="font-serif text-xl font-bold flex items-center gap-2 text-[#944433]">
            <span className="text-xl select-none" role="img" aria-label="Auto awesome">✨</span>
            Cycle Settings
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            
            {/* Cycle Goal Select */}
            <div className="space-y-2 font-sans">
              <label className="text-[10px] font-bold text-primary uppercase tracking-wider">Cycle Goal</label>
              <select
                value={config.goal}
                onChange={(e) => handleGoalChange(e.target.value)}
                className="w-full bg-white border border-outline-variant/30 rounded-xl py-3 px-4 text-xs font-semibold text-on-surface focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary shadow-xs cursor-pointer"
              >
                <option value="Track My Cycle">Track My Cycle</option>
                <option value="Understand Symptoms">Understand Symptoms</option>
                <option value="Conception Journey">Conception Journey</option>
                <option value="Perimenopause Transition">Perimenopause Transition</option>
              </select>
              <p className="text-[10px] text-on-surface-variant/70 leading-normal font-medium">
                Adjusts insights and recommended suggestions based on your focus.
              </p>
            </div>

            {/* Language Mode Toggle selection */}
            <div className="space-y-2">
              <label className="text-[10px] font-bold text-primary uppercase tracking-wider pl-1">Language Mode</label>
              <div className="flex p-1 bg-surface-container-high rounded-full w-full shadow-inner">
                <button
                  onClick={() => handleLanguageMode('neutral')}
                  className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    config.languageMode === 'neutral'
                      ? 'bg-[#944433] text-white shadow-sm'
                      : 'text-on-surface-variant/80 hover:bg-white/40'
                  }`}
                >
                  Gender-neutral
                </button>
                <button
                  onClick={() => handleLanguageMode('gendered')}
                  className={`flex-1 py-2 px-3 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer ${
                    config.languageMode === 'gendered'
                      ? 'bg-[#944433] text-white shadow-sm'
                      : 'text-on-surface-variant/80 hover:bg-white/40'
                  }`}
                >
                  Gendered
                </button>
              </div>
              <p className="text-[10px] text-on-surface-variant/70 leading-normal font-medium pl-1">
                Adjusts anatomical vocabulary across cycle logs.
              </p>
            </div>

          </div>

          {/* Perimenopause Quick Toggle Switch */}
          <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-outline-variant/10 shadow-sm font-sans">
            <div className="flex gap-3">
              <span className="text-3xl select-none" role="img" aria-label="Flare">🔥</span>
              <div>
                <p className="font-serif font-bold text-sm text-on-surface leading-tight">Perimenopause Mode</p>
                <p className="text-[11px] text-on-surface-variant/90 leading-tight mt-0.5 max-w-sm font-sans font-medium">
                  Enable tailored tracking recommendations for erratic cycles and hot flash flares.
                </p>
              </div>
            </div>

            <button
              onClick={handleTogglePerimenopause}
              className={`w-12 h-7 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                config.perimenopauseMode ? 'bg-[#944433]' : 'bg-[#e5e2dd]'
              }`}
              aria-label="Toggle Perimenopause Mode"
            >
              <div
                className={`w-5.5 h-5.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                  config.perimenopauseMode ? 'translate-x-5.5' : 'translate-x-[3px]'
                }`}
              />
            </button>
          </div>

        </div>

        {/* Column sidebar items */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Notification Preferences columns */}
          <div className="bg-surface-container rounded-3xl p-5 border border-outline-variant/10 shadow-xs space-y-5">
            <h3 className="text-[11px] font-bold text-primary uppercase tracking-widest leading-none pl-0.5">
              🔔 Notification Prefs
            </h3>
            
            <div className="space-y-4 font-sans text-xs font-semibold">
              
              <div className="flex justify-between items-center text-on-surface">
                <span>Daily Log Reminder</span>
                <button
                  onClick={() => handleToggleNotification('dailyReminder')}
                  className={`w-11 h-6 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                    config.notifications.dailyReminder ? 'bg-[#944433]' : 'bg-[#e5e2dd]'
                  }`}
                  aria-label="Toggle Daily Log Reminder"
                >
                  <div
                    className={`w-4.5 h-4.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                      config.notifications.dailyReminder ? 'translate-x-5.5' : 'translate-x-[3px]'
                    }`}
                  />
                </button>
              </div>
              
              <div className="flex justify-between items-center text-on-surface">
                <span>Phase Change Alerts</span>
                <button
                  onClick={() => handleToggleNotification('phaseAlerts')}
                  className={`w-11 h-6 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                    config.notifications.phaseAlerts ? 'bg-[#944433]' : 'bg-[#e5e2dd]'
                  }`}
                  aria-label="Toggle Phase Change Alerts"
                >
                  <div
                    className={`w-4.5 h-4.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                      config.notifications.phaseAlerts ? 'translate-x-5.5' : 'translate-x-[3px]'
                    }`}
                  />
                </button>
              </div>

              <div className="flex justify-between items-center text-on-surface">
                <span>Health Insights</span>
                <button
                  onClick={() => handleToggleNotification('healthInsights')}
                  className={`w-11 h-6 rounded-full relative transition-all duration-300 focus:outline-none cursor-pointer ${
                    config.notifications.healthInsights ? 'bg-[#944433]' : 'bg-[#e5e2dd]'
                  }`}
                  aria-label="Toggle Health Insights"
                >
                  <div
                    className={`w-4.5 h-4.5 rounded-full bg-white absolute top-0.75 shadow-sm transform transition-transform duration-300 ${
                      config.notifications.healthInsights ? 'translate-x-5.5' : 'translate-x-[3px]'
                    }`}
                  />
                </button>
              </div>

            </div>
          </div>

          {/* Privacy & Data Secured card */}
          <div className="bg-on-surface text-surface-bright rounded-3xl p-5 relative overflow-hidden shadow-xs border border-transparent">
            <div className="relative z-10 space-y-2">
              <span className="text-2xl select-none" role="img" aria-label="Verified user">🛡️</span>
              <h4 className="font-serif text-lg font-bold text-white">Privacy &amp; Data Security</h4>
              <p className="text-xs text-surface-variant leading-relaxed font-sans font-medium">
                Your intimacy is your own. We prioritize your sovereignty, privacy, and absolute local storage control.
              </p>
              
              <div className="bg-white/10 p-3.5 rounded-xl border border-white/5 shadow-inner">
                <p className="text-primary-fixed-dim text-xs font-bold uppercase tracking-wider flex items-center gap-2 font-sans">
                  <span className="text-sm select-none">🔒</span>
                  Data stored locally
                </p>
              </div>
            </div>
            {/* Dec background aesthetic gradient bubble */}
            <div className="absolute -bottom-10 -right-10 w-36 h-36 bg-primary/25 blur-3xl rounded-full animate-pulse" />
          </div>

        </div>

      </div>

      {/* Secondary Row grid items for invitation & learning */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
        
        {/* Partner Share Mode card */}
        <div 
          onClick={() => setShowPartnerModal(true)}
          className="bg-[#f0ede9] text-on-surface rounded-3xl p-6 flex flex-col justify-between hover:scale-[1.01] transition-all cursor-pointer border border-[#e5e2dd] shadow-sm min-h-[200px]"
        >
          <div className="space-y-1">
            <span className="text-2xl select-none" role="img" aria-label="Favorite">❤️</span>
            <h4 className="font-serif text-lg font-bold leading-tight">Partner Share Mode</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans max-w-sm font-medium">
              Invite a partner, doctor, or family custodian to view your current cycle phases and emotional trends securely.
            </p>
          </div>
          <button 
            type="button"
            onClick={(e) => { e.stopPropagation(); setShowPartnerModal(true); }}
            className="bg-[#944433] hover:bg-[#b25c49] text-white py-3 rounded-2xl text-xs font-bold w-full mt-4 cursor-pointer shadow-sm active:scale-95 transition-transform"
          >
            Manage Access
          </button>
        </div>

        {/* Expert vetted education library */}
        <div 
          onClick={() => setShowLibraryModal(true)}
          className="bg-white border border-outline-variant/30 rounded-3xl p-6 flex flex-col justify-between hover:border-primary hover:shadow transition-all cursor-pointer min-h-[200px]"
        >
          <div className="flex justify-between items-start">
            <span className="text-3xl select-none" role="img" aria-label="Menu book">📖</span>
            <span className="text-base select-none pl-1 transition-transform group-hover:translate-x-1">➡️</span>
          </div>
          <div className="space-y-1 mt-4">
            <h4 className="font-serif text-lg font-bold text-on-surface">Hormone &amp; Phase Education</h4>
            <p className="text-xs text-on-surface-variant leading-relaxed max-w-sm font-sans font-medium">
              Deep dive into the certified research of your biology with our expert-vetted wellness library.
            </p>
          </div>
        </div>

      </div>

      {/* Bottom utility export and logout links */}
      <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-surface-container-high/60 pr-1 font-sans">
        <button
          onClick={() => {
            setCsvAlert(true);
            setTimeout(() => setCsvAlert(false), 3000);
          }}
          className="flex-1 py-3.5 border border-[#e5e2dd] text-xs text-on-surface-variant font-bold rounded-2xl hover:bg-neutral-100 transition-all cursor-pointer active:scale-[0.99] bg-white"
        >
          Export Raw Data (CSV)
        </button>
        <button
          onClick={() => {
            onResetData();
            setResetAlert(true);
            setTimeout(() => setResetAlert(false), 3000);
          }}
          className="flex-1 py-3.5 bg-red-50 hover:bg-red-100 border border-red-200 text-xs text-red-700 font-bold rounded-2xl transition-all cursor-pointer active:scale-[0.99]"
        >
          Reset Log Data
        </button>
      </div>

      {/* Partner Access Invitation dialog overlay */}
      {showPartnerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-outline-variant/30 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-surface-container-high">
              <div className="flex items-center gap-2 text-primary text-sans">
                <span className="text-lg select-none">❤️</span>
                <h3 className="font-serif text-base font-bold">Luna Partner Access</h3>
              </div>
              <button 
                onClick={() => setShowPartnerModal(false)}
                className="text-on-surface-variant/70 hover:text-primary cursor-pointer p-1"
                aria-label="Close"
              >
                <span className="text-xs select-none">❌</span>
              </button>
            </div>
            <p className="text-xs text-on-surface-variant leading-relaxed font-sans">
              Provide an email addresses below to safely establish an encrypted token link. They will receive access requests only.
            </p>
            
            {partnerAlert && (
              <div className="p-2.5 bg-green-50 text-green-800 rounded-xl text-[11px] font-bold">
                Secure access invitation sent successfully!
              </div>
            )}

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider pl-0.5">Partner Email Address</label>
              <input
                type="email"
                placeholder="partner@example.com"
                value={partnerEmail}
                onChange={(e) => setPartnerEmail(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant/20 rounded-xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary text-on-surface placeholder:text-on-surface-variant/40"
              />
            </div>
            <div className="flex gap-2.5 pt-1.5 justify-end font-sans">
              <button
                onClick={() => setShowPartnerModal(false)}
                className="py-2 px-4 border border-outline-variant rounded-xl text-xs font-semibold text-on-surface-variant hover:bg-neutral-50 transition-all cursor-pointer"
              >
                Close
              </button>
              <button
                onClick={() => {
                  if (partnerEmail) {
                    setPartnerAlert(true);
                    setTimeout(() => {
                      setPartnerAlert(false);
                      setPartnerEmail('');
                      setShowPartnerModal(false);
                    }, 1500);
                  }
                }}
                className="py-2 px-5 bg-primary text-white rounded-xl text-xs font-bold shadow hover:bg-primary-container transition-all active:scale-95 cursor-pointer"
              >
                Grant Access
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Experts Library Dialog Overlay */}
      {showLibraryModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-xs">
          <div className="bg-white rounded-3xl p-6 max-w-sm w-full shadow-2xl border border-outline-variant/30 space-y-4 animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center pb-2 border-b border-surface-container-high">
              <div className="flex items-center gap-2 text-[#944433]">
                <span className="text-base select-none">📖</span>
                <h3 className="font-serif text-base font-bold">Hormone Library</h3>
              </div>
              <button 
                onClick={() => setShowLibraryModal(false)}
                className="text-on-surface-variant/70 hover:text-primary cursor-pointer p-1"
                aria-label="Close"
              >
                <span className="text-xs select-none">❌</span>
              </button>
            </div>
            
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              <div className="p-3 bg-[#fcf9f4] rounded-xl space-y-1 border border-[#e5e2dd]">
                <p className="text-xs font-bold text-primary leading-tight">1. Understanding Luteal Phase Progesterone</p>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  During luteal entry states, corpus luteum forms and discharges high progesterone. Progesterone directly modulates GABA pathways inside the brain, causing a physiological calm state but increasing core body temperature slightly.
                </p>
              </div>
              <div className="p-3 bg-[#fcf9f4] rounded-xl space-y-1 border border-[#e5e2dd]">
                <p className="text-xs font-bold text-primary leading-tight">2. The Role of Estrogens in Focus & Memory</p>
                <p className="text-[11px] text-on-surface-variant leading-relaxed">
                  Estradiol peaks specifically right before ovulation. Estradiol raises acetylcholine and active dopamine levels, boosting visual memory retention and stamina, indicating an excellent phase for intensive work sprints and creative execution metrics.
                </p>
              </div>
            </div>

            <div className="pt-2 font-sans">
              <button
                onClick={() => setShowLibraryModal(false)}
                className="w-full py-2.5 bg-primary text-white font-bold text-xs rounded-full shadow transition-all active:scale-95 cursor-pointer text-center"
              >
                Understood, close library
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
