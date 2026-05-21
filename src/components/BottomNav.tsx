/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export type TabKey = 'home' | 'log' | 'calendar' | 'insights' | 'profile';

interface BottomNavProps {
  activeTab: TabKey;
  onTabChange: (tab: TabKey) => void;
}

export default function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { key: 'home' as TabKey, label: 'Home', emoji: '🌙', icon: 'bedtime' },
    { key: 'log' as TabKey, label: 'Log', emoji: '➕', icon: 'add_circle' },
    { key: 'calendar' as TabKey, label: 'Calendar', emoji: '📅', icon: 'calendar_today' },
    { key: 'insights' as TabKey, label: 'Insights', emoji: '📊', icon: 'analytics' },
    { key: 'profile' as TabKey, label: 'Profile', emoji: '👤', icon: 'person' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center px-4 py-3 pb-safe bg-surface-container rounded-t-2xl shadow-[0_-4px_24px_0_rgba(59,33,49,0.08)] border-t border-surface-container-high transition-transform duration-300">
      {tabs.map((tab) => {
        const isActive = activeTab === tab.key;
        return (
          <button
            key={tab.key}
            onClick={() => onTabChange(tab.key)}
            className={`flex flex-col items-center justify-center transition-all duration-200 cursor-pointer ${
              isActive
                ? 'bg-secondary-container text-on-secondary-container rounded-full px-5 py-2 scale-105 shadow-sm font-semibold'
                : 'text-on-surface-variant/70 p-2 hover:text-primary'
            }`}
            id={`nav-tab-${tab.key}`}
          >
            <span className="text-xl select-none" role="img" aria-label={tab.label}>
              {tab.emoji}
            </span>
            <span className="text-[11px] tracking-wide leading-none mt-1 font-sans">
              {tab.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
