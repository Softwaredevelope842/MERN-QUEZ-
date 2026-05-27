/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Play, UserPlus, Users, Clock, Trophy, ArrowRight, Zap, Target, Info } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Quiz, Player } from '../types';

interface HomeProps {
  quizzes: Quiz[];
  onSelectQuiz: (quizId: string) => void;
  setCurrentView: (view: string) => void;
  isLoggedIn: boolean;
  topPlayers: Player[];
}

export default function Home({ quizzes, onSelectQuiz, setCurrentView, isLoggedIn, topPlayers }: HomeProps) {
  // Live ongoing timer countdowns (in seconds)
  const [timer1, setTimer1] = useState(23 * 60 + 45); // Yoga live (23m 45s)
  const [timer2, setTimer2] = useState(5 * 3600 + 12 * 60 + 30); // Senior Citizens live (5h 12m 30s)
  const [timer3, setTimer3] = useState(11 * 3600 + 59 * 60); // Digital India (11h 59m)

  useEffect(() => {
    const interval = setInterval(() => {
      setTimer1((prev) => (prev > 0 ? prev - 1 : 0));
      setTimer2((prev) => (prev > 0 ? prev - 1 : 0));
      setTimer3((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const formatSecs = (totalSecs: number) => {
    const h = Math.floor(totalSecs / 3600);
    const m = Math.floor((totalSecs % 3600) / 60);
    const s = totalSecs % 60;
    if (h > 0) {
      return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
    }
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Split quizzes into Latest and Ongoing
  const liveQuizzes = quizzes.filter((q) => q.status === 'live');
  const upcomingQuizzes = quizzes.filter((q) => q.status === 'upcoming');

  return (
    <div className="animate-fadeIn min-h-screen bg-slate-50">
      {/* HERO SECTION */}
      <div className="max-w-7xl mx-auto px-6 py-12 md:py-20 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
        <div className="lg:col-span-7 space-y-6">
          <h1 className="font-sans font-black text-6xl md:text-8xl leading-none tracking-tight text-slate-900 uppercase">
            COMPETE.<br />
            <span className="text-blue-600 bg-clip-text">CONQUER.</span><br />
            DOMINATE.
          </h1>
          <p className="text-slate-600 text-base md:text-lg leading-relaxed max-w-xl font-medium">
            Join India's most intense quiz tournament platform. Battle the best minds, earn points, and claim your throne on the live global leaderboard.
          </p>
          <div className="flex flex-wrap gap-4 pt-2">
            <button
              onClick={() => {
                const element = document.getElementById('latestSection');
                if (element) {
                  element.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              className="px-8 py-3.5 rounded-xl font-bold text-sm bg-blue-600 text-white flex items-center gap-2 transition-all hover:-translate-y-0.5 hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-500/25 cursor-pointer border-none"
              id="hero-play-button"
            >
              <Play className="w-4.5 h-4.5 fill-current" /> Play Now
            </button>
            <button
              onClick={() => setCurrentView(isLoggedIn ? 'profile' : 'auth')}
              className="px-8 py-3.5 rounded-xl font-bold text-sm text-slate-800 bg-white hover:bg-slate-50 border border-slate-200 shadow-sm flex items-center gap-2 transition-all cursor-pointer"
              id="hero-join-button"
            >
              <UserPlus className="w-4.5 h-4.5 text-blue-600" /> {isLoggedIn ? 'My Dashboard' : 'Join Free'}
            </button>
          </div>

          {/* Mini statistics row */}
          <div className="flex gap-10 pt-8 border-t border-slate-200">
            <div>
              <h3 className="font-sans font-black text-3xl text-blue-600">24K+</h3>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-0.5">Players</p>
            </div>
            <div>
              <h3 className="font-sans font-black text-3xl text-indigo-650">180+</h3>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-0.5">Quizzes</p>
            </div>
            <div>
              <h3 className="font-sans font-black text-3xl text-emerald-600">₹5L+</h3>
              <p className="text-xs uppercase tracking-widest text-slate-400 font-bold mt-0.5">Prizes</p>
            </div>
          </div>
        </div>

        {/* Hero visual elements (right column) */}
        <div className="lg:col-span-5 hidden lg:flex flex-col gap-6 relative">
          <div className="absolute -inset-10 bg-blue-500/5 rounded-full blur-3xl -z-10"></div>
          
          {/* Live indicator card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-600"></div>
            <div className="flex items-center gap-2 mb-3">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-red-50 text-red-650 border border-red-200 text-[10px] font-bold tracking-wider uppercase">
                <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse"></span>
                Live Now
              </span>
            </div>
            <h4 className="font-bold text-slate-900 text-base leading-snug mb-2">
              International Science Olympiad 2026
            </h4>
            <div className="flex gap-4 text-xs text-slate-500 font-semibold mb-3">
              <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5 text-blue-500" /> 1,247 playing</span>
              <span className="flex items-center gap-1"><Clock className="w-3.5 h-3.5 text-blue-550" /> 23:45 left</span>
              <span className="flex items-center gap-1"><Trophy className="w-3.5 h-3.5 text-blue-500" /> 500 pts</span>
            </div>
            <div className="mt-5 space-y-1.5">
              <div className="flex justify-between text-xs text-slate-500 font-bold">
                <span>Participants capacity</span>
                <span className="font-bold text-blue-600">83%</span>
              </div>
              <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full" style={{ width: '83%' }}></div>
              </div>
            </div>
          </div>

          {/* Mini dynamic standings card */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden shadow-sm">
            <div className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
              Top Performers Today
            </div>
            <div className="space-y-3">
              {topPlayers.slice(0, 3).map((player, idx) => (
                <div key={idx} className="flex items-center justify-between p-3 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="flex items-center gap-3">
                    <span className={`font-sans font-bold text-sm ${
                      idx === 0 ? 'text-amber-500' : idx === 1 ? 'text-slate-400' : 'text-amber-700'
                    }`}>
                      0{idx + 1}
                    </span>
                    <div className="w-8 h-8 rounded-full bg-slate-900 flex items-center justify-center font-bold text-[10px] text-white border border-slate-800">
                      {player.init}
                    </div>
                    <span className="text-sm font-bold text-slate-800 truncate max-w-[124px]">
                      {player.name}
                    </span>
                  </div>
                  <span className="text-xs font-sans font-bold text-blue-600">{player.pts} PTS</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <hr className="border-slate-200 max-w-7xl mx-auto my-6" />

      {/* LATEST QUIZZES SECTION */}
      <section id="latestSection" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-sans font-bold text-2xl tracking-tight uppercase flex items-center gap-3 text-slate-900">
            Latest Quizzes
            <span className="text-[10px] font-sans font-extrabold bg-blue-50 text-blue-600 border border-blue-200 px-2.5 py-0.5 rounded-full uppercase tracking-widest">
              New
            </span>
          </h2>
          <button
            onClick={() => setCurrentView('closed-quizzes')}
            className="text-blue-600 text-xs font-bold tracking-wider hover:underline flex items-center gap-1 bg-transparent border-none cursor-pointer"
            id="see-all-quizzes-button"
          >
            See All <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Quizzes list */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {quizzes.slice(0, 4).map((quiz) => {
            const getCategoryStyle = (cat: string) => {
              switch (cat) {
                case 'science':
                  return 'text-blue-600 bg-blue-50 border-blue-250';
                case 'history':
                  return 'text-amber-700 bg-amber-50 border-amber-250';
                case 'sports':
                  return 'text-emerald-700 bg-emerald-50 border-emerald-25';
                case 'economy':
                  return 'text-indigo-700 bg-indigo-50 border-indigo-25';
                default:
                  return 'text-blue-600 bg-blue-50 border-blue-25';
              }
            };

            return (
              <div
                key={quiz.id}
                className="bg-white border border-slate-200 rounded-2xl overflow-hidden hover:-translate-y-1 hover:border-blue-300 hover:shadow-xl transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  {/* Card head / thumbnail */}
                  <div className="h-40 w-full bg-slate-100 flex items-center justify-center text-5xl relative overflow-hidden">
                    {quiz.imageEmoji}
                    <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent"></div>
                    <span className={`absolute top-4 left-4 z-10 text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-lg border ${getCategoryStyle(quiz.category)}`}>
                      {quiz.category}
                    </span>
                  </div>

                  {/* Body details */}
                  <div className="p-5">
                    <h3 className="font-bold text-slate-800 text-base leading-snug tracking-normal group-hover:text-blue-600 transition-colors line-clamp-2 h-12">
                      {quiz.title}
                    </h3>
                    <div className="flex flex-wrap gap-x-4 gap-y-2 text-xs text-slate-500 font-semibold mt-3">
                      <span className="flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5" /> {quiz.duration}
                      </span>
                      <span className="flex items-center gap-1">
                        <Target className="w-3.5 h-3.5" /> {quiz.questionsCount} Qs
                      </span>
                      <span className="flex items-center gap-1">
                        <Users className="w-3.5 h-3.5" /> {Math.round(quiz.participantsCount / 100) / 10}K
                      </span>
                    </div>
                  </div>
                </div>

                {/* Footer action */}
                <div className="px-5 pb-5 pt-3.5 flex items-center justify-between border-t border-slate-100 bg-slate-50/50">
                  <span className="text-xs font-black font-sans text-blue-600 flex items-center gap-1">
                    <Trophy className="w-3.5 h-3.5 fill-current text-blue-500" /> {quiz.maxPoints} PTS
                  </span>
                  
                  {quiz.status === 'live' ? (
                    <button
                      onClick={() => onSelectQuiz(quiz.id)}
                      className="px-4.5 py-2.5 rounded-lg text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 hover:scale-102 transition-all duration-200 cursor-pointer border-none"
                    >
                      Attempt →
                    </button>
                  ) : quiz.status === 'upcoming' ? (
                    <span className="text-xs font-bold px-3 py-1.5 bg-slate-100 border border-slate-200 rounded-lg text-slate-400">
                      Upcoming
                    </span>
                  ) : (
                    <button
                      onClick={() => setCurrentView('closed-quizzes')}
                      className="px-4 py-2 rounded-lg text-xs font-bold text-slate-700 bg-white border border-slate-200 hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      Review
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <hr className="border-slate-200 max-w-7xl mx-auto my-6" />

      {/* ONGOING LIVE TOURNAMENTS */}
      <section id="ongoingSection" className="max-w-7xl mx-auto px-6 py-12">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <h2 className="font-sans font-bold text-2xl tracking-tight uppercase flex items-center gap-3 text-slate-900">
            Ongoing Tournaments
            <span className="text-[10px] font-sans font-bold bg-red-50 text-red-600 border border-red-200 px-2.5 py-0.5 rounded-full uppercase tracking-widest animate-pulse flex items-center gap-1">
              <span className="w-1.5 h-1.5 bg-red-500 rounded-full"></span> Live
            </span>
          </h2>
          <span className="text-slate-500 font-semibold text-xs flex items-center gap-1">
            <Info className="w-3.5 h-3.5" /> Scroll/Swipe horizontally to explore more
          </span>
        </div>

        {/* Horizontal scroll grid */}
        <div className="flex gap-6 overflow-x-auto pb-6 scrollbar-thin">
          
          {/* Ongoing card 1 */}
          <div className="min-w-[320px] max-w-[340px] bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden flex-shrink-0 flex flex-col justify-between hover:border-blue-300 hover:shadow-lg transition-all">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-blue-650"></div>
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <h3 className="font-bold text-slate-800 text-base leading-snug">
                  International Day of Yoga 2026 – Grand Quiz
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 bg-red-50 text-red-650 border border-red-200 rounded-lg whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5 text-red-500" /> {formatSecs(timer1)}
                </span>
              </div>
              <div className="flex gap-4 text-xs text-slate-500 font-semibold mb-4">
                <span className="flex items-center gap-1">30 Questions</span>
                <span className="flex items-center gap-1">500 Points</span>
              </div>
              
              {/* Joined participants avatars */}
              <div className="flex items-center mb-6">
                <div className="flex -space-x-2.5">
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-blue-500 to-teal-400 flex items-center justify-center text-[9px] font-black text-white">AK</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-[9px] font-black text-white">PS</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-emerald-500 to-green-500 flex items-center justify-center text-[9px] font-black text-white">MR</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center text-[9px] font-black text-white">VK</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-500">+1.2K</div>
                </div>
                <span className="text-[11px] text-slate-500 font-semibold ml-3">1,247 players joined</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => onSelectQuiz('yoga-2026')}
                className="px-5 py-2.5 rounded-xl text-xs font-black bg-blue-600 hover:bg-blue-700 hover:shadow-md hover:shadow-blue-500/10 transition-all text-white cursor-pointer border-none"
              >
                Attempt Now <ArrowRight className="w-3.5 h-3.5 inline-block ml-1" />
              </button>
            </div>
          </div>

          {/* Ongoing card 2 */}
          <div className="min-w-[320px] max-w-[340px] bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden flex-shrink-0 flex flex-col justify-between hover:border-blue-300 hover:shadow-lg transition-all">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-indigo-550"></div>
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <h3 className="font-bold text-slate-800 text-base leading-snug">
                  Household Income Survey Awareness Quiz
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 bg-red-50 text-red-655 border border-red-200 rounded-lg whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5 text-red-500" /> {formatSecs(timer2)}
                </span>
              </div>
              <div className="flex gap-4 text-xs text-slate-500 font-semibold mb-4">
                <span className="flex items-center gap-1">5 Questions</span>
                <span className="flex items-center gap-1">250 Points</span>
              </div>
              
              {/* Joined participants avatars */}
              <div className="flex items-center mb-6">
                <div className="flex -space-x-2.5">
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-[9px] font-black text-white">GS</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-emerald-400 to-teal-500 flex items-center justify-center text-[9px] font-black text-white">NK</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-500">+850</div>
                </div>
                <span className="text-[11px] text-slate-500 font-semibold ml-3">853 players joined</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => onSelectQuiz('income-survey')}
                className="px-5 py-2.5 rounded-xl text-xs font-black bg-indigo-600 hover:bg-indigo-700 hover:shadow-md transition-all text-white cursor-pointer border-none"
              >
                Attempt Now <ArrowRight className="w-3.5 h-3.5 inline-block ml-1" />
              </button>
            </div>
          </div>

          {/* Ongoing card 3 */}
          <div className="min-w-[320px] max-w-[340px] bg-white border border-slate-200 rounded-2xl p-6 relative overflow-hidden flex-shrink-0 flex flex-col justify-between hover:border-blue-300 hover:shadow-lg transition-all">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-emerald-555"></div>
            <div>
              <div className="flex justify-between items-start gap-4 mb-4">
                <h3 className="font-bold text-slate-800 text-base leading-snug">
                  IPL 2026 – Cricket Knowledge Champion
                </h3>
                <span className="inline-flex items-center gap-1 text-[11px] font-mono font-bold px-2.5 py-1 bg-red-50 text-red-655 border border-red-200 rounded-lg whitespace-nowrap">
                  <Clock className="w-3.5 h-3.5 text-red-500" /> {formatSecs(timer3)}
                </span>
              </div>
              <div className="flex gap-4 text-xs text-slate-500 font-semibold mb-4">
                <span className="flex items-center gap-1">5 Questions</span>
                <span className="flex items-center gap-1">250 Points</span>
              </div>
              
              {/* Joined participants avatars */}
              <div className="flex items-center mb-6">
                <div className="flex -space-x-2.5">
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-[9px] font-black text-white">RK</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center text-[9px] font-black text-white">TJ</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-gradient-to-br from-emerald-400 to-green-600 flex items-center justify-center text-[9px] font-black text-white">SM</div>
                  <div className="w-7 h-7 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[9px] font-bold text-slate-500">+2.3K</div>
                </div>
                <span className="text-[11px] text-slate-500 font-semibold ml-3">2,341 players joined</span>
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={() => onSelectQuiz('ipl-2026')}
                className="px-5 py-2.5 rounded-xl text-xs font-black bg-emerald-600 hover:bg-emerald-700 hover:shadow-md transition-all text-white cursor-pointer border-none"
              >
                Attempt Now <ArrowRight className="w-3.5 h-3.5 inline-block ml-1" />
              </button>
            </div>
          </div>

        </div>
      </section>
    </div>
  );
}
