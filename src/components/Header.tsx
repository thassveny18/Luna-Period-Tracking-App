/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

interface HeaderProps {
  onNotifyClick?: () => void;
  onProfileClick?: () => void;
}

export default function Header({ onNotifyClick, onProfileClick }: HeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-background/80 backdrop-blur-md border-b border-surface-container-high">
      <div className="flex justify-between items-center px-container-margin-mobile py-4 w-full max-w-7xl mx-auto">
        <button
          onClick={onNotifyClick}
          className="text-primary hover:opacity-80 transition-opacity active:scale-95 duration-200 cursor-pointer flex items-center justify-center p-1"
          id="btn-notifications"
          aria-label="Notifications"
        >
          <span className="text-2xl select-none" role="img" aria-label="Notifications">🔔</span>
        </button>
        
        <h1 className="font-serif text-headline-md font-bold text-primary tracking-tight md:text-3xl select-none">
          Luna
        </h1>
        
        <button
          onClick={onProfileClick}
          className="w-10 h-10 rounded-full bg-secondary-container flex items-center justify-center overflow-hidden border border-outline-variant hover:opacity-80 transition-opacity active:scale-95 duration-200 cursor-pointer"
          id="btn-profile-avatar"
          aria-label="Profile"
        >
          <img
            alt="User Profile"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBcegzjHXogp8bxB4wOTKZ460OnxhQT4hGohCJhl0NszT35kvUWnMNgTH6oZSthRswPm5ou1oy1kKYpk1aKuMn3TS5VZ6RBYcYWqekSE7da17SAZm7PLw9wD6cOKGNAcNgjuo3iBg3OD4p_z_IV9IAIWHcHzHDKI9O4fru0BjBDXyCsn62ltFq74ia3a6JoeyW3n3gy6myG297cKH-fL6WV_ZNNiEyjzEGdfvM5ZUYkvl-kxB_K7x9Bn0F5CZHksl8x0bgUN0phRw"
            referrerPolicy="no-referrer"
          />
        </button>
      </div>
    </header>
  );
}
