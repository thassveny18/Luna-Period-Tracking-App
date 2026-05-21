/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { getEmoji } from '../types';

interface AuthScreenProps {
  onLoginSuccess: (email: string) => void;
}

export default function AuthScreen({ onLoginSuccess }: AuthScreenProps) {
  const [isSignUp, setIsSignUp] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  
  // Simulated success / error message
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  const cleanForm = () => {
    setEmail('');
    setPassword('');
    setName('');
    setErrorMsg('');
    setSuccessMsg('');
  };

  const handleAction = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!email || !password) {
      setErrorMsg('Please, fill out both email and password fields.');
      return;
    }

    if (isSignUp) {
      // Sign Up execution
      const existingUsers = JSON.parse(localStorage.getItem('luna_registered_users') || '[]');
      const userExists = existingUsers.some((u: any) => u.email.toLowerCase() === email.toLowerCase());

      if (userExists) {
        setErrorMsg('An account with this email already exists.');
        return;
      }

      const newUser = { email, password, name: name || 'User' };
      existingUsers.push(newUser);
      localStorage.setItem('luna_registered_users', JSON.stringify(existingUsers));
      // Save current credentials for next signin check
      localStorage.setItem('luna_last_signed_up_email', email);
      localStorage.setItem('luna_last_signed_up_password', password);

      setSuccessMsg(`Account created! ${getEmoji('auto_awesome')} You can now log in using this email and password.`);
      // Auto switch to login after brief moment
      setTimeout(() => {
        setIsSignUp(false);
        setErrorMsg('');
        setSuccessMsg('');
      }, 1500);
    } else {
      // Log In execution - strictly include the email and password used for signing up
      const existingUsers = JSON.parse(localStorage.getItem('luna_registered_users') || '[]');
      const lastEmail = localStorage.getItem('luna_last_signed_up_email');
      const lastPass = localStorage.getItem('luna_last_signed_up_password');

      // Check registered list or standard fallback to make it frictionless
      const match = existingUsers.find(
        (u: any) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
      );

      // Also allow direct match of the last created account
      const matchesLast = (lastEmail && lastEmail.toLowerCase() === email.toLowerCase() && lastPass === password);

      // Default demo login for convenience
      const matchesDemo = (email.toLowerCase() === 'maya@luna.com' && password === 'password123');

      if (match || matchesLast || matchesDemo) {
        // Log service succeeded
        onLoginSuccess(email);
      } else {
        setErrorMsg('Invalid credentials. Please use the email and password from your SignUp registration.');
      }
    }
  };

  const handleSocialAction = (provider: 'Google' | 'Apple') => {
    // Generate dummy registration
    const dummyEmail = `user.${provider.toLowerCase()}@luna.com`;
    const dummyPass = 'secret123';
    
    const existingUsers = JSON.parse(localStorage.getItem('luna_registered_users') || '[]');
    if (!existingUsers.some((u: any) => u.email === dummyEmail)) {
      existingUsers.push({ email: dummyEmail, password: dummyPass, name: `${provider} Client` });
      localStorage.setItem('luna_registered_users', JSON.stringify(existingUsers));
      localStorage.setItem('luna_last_signed_up_email', dummyEmail);
      localStorage.setItem('luna_last_signed_up_password', dummyPass);
    }

    setSuccessMsg(`Connected successfully with ${provider}! ${getEmoji('auto_awesome')}`);
    setTimeout(() => {
      onLoginSuccess(dummyEmail);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#fcf9f4] flex flex-col items-center justify-center p-4 selection:bg-secondary-container">
      {/* Phone container wrapper to design pixel-perfect phone view */}
      <div className="w-full max-w-[420px] bg-white rounded-[32px] shadow-[0_12px_44px_rgba(148,68,51,0.08)] border border-outline-variant/30 overflow-hidden flex flex-col p-6 space-y-6 relative">
        
        {/* Subtle glow ambient decor */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary-fixed/20 rounded-full blur-3xl pointer-events-none -mr-8 -mt-8" />
        <div className="absolute bottom-0 left-0 w-32 h-32 bg-secondary-container/20 rounded-full blur-3xl pointer-events-none -ml-8 -mb-8" />
        
        {/* Elegant Logo Header */}
        <div className="text-center space-y-2 select-none relative pt-4">
          <div className="w-20 h-20 rounded-full moon-gradient glow-subtle mx-auto flex items-center justify-center border-4 border-surface-bright shadow-inner">
            <span className="text-3xl filter drop-shadow">{getEmoji('bedtime')}</span>
          </div>
          <h1 className="font-serif text-3xl font-bold text-primary tracking-wide">Luna</h1>
          <p className="text-xs text-on-surface-variant font-medium max-w-xs mx-auto">
            Your personal, rhythmic cycle tracker and lunar wellness journal
          </p>
        </div>

        {/* Tab Selector */}
        <div className="bg-[#f0ede9] p-1 rounded-full flex relative shadow-inner z-10 w-full">
          <button
            onClick={() => { setIsSignUp(true); cleanForm(); }}
            className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
              isSignUp
                ? 'bg-[#944433] text-white shadow-md'
                : 'text-on-surface-variant/80 hover:bg-white/40'
            }`}
          >
            <span>{getEmoji('person')}</span> Sign Up
          </button>
          
          <button
            onClick={() => { setIsSignUp(false); cleanForm(); }}
            className={`flex-1 py-2.5 rounded-full text-xs font-bold transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer ${
              !isSignUp
                ? 'bg-[#944433] text-white shadow-md'
                : 'text-on-surface-variant/80 hover:bg-white/40'
            }`}
          >
            <span>{getEmoji('verified_user')}</span> Log In
          </button>
        </div>

        {/* Notification warnings */}
        {errorMsg && (
          <div className="p-3 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-2.5 text-xs text-red-700 animate-pulse">
            <span>{getEmoji('warning')}</span>
            <span className="font-medium">{errorMsg}</span>
          </div>
        )}

        {successMsg && (
          <div className="p-3 bg-green-50 border border-green-150 rounded-2xl flex items-center gap-2.5 text-xs text-green-800 font-medium">
            <span>{getEmoji('auto_awesome')}</span>
            <span>{successMsg}</span>
          </div>
        )}

        {/* Form elements */}
        <form onSubmit={handleAction} className="space-y-4 relative z-10">
          
          {isSignUp && (
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider pl-1">
                Your Preferred Name
              </label>
              <input
                type="text"
                placeholder="e.g. Maya"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full bg-surface-container border border-outline-variant/20 rounded-2xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#944433]/40 text-on-surface placeholder:text-on-surface-variant/35"
              />
            </div>
          )}

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider pl-1">
              Email Address
            </label>
            <input
              type="email"
              required
              placeholder="name@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-surface-container border border-outline-variant/20 rounded-2xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#944433]/40 text-on-surface placeholder:text-on-surface-variant/35"
            />
          </div>

          <div className="space-y-1">
            <label className="text-[10px] font-bold text-on-surface-variant uppercase tracking-wider pl-1 font-sans">
              Password
            </label>
            <input
              type="password"
              required
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-surface-container border border-outline-variant/20 rounded-2xl py-3 px-4 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-[#944433]/40 text-on-surface placeholder:text-on-surface-variant/35"
            />
          </div>

          {/* Action button */}
          <button
            type="submit"
            className="w-full py-3.5 bg-[#944433] hover:bg-[#b25c49] active:scale-98 transition-all text-white text-xs font-bold rounded-2xl cursor-pointer shadow-md text-center flex items-center justify-center gap-2 mt-2"
          >
            <span>{isSignUp ? getEmoji('add_circle') : getEmoji('verified_user')}</span>
            <span>{isSignUp ? 'Create Account' : 'Authenticate Session'}</span>
          </button>
        </form>

        {/* Divider line */}
        <div className="relative flex py-2 items-center">
          <div className="flex-grow border-t border-[#e5e2dd]"></div>
          <span className="flex-shrink mx-4 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/55">or continue with</span>
          <div className="flex-grow border-t border-[#e5e2dd]"></div>
        </div>

        {/* Social Authentication */}
        <div className="space-y-2.5">
          <button
            onClick={() => handleSocialAction('Google')}
            className="w-full py-3.5 bg-white border border-[#e5e2dd] hover:bg-neutral-50 active:scale-98 transition-all text-on-surface text-xs font-bold rounded-2xl cursor-pointer flex items-center justify-center gap-2.5 shadow-xs"
          >
            {/* Google custom clean icon */}
            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z" fill="#EA4335"/>
            </svg>
            <span>Google Account</span>
          </button>

          <button
            onClick={() => handleSocialAction('Apple')}
            className="w-full py-3.5 bg-black hover:bg-neutral-900 active:scale-98 transition-all text-white text-xs font-bold rounded-2xl cursor-pointer flex items-center justify-center gap-2.5 shadow-sm"
          >
            {/* Apple elegant clean icon */}
            <svg className="w-4.5 h-4.5 fill-current" viewBox="0 0 24 24">
              <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.69-1.12 1.83-.98 2.94.1.08.18.08.28.08.86 0 1.97-.55 2.53-1.41z" />
            </svg>
            <span>Apple credentials</span>
          </button>
        </div>

        {/* Demo Fallback Note */}
        {!isSignUp && (
          <p className="text-[10px] text-center text-on-surface-variant/60 leading-normal font-sans">
            Hint: You can log in using <strong className="text-primary select-all">maya@luna.com</strong> &amp; <strong className="text-primary select-all">password123</strong> or create a new register above.
          </p>
        )}
      </div>
    </div>
  );
}
