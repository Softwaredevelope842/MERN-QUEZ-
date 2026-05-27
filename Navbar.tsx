/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trophy, Gamepad2, LogOut, User, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface NavbarProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  isLoggedIn: boolean;
  onLogout: () => void;
  userName: string;
}

export default function Navbar({ currentView, setCurrentView, isLoggedIn, onLogout, userName }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'closed-quizzes', label: 'Closed Quiz' },
    { id: 'leaderboard', label: 'Leaderboard' },
    { id: 'profile', label: 'Profile' }
  ];

  const handleNavClick = (viewId: string) => {
    setCurrentView(viewId);
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 bg-slate-900 border-b border-slate-800 shadow-md">
      <nav className="max-w-7xl mx-auto flex items-center justify-between px-6 h-16">
        {/* Brand Logo */}
        <button
          onClick={() => handleNavClick('home')}
          className="flex items-center gap-3 font-sans font-bold text-lg tracking-wider text-white bg-transparent border-none cursor-pointer hover:opacity-90"
          id="navbar-brand-button"
        >
          <div className="w-8.5 h-8.5 bg-blue-600 rounded-lg flex items-center justify-center text-white shadow-sm transition-transform hover:scale-105">
            <Gamepad2 className="w-5 h-5" />
          </div>
          <span className="font-sans font-extrabold uppercase tracking-tight text-white">QUIZ<span className="text-blue-500">ARENA</span></span>
        </button>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center gap-1">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`px-3.5 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer border-none bg-transparent ${
                currentView === link.id
                  ? 'text-white bg-blue-600 shadow-sm shadow-blue-900/40'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              {link.label}
            </button>
          ))}

          {isLoggedIn ? (
            <div className="flex items-center gap-3 pl-4 ml-4 border-l border-slate-800">
              <button
                onClick={() => handleNavClick('profile')}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-semibold text-slate-200 hover:bg-slate-800/80 cursor-pointer bg-transparent border-none"
              >
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center text-xs font-bold text-white shadow-sm">
                  {userName.slice(0, 2).toUpperCase()}
                </div>
                <span className="max-w-[100px] truncate">{userName}</span>
              </button>
              <button
                onClick={onLogout}
                className="p-2 text-slate-400 hover:text-red-400 rounded-lg hover:bg-slate-800/80 cursor-pointer bg-transparent border-none"
                title="Log Out"
                id="logout-button"
              >
                <LogOut className="w-4.5 h-4.5" />
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleNavClick('auth')}
              className="ml-4 px-5 py-2 rounded-lg text-sm font-bold tracking-wide bg-blue-600 text-white hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-900/20 transition-all cursor-pointer border-none"
              id="desktop-login-button"
            >
              Login
            </button>
          )}
        </div>

        {/* Mobile menu button */}
        <div className="md:hidden flex items-center gap-3">
          {isLoggedIn && (
            <button
              onClick={() => handleNavClick('profile')}
              className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 to-emerald-400 flex items-center justify-center text-xs font-bold text-white border-none"
            >
              {userName.slice(0, 2).toUpperCase()}
            </button>
          )}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-slate-800/80 cursor-pointer bg-transparent border-none"
            id="mobile-menu-toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-800 bg-slate-900 px-4 py-3 flex flex-col gap-1.5 animate-fadeIn">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNavClick(link.id)}
              className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-semibold transition-colors cursor-pointer border-none bg-transparent ${
                currentView === link.id
                  ? 'text-white bg-blue-600 shadow-sm'
                  : 'text-slate-400 hover:text-white hover:bg-slate-800/80'
              }`}
            >
              {link.label}
            </button>
          ))}

          <hr className="my-2 border-slate-800" />

          {isLoggedIn ? (
            <div className="flex items-center justify-between px-4 py-2">
              <span className="text-sm font-semibold text-slate-200 truncate max-w-[180px]">{userName}</span>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-3 py-1.5 text-xs font-bold text-red-400 bg-red-400/10 hover:bg-red-400/20 border-none rounded-lg cursor-pointer animate-scaleUp"
                id="mobile-logout-button"
              >
                <LogOut className="w-3.5 h-3.5" /> Log Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => handleNavClick('auth')}
              className="w-full text-center px-4 py-2.5 rounded-lg text-sm font-bold tracking-wide bg-blue-600 text-white hover:bg-blue-700 border-none cursor-pointer"
              id="mobile-login-button"
            >
              Login / Sign Up
            </button>
          )}
        </div>
      )}
    </header>
  );
}
