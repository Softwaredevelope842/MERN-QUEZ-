/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Trophy } from 'lucide-react';

interface FooterProps {
  setCurrentView: (view: string) => void;
}

export default function Footer({ setCurrentView }: FooterProps) {
  return (
    <footer className="relative z-10 bg-slate-900 border-t border-slate-800 py-8 px-6 mt-16">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
        <button
          onClick={() => setCurrentView('home')}
          className="font-sans font-black text-lg tracking-wider text-white bg-transparent border-none cursor-pointer hover:opacity-95"
          id="footer-brand-button"
        >
          QUIZ<span className="text-blue-500">ARENA</span>
        </button>

        <div className="flex flex-wrap justify-center gap-6">
          <button
            onClick={() => setCurrentView('closed-quizzes')}
            className="flex items-center gap-1.5 text-slate-400 hover:text-white text-sm font-semibold bg-transparent border-none cursor-pointer transition-colors"
            id="footer-results-button"
          >
            <Trophy className="w-4 h-4 text-blue-500" /> View Results
          </button>
          <button
            onClick={() => setCurrentView('leaderboard')}
            className="text-slate-400 hover:text-white text-sm font-semibold bg-transparent border-none cursor-pointer transition-colors"
            id="footer-leaderboard-button"
          >
            Leaderboard
          </button>
          <button
            onClick={() => setCurrentView('profile')}
            className="text-slate-400 hover:text-white text-sm font-semibold bg-transparent border-none cursor-pointer transition-colors"
            id="footer-profile-button"
          >
            My Profile
          </button>
        </div>

        <p className="text-slate-500 text-xs text-center sm:text-right font-medium">
          &copy; 2026 QuizArena. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
