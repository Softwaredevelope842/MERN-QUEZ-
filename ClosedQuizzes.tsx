/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Search, Trophy, Calendar, Users, Target, X, BarChart2 } from 'lucide-react';
import { useState } from 'react';
import { Quiz, UserAttempt } from '../types';

interface ClosedQuizzesProps {
  quizzes: Quiz[];
  attempts: UserAttempt[];
  setCurrentView: (view: string) => void;
}

export default function ClosedQuizzes({ quizzes, attempts, setCurrentView }: ClosedQuizzesProps) {
  const [activeCategory, setActiveCategory] = useState<'all' | 'science' | 'history' | 'economy'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedResult, setSelectedResult] = useState<{
    quizTitle: string;
    correct: number;
    wrong: number;
    accuracy: number;
    points: number;
  } | null>(null);

  // Stats bar dynamic totals
  const totalClosedCount = quizzes.filter((q) => q.status === 'closed').length;
  const userAttemptedCount = attempts.length;
  const totalPointsEarned = attempts.reduce((acc, curr) => acc + curr.pointsEarned, 0);

  // Filter quizzes by search query and category
  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchesSearch = quiz.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          quiz.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || quiz.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleViewResult = (quiz: Quiz) => {
    // Check if user has an actual attempt recorded in state
    const realAttempt = attempts.find((a) => a.quizId === quiz.id);

    if (realAttempt) {
      setSelectedResult({
        quizTitle: realAttempt.quizTitle,
        correct: realAttempt.correct,
        wrong: realAttempt.wrong,
        accuracy: realAttempt.efficiency,
        points: realAttempt.pointsEarned
      });
    } else {
      // Provide standard mock values for unattempted closed quizzes
      // or custom default based on quiz criteria
      setSelectedResult({
        quizTitle: quiz.title,
        correct: Math.round(quiz.questionsCount * 0.8),
        wrong: Math.round(quiz.questionsCount * 0.2),
        accuracy: 80,
        points: Math.round(quiz.maxPoints * 0.8)
      });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 animate-fadeIn relative z-10">
      {/* HEADER SECTION */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 mb-12">
        <div>
          <h1 className="font-sans font-black text-4.5xl tracking-wide text-slate-900 uppercase col-span-1">
            CLOSED QUIZZES
          </h1>
          <p className="text-slate-400 mt-2 text-sm font-semibold">
            Review your past performances and check final results
          </p>
        </div>

        {/* Search and category filters */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-xl overflow-hidden shadow-xs">
            <input
              type="text"
              placeholder="Search for quiz..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="bg-transparent border-none text-slate-800 px-4 py-2.5 text-sm placeholder-slate-400 outline-none w-56 focus:w-64 transition-all"
            />
            <button className="px-4 py-3 bg-blue-600 hover:bg-blue-700 text-white border-none font-bold text-xs transition-colors cursor-pointer flex items-center justify-center">
              <Search className="w-4 h-4" />
            </button>
          </div>

          {[
            { id: 'all', label: 'All' },
            { id: 'science', label: 'Science' },
            { id: 'history', label: 'History' },
            { id: 'economy', label: 'Economy' }
          ].map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as any)}
              className={`px-4 py-2.5 rounded-xl border text-xs font-bold cursor-pointer transition-all ${
                activeCategory === cat.id
                  ? 'bg-blue-50 text-blue-600 border-blue-200'
                  : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-55 hover:text-slate-800 shadow-xs'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* STATS BAR ROW */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-12">
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-sm font-semibold">
            📊
          </div>
          <div>
            <div className="font-sans font-black text-2xl text-slate-900">{totalClosedCount}</div>
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold mt-0.5">Total Closed</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center text-sm font-semibold">
            🏆
          </div>
          <div>
            <div className="font-sans font-black text-2xl text-slate-900">{userAttemptedCount}</div>
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold mt-0.5">You Attempted</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-indigo-50 text-indigo-600 flex items-center justify-center text-sm font-semibold">
            💎
          </div>
          <div>
            <div className="font-sans font-black text-2xl text-slate-900">{totalPointsEarned}</div>
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold mt-0.5">Pts Earned</div>
          </div>
        </div>
        <div className="bg-white border border-slate-200 rounded-2xl p-5 flex items-center gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center text-sm font-semibold">
            👥
          </div>
          <div>
            <div className="font-sans font-black text-2xl text-slate-900">48K+</div>
            <div className="text-[10px] tracking-wider uppercase text-slate-400 font-bold mt-0.5">Participants</div>
          </div>
        </div>
      </div>

      {/* CLOSED QUIZZES GRID */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredQuizzes.length > 0 ? (
          filteredQuizzes.map((quiz) => (
            <div
              key={quiz.id}
              className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-blue-400 transition-all shadow-sm flex flex-col justify-between"
            >
              <div>
                {/* Visual thumb */}
                <div className="h-44 bg-slate-50 flex items-center justify-center text-5xl relative overflow-hidden">
                  {quiz.imageEmoji}
                  <div className="absolute inset-0 bg-gradient-to-t from-white/10 to-transparent"></div>
                  <span className={`absolute top-4 right-4 text-[10px] font-bold uppercase tracking-widest px-2.5 py-1 rounded-md border ${
                    quiz.status === 'closed'
                      ? 'bg-red-50 text-red-700 border-red-200'
                      : 'bg-indigo-50 text-indigo-700 border-indigo-250'
                  }`}>
                    {quiz.status === 'closed' ? 'Closed' : 'Upcoming'}
                  </span>
                </div>

                {/* Body details */}
                <div className="p-5 bg-white">
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    {quiz.category}
                  </span>
                  <h3 className="font-bold text-slate-800 text-base leading-snug line-clamp-2 h-12 mt-1">
                    {quiz.title}
                  </h3>
                  <div className="text-xs text-slate-400 flex items-center gap-1.5 mt-3 font-semibold">
                    <Calendar className="w-4 h-4 text-blue-500" /> {quiz.duration}
                  </div>

                  {/* Micro stats table */}
                  <div className="flex gap-6 mt-5 pt-4 border-t border-slate-100">
                    <div>
                      <div className="font-extrabold text-sm text-slate-800">
                        {Math.round(quiz.participantsCount / 100) / 10}K
                      </div>
                      <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Participants</div>
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-slate-800">{quiz.questionsCount}</div>
                      <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Questions</div>
                    </div>
                    <div>
                      <div className="font-extrabold text-sm text-slate-800">{quiz.maxPoints}</div>
                      <div className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">Max Pts</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action buttons */}
              <div className="px-5 pb-5 pt-3 flex gap-3 bg-slate-50/50 border-t border-slate-100">
                {quiz.status === 'closed' ? (
                  <>
                    <button
                      onClick={() => handleViewResult(quiz)}
                      className="flex-1 py-2.5 rounded-xl font-bold text-xs bg-blue-600 hover:bg-blue-700 text-white flex items-center justify-center gap-1.5 transition-all shadow-xs border-none cursor-pointer"
                    >
                      <Trophy className="w-4 h-4 text-white" /> My Result
                    </button>
                    <button
                      onClick={() => setCurrentView('leaderboard')}
                      className="px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer shadow-xs"
                    >
                      Ranks
                    </button>
                  </>
                ) : (
                  <button
                    disabled
                    className="w-full py-2.5 rounded-xl text-center text-xs font-bold bg-slate-55 text-slate-400 border border-slate-200"
                  >
                    Not Active Yet
                  </button>
                )}
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-1 md:col-span-3 text-center py-16 text-slate-400 flex flex-col items-center justify-center gap-2">
            <Search className="w-12 h-12 stroke-1 opacity-40 text-slate-400" />
            <p className="font-medium">No closed quizzes found matching your parameters</p>
          </div>
        )}
      </div>

      {/* DETAILED SUMMARY RESULT MODAL */}
      {selectedResult && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6 animate-fadeIn"
          onClick={() => setSelectedResult(null)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 max-w-md w-full relative shadow-xl animate-scaleUp text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedResult(null)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer bg-transparent border-none"
              id="close-result-modal-button"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <div className="text-4xl text-center mb-2">🏆</div>
            <h3 className="font-sans font-black text-2.5xl tracking-tight text-slate-900 text-center leading-tight mb-1">
              {selectedResult.quizTitle}
            </h3>
            <p className="text-center text-slate-400 text-xs uppercase font-bold tracking-widest mb-6">
              Your Performance Summary
            </p>

            {/* Absolute points metric */}
            <div className="text-center mb-6">
              <div className="font-sans font-black text-6xl text-blue-600">{selectedResult.points}</div>
              <div className="text-xs text-slate-450 font-bold uppercase tracking-wider mt-1">Points Earned</div>
            </div>

            {/* Correct/wrong split boxes */}
            <div className="grid grid-cols-3 gap-3 mb-6">
              <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2xl text-emerald-700">{selectedResult.correct}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Correct</div>
              </div>
              <div className="bg-red-50 border border-red-200 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2xl text-red-600">{selectedResult.wrong}</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Wrong</div>
              </div>
              <div className="bg-blue-50 border border-blue-200 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2xl text-blue-700">{selectedResult.accuracy}%</div>
                <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1">Accuracy</div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => {
                  setSelectedResult(null);
                  setCurrentView('leaderboard');
                }}
                className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all border-none cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10"
                id="modal-view-leaderboard-button"
              >
                <BarChart2 className="w-4.5 h-4.5" /> Full Leaderboard
              </button>
              <button
                onClick={() => setSelectedResult(null)}
                className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 font-bold rounded-xl text-sm cursor-pointer"
              >
                Close Window
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
