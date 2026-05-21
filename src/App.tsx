/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import BottomNav, { TabKey } from './components/BottomNav';
import HomeTab from './components/HomeTab';
import LogTab from './components/LogTab';
import CalendarTab from './components/CalendarTab';
import InsightsTab from './components/InsightsTab';
import ProfileTab from './components/ProfileTab';
import AuthScreen from './components/AuthScreen';
import { LogEntry, CycleConfig, INITIAL_LOGS, INITIAL_CONFIG, getEmoji } from './types';

export default function App() {
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<TabKey>('home');
  const [selectedDate, setSelectedDate] = useState<string>('2026-05-21'); // Default active date matches May 21, 2026
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [config, setConfig] = useState<CycleConfig>(INITIAL_CONFIG);
  const [loading, setLoading] = useState(true);
  
  // Custom temporary alert state for notification clicks without hard block alerts
  const [notifyMsg, setNotifyMsg] = useState<string | null>(null);

  // Initialize and load saved entries on mount
  useEffect(() => {
    try {
      const activeUser = localStorage.getItem('luna_active_user');
      if (activeUser) {
        setUserEmail(activeUser);
      }

      const storedLogs = localStorage.getItem('luna_logs');
      const storedConfig = localStorage.getItem('luna_config');
      
      if (storedLogs) {
        setLogs(JSON.parse(storedLogs));
      } else {
        setLogs(INITIAL_LOGS);
      }
      
      if (storedConfig) {
        setConfig(JSON.parse(storedConfig));
      } else {
        setConfig(INITIAL_CONFIG);
      }
    } catch (e) {
      console.warn("Could not parse client localStorage keys:", e);
      setLogs(INITIAL_LOGS);
      setConfig(INITIAL_CONFIG);
    } finally {
      // Simulate quick loading for beautiful entrance transition
      const timer = setTimeout(() => {
        setLoading(false);
      }, 600);
      return () => clearTimeout(timer);
    }
  }, []);

  const handleSaveLog = (updatedLog: LogEntry) => {
    setLogs((prev) => {
      const filtered = prev.filter((l) => l.date !== updatedLog.date);
      const newLogs = [...filtered, updatedLog];
      localStorage.setItem('luna_logs', JSON.stringify(newLogs));
      return newLogs;
    });
  };

  const handleConfigChange = (newConfig: CycleConfig) => {
    setConfig(newConfig);
    localStorage.setItem('luna_config', JSON.stringify(newConfig));
  };

  const handleResetData = () => {
    setLogs(INITIAL_LOGS);
    setConfig(INITIAL_CONFIG);
    localStorage.removeItem('luna_logs');
    localStorage.removeItem('luna_config');
    setSelectedDate('2026-05-21');
  };

  const handleLogout = () => {
    setUserEmail(null);
    localStorage.removeItem('luna_active_user');
    setActiveTab('home');
  };

  // Switch tabs from links inside bento cards
  const handleNavigateToTab = (tab: TabKey) => {
    setActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // If not logged in, present signup/login gateway
  if (!loading && !userEmail) {
    return (
      <AuthScreen
        onLoginSuccess={(email) => {
          setUserEmail(email);
          localStorage.setItem('luna_active_user', email);
        }}
      />
    );
  }

  return (
    <div className="bg-[#fcf9f4] text-on-background font-sans min-h-screen relative selection:bg-secondary-container selection:text-on-secondary-container antialiased">
      {/* Elegantly styled master Header */}
      <Header 
        onNotifyClick={() => {
          setNotifyMsg('Rhythm synced successfully. All daily parameters up-to-date!');
          setTimeout(() => setNotifyMsg(null), 3500);
        }}
        onProfileClick={() => handleNavigateToTab('profile')} 
      />

      {/* Main Container Wrapper */}
      <main className="max-w-4xl mx-auto px-5 pt-24 pb-32">
        {loading ? (
          <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            <div className="w-10 h-10 rounded-full border-4 border-[#944433]/30 border-t-[#944433] animate-spin" />
            <p className="text-xs font-serif italic text-on-surface-variant animate-pulse">
              Harmonizing Luna cycle dynamics...
            </p>
          </div>
        ) : (
          <div className="animate-in fade-in duration-500 space-y-4">
            {/* Header notification alerts */}
            {notifyMsg && (
              <div className="p-3 bg-secondary-container text-on-secondary-container border border-secondary/15 rounded-2xl flex items-center gap-2.5 text-xs font-semibold shadow-xs animate-bounce">
                <span>{getEmoji('notifications')}</span>
                <span>{notifyMsg}</span>
              </div>
            )}

            {activeTab === 'home' && (
              <HomeTab
                selectedDate={selectedDate}
                logs={logs}
                config={config}
                onNavigateToLog={() => handleNavigateToTab('log')}
                onNavigateToInsights={() => handleNavigateToTab('insights')}
              />
            )}
            {activeTab === 'log' && (
              <LogTab
                selectedDate={selectedDate}
                logs={logs}
                onSaveLog={handleSaveLog}
              />
            )}
            {activeTab === 'calendar' && (
              <CalendarTab
                selectedDate={selectedDate}
                onDateChange={setSelectedDate}
                logs={logs}
                config={config}
                onNavigateToLog={() => handleNavigateToTab('log')}
              />
            )}
            {activeTab === 'insights' && (
              <InsightsTab />
            )}
            {activeTab === 'profile' && (
              <div className="space-y-6">
                <ProfileTab
                  config={config}
                  onChangeConfig={handleConfigChange}
                  onResetData={handleResetData}
                />
                
                {/* Logout action bar */}
                <div className="bg-surface-container rounded-3xl p-5 border border-outline-variant/10 shadow-xs flex items-center justify-between">
                  <div className="font-sans leading-tight">
                    <p className="text-xs font-bold text-on-surface">Authenticated Session</p>
                    <p className="text-[10px] text-on-surface-variant select-all">{userEmail}</p>
                  </div>
                  <button
                    onClick={handleLogout}
                    className="py-2.5 px-5 bg-white border border-[#e5e2dd] hover:bg-neutral-100 text-xs text-red-700 font-bold rounded-xl shadow-xs transition-all cursor-pointer"
                  >
                    Log Out
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Persistent Elegant Bottom Nav Bar */}
      <BottomNav activeTab={activeTab} onTabChange={handleNavigateToTab} />
    </div>
  );
}
