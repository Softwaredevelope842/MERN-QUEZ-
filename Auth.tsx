/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowLeft, Eye, EyeOff, ShieldAlert, CheckCircle2, Zap, ArrowUp, Trophy, ArrowRight, UserPlus } from 'lucide-react';
import React, { useState, FormEvent } from 'react';

interface AuthProps {
  setCurrentView: (view: string) => void;
  onLogin: (name: string) => void;
}

export default function Auth({ setCurrentView, onLogin }: AuthProps) {
  const [activeForm, setActiveForm] = useState<'login' | 'signup'>('login');
  
  // Form states
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  // Password hide/reveal states
  const [showLoginPass, setShowLoginPass] = useState(false);
  const [showSignupPass, setShowSignupPass] = useState(false);
  const [showConfirmPass, setShowConfirmPass] = useState(false);

  // Alerts states
  const [alert, setAlert] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const displayAlert = (type: 'success' | 'error', message: string) => {
    setAlert({ type, message });
    setTimeout(() => {
      setAlert(null);
    }, 4000);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !password) {
      displayAlert('error', 'Please fill all required inputs.');
      return;
    }
    if (!email.includes('@')) {
      displayAlert('error', 'Enter a valid email address.');
      return;
    }

    // Default username bypass or create profile name from email prefix
    const namePrefix = email.split('@')[0];
    const computedName = namePrefix.charAt(0).toUpperCase() + namePrefix.slice(1);

    displayAlert('success', 'Information verified! Signing in...');
    setTimeout(() => {
      onLogin(computedName === 'Shivani' || computedName === 'Gaurav' ? 'Gaurav Sharma' : computedName);
      setCurrentView('home');
    }, 1500);
  };

  const handleSignupSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!firstName || !lastName || !email || !password || !confirmPassword) {
      displayAlert('error', 'All fields are strictly required.');
      return;
    }
    if (password.length < 8) {
      displayAlert('error', 'Password must be at least 8 characters.');
      return;
    }
    if (password !== confirmPassword) {
      displayAlert('error', 'Passwords do not match.');
      return;
    }

    displayAlert('success', 'Account created! Welcome to QuizArena.');
    setTimeout(() => {
      onLogin(`${firstName} ${lastName}`);
      setCurrentView('home');
    }, 1500);
  };

  return (
    <div className="max-w-4xl mx-auto my-12 px-4 md:px-6 relative z-10 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-12 bg-white border border-slate-200 rounded-3xl overflow-hidden min-h-[580px] shadow-sm">
        
        {/* LEFT COLUMN: AUTH FORMS */}
        <div className="md:col-span-6 p-8 md:p-12 flex flex-col justify-center relative bg-white" id="auth-forms-panel">
          {/* Back button link */}
          <button
            onClick={() => setCurrentView('home')}
            className="absolute top-6 left-8 flex items-center gap-1.5 text-xs font-semibold text-slate-500 hover:text-slate-800 bg-transparent border-none cursor-pointer"
            id="back-to-home-button"
          >
            <ArrowLeft className="w-4 h-4 text-blue-600" /> Back to Home
          </button>

          {/* ACTIVE FORM: LOGIN */}
          {activeForm === 'login' ? (
            <form onSubmit={handleLoginSubmit} className="space-y-6 pt-6">
              <div>
                <div className="font-sans font-black text-blue-600 tracking-widest text-lg mb-4">QUIZARENA</div>
                <h2 className="font-sans font-black text-3.5xl tracking-wide text-slate-900 uppercase leading-none">WELCOME BACK</h2>
                <p className="text-xs text-slate-400 mt-1 font-semibold">Sign in to continue your quiz journey</p>
              </div>

              {/* Success/Error Alerts */}
              {alert && (
                <div className={`p-3.5 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                  alert.type === 'success'
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}>
                  {alert.type === 'success' ? (
                    <CheckCircle2 className="w-4.5 h-4.5 flex-shrink-0 text-green-600" />
                  ) : (
                    <ShieldAlert className="w-4.5 h-4.5 flex-shrink-0 text-red-600" />
                  )}
                  {alert.message}
                </div>
              )}

              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none transition-colors font-medium"
                    id="login-email-input"
                  />
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Password</label>
                  <div className="relative">
                    <input
                       type={showLoginPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Enter account password"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none transition-colors"
                      id="login-password-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowLoginPass(!showLoginPass)}
                      className="absolute right-3.5 top-3.5 p-0 bg-transparent border-none text-slate-400 hover:text-slate-600 cursor-pointer"
                      id="toggle-login-password-visibility"
                    >
                      {showLoginPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between text-xs font-bold">
                <label className="flex items-center gap-2 text-slate-500 cursor-pointer" id="remember-me-label">
                  <input type="checkbox" className="accent-blue-600 rounded" /> Remember me
                </label>
                <button
                  type="button"
                  onClick={() => displayAlert('success', 'Bypassing verification. Input credentials to log in.')}
                  className="text-blue-600 hover:underline bg-transparent border-none cursor-pointer"
                  id="forgot-password-button"
                >
                  Forgot password?
                </button>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-blue-600 text-white hover:bg-blue-700 font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/10 border-none cursor-pointer"
                id="login-submit-button"
              >
                Sign In →
              </button>

              <div className="flex items-center gap-3 py-1">
                <div className="flex-1 h-[1px] bg-slate-100"></div>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold">OR CONTINUE WITH</span>
                <div className="flex-1 h-[1px] bg-slate-100"></div>
              </div>

              {/* Social login bypass rows */}
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    onLogin('Gaurav Sharma');
                    setCurrentView('home');
                  }}
                  className="py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer flex items-center justify-center gap-2 transition-colors"
                  id="google-login-bypass-button"
                >
                  Google
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onLogin('Arjun Pandit');
                    setCurrentView('home');
                  }}
                  className="py-3 bg-slate-50 hover:bg-slate-100 border border-slate-200 rounded-xl text-xs font-bold text-slate-700 cursor-pointer flex items-center justify-center gap-2 transition-colors"
                  id="github-login-bypass-button"
                >
                  GitHub
                </button>
              </div>

              <div className="text-center text-xs font-bold text-slate-500">
                New here?{' '}
                <button
                  type="button"
                  onClick={() => setActiveForm('signup')}
                  className="text-blue-600 font-bold hover:underline bg-transparent border-none cursor-pointer"
                  id="switch-to-signup-button"
                >
                  Create an account →
                </button>
              </div>
            </form>
          ) : (
            /* ACTIVE FORM: SIGN UP */
            <form onSubmit={handleSignupSubmit} className="space-y-5 pt-8">
              <div>
                <div className="font-sans font-black text-blue-600 tracking-widest text-lg mb-3">QUIZARENA</div>
                <h2 className="font-sans font-black text-3.5xl tracking-wide text-slate-900 uppercase leading-none">JOIN NOW</h2>
                <p className="text-xs text-slate-400 font-semibold mt-1">Create your free account and start competing</p>
              </div>

              {/* Success/Error Alerts */}
              {alert && (
                <div className={`p-3 rounded-xl text-xs font-semibold flex items-center gap-2 border ${
                  alert.type === 'success'
                    ? 'bg-green-50 text-green-700 border-green-200'
                    : 'bg-red-50 text-red-700 border-red-200'
                }`}>
                  {alert.type === 'success' ? (
                    <CheckCircle2 className="w-4.5 h-4.5 flex-shrink-0 text-green-600" />
                  ) : (
                    <ShieldAlert className="w-4.5 h-4.5 flex-shrink-0 text-red-600" />
                  )}
                  {alert.message}
                </div>
              )}

              <div className="space-y-3">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">First Name</label>
                    <input
                      type="text"
                      value={firstName}
                      onChange={(e) => setFirstName(e.target.value)}
                      placeholder="Arjun"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none"
                      id="signup-first-name-input"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Last Name</label>
                    <input
                      type="text"
                      value={lastName}
                      onChange={(e) => setLastName(e.target.value)}
                      placeholder="Pandit"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none"
                      id="signup-last-name-input"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none"
                    id="signup-email-input"
                  />
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Password</label>
                  <div className="relative">
                    <input
                       type={showSignupPass ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="Min. 8 characters"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none"
                      id="signup-password-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowSignupPass(!showSignupPass)}
                      className="absolute right-3 top-3 p-0 bg-transparent border-none text-slate-400 hover:text-slate-600 cursor-pointer"
                      id="toggle-signup-password-visibility"
                    >
                      {showSignupPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[10px] uppercase tracking-wider font-bold text-slate-400">Confirm Password</label>
                  <div className="relative">
                    <input
                       type={showConfirmPass ? 'text' : 'password'}
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat password"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-4 pr-10 py-2.5 text-sm text-slate-800 placeholder-slate-400 focus:border-blue-500 outline-none"
                      id="signup-confirm-password-input"
                    />
                    <button
                      type="button"
                      onClick={() => setShowConfirmPass(!showConfirmPass)}
                      className="absolute right-3 top-3 p-0 bg-transparent border-none text-slate-400 hover:text-slate-600 cursor-pointer"
                      id="toggle-confirm-password-visibility"
                    >
                      {showConfirmPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-blue-600 text-white hover:bg-blue-700 font-bold rounded-xl text-sm transition-all hover:-translate-y-0.5 shadow-md shadow-blue-500/10 border-none cursor-pointer"
                id="signup-submit-button"
              >
                Create Account →
              </button>

              <div className="text-center text-xs font-bold text-slate-500">
                Already have an account?{' '}
                <button
                  type="button"
                  onClick={() => setActiveForm('login')}
                  className="text-blue-600 font-bold hover:underline bg-transparent border-none cursor-pointer"
                  id="switch-to-login-button"
                >
                  Sign in →
                </button>
              </div>
            </form>
          )}
        </div>

        {/* RIGHT COLUMN: BRANDING PANEL CARDS */}
        <div className="hidden md:flex md:col-span-6 p-8 md:p-12 bg-slate-900 relative overflow-hidden flex-col justify-center items-center text-white">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_20%,rgba(59,130,246,0.1),transparent)]"></div>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_40%_at_80%_80%,rgba(30,58,138,0.2),transparent)]"></div>

          <div className="relative z-10 text-center space-y-8">
            <div className="w-20 h-20 rounded-full bg-blue-500/10 border-2 border-blue-500/30 flex items-center justify-center text-4xl shadow-xl mx-auto">
              🏆
            </div>

            <div className="space-y-2">
              <h3 className="font-sans font-black text-3.5xl tracking-widest text-white">QUIZARENA</h3>
              <p className="text-sm text-slate-350 leading-relaxed max-w-[280px] mx-auto font-medium">
                India's most competitive quiz tournament platform for knowledge seekers.
              </p>
            </div>

            {/* Structured features panel list */}
            <div className="space-y-4 max-w-sm text-left">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-blue-500/10 border border-blue-500/25 flex items-center justify-center text-blue-400">
                  <Zap className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Real-time Competitions</h4>
                  <p className="text-[11px] text-slate-400">Battle thousands of players live simultaneously</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center text-emerald-400">
                  <ArrowUp className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Track Your Progress</h4>
                  <p className="text-[11px] text-slate-400">Detailed stats and visual accuracy analytics graphs</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/25 flex items-center justify-center text-indigo-400">
                  <Trophy className="w-4 h-4" />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-white uppercase tracking-wide">Win Rewards and Points</h4>
                  <p className="text-[11px] text-slate-400">Earn badges, points and claim your leaderboard throne</p>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
