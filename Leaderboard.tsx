/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Info, Search, ArrowUp, ArrowDown, Minus, X, Star, ShieldCheck, Users } from 'lucide-react';
import { useState } from 'react';
import { Player } from '../types';

interface LeaderboardProps {
  players: Player[];
}

export default function Leaderboard({ players }: LeaderboardProps) {
  const [activeTab, setActiveTab] = useState<'overall' | 'today' | 'prev' | 'week'>('overall');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFormulaPopup, setShowFormulaPopup] = useState(false);

  // Generate variant data based on active tab to simulate real-time updates
  const getTabPlayers = () => {
    let list = [...players];
    if (activeTab === 'today') {
      // Modify scores slightly for today's filter
      list = list.map((p, i) => {
        // Deterministic variation based on name
        const variation = (p.name.length * 13) % 40;
        return {
          ...p,
          pts: Math.round(p.pts * 0.1) + variation,
          acc: Math.min(100, p.acc + (i % 3 === 0 ? 2 : -2))
        };
      });
    } else if (activeTab === 'prev') {
      list = list.map((p, i) => {
        const variation = (p.name.length * 7) % 35;
        return {
          ...p,
          pts: Math.round(p.pts * 0.08) + variation + 10,
          acc: Math.max(50, p.acc + (i % 2 === 0 ? 1 : -3))
        };
      });
    } else if (activeTab === 'week') {
      list = list.map((p, i) => {
        const variation = (p.name.length * 27) % 150;
        return {
          ...p,
          pts: Math.round(p.pts * 0.4) + variation,
          acc: Math.min(100, Math.max(50, p.acc + (i % 4 === 0 ? 3 : -1)))
        };
      });
    }

    // Always sort descending by points inside the tab
    return list.sort((a, b) => b.pts - a.pts).map((p, idx) => ({ ...p, rank: idx + 1 }));
  };

  const processedPlayers = getTabPlayers();

  // Get podium players (Ranks 1, 2, and 3)
  const rank1 = processedPlayers.find((p) => p.rank === 1);
  const rank2 = processedPlayers.find((p) => p.rank === 2);
  const rank3 = processedPlayers.find((p) => p.rank === 3);

  // Remainder list (rank 4 onwards)
  const listPlayers = processedPlayers.filter((p) => p.rank > 3);

  // Filter list of remaining players based on search query
  const filteredListPlayers = listPlayers.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.tag.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="max-w-5xl mx-auto px-6 py-12 animate-fadeIn relative z-10 bg-slate-50 rounded-2xl">
      <div className="text-center mb-12">
        <h1 className="font-sans font-extrabold text-4xl md:text-5xl tracking-tight text-slate-900 uppercase">
          LEADERBOARD
        </h1>
        <p className="text-slate-500 font-medium mt-2 text-sm md:text-base">
          Analyze your competition — practice hard, climb higher
        </p>
      </div>

      {/* PODIUM SYSTEM */}
      <div className="flex items-end justify-center gap-4 md:gap-8 mb-16 px-2 md:px-6">
        {/* SECOND PLACE (LEFT) */}
        {rank2 && (
          <div className="flex flex-col items-center gap-2.5 w-24 md:w-32">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-slate-300 bg-slate-100 flex items-center justify-center font-sans font-bold text-xl text-slate-500 shadow-sm">
              {rank2.init}
            </div>
            <div className="text-center">
              <div className="text-xs md:text-sm font-bold max-w-[100px] md:max-w-[130px] truncate text-slate-800">{rank2.name}</div>
              <div className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">{rank2.pts} PTS</div>
            </div>
            {/* STAND */}
            <div className="h-16 md:h-20 w-full rounded-t-xl bg-gradient-to-b from-slate-200/50 to-slate-100/5 text-slate-500 border border-slate-200/80 flex items-center justify-center font-sans font-bold text-lg md:text-xl shadow-xs">
              II
            </div>
          </div>
        )}

        {/* FIRST PLACE (CENTER) */}
        {rank1 && (
          <div className="flex flex-col items-center gap-2.5 w-28 md:w-36">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full border-3 border-blue-500 bg-blue-50 flex items-center justify-center font-sans font-bold text-2xl text-blue-600 relative shadow-md shadow-blue-500/10">
              <span className="absolute -top-5.5 text-base md:text-xl animate-bounce">👑</span>
              {rank1.init}
            </div>
            <div className="text-center">
              <div className="text-sm md:text-base font-black max-w-[120px] md:max-w-[160px] truncate text-blue-600">{rank1.name}</div>
              <div className="text-xs text-slate-800 font-black uppercase tracking-wider">{rank1.pts} PTS</div>
            </div>
            {/* STAND */}
            <div className="h-24 md:h-28 w-full rounded-t-xl bg-gradient-to-b from-blue-100 to-slate-50 text-blue-600 border border-blue-200 flex items-center justify-center font-sans font-black text-2xl md:text-3xl shadow-sm">
              I
            </div>
          </div>
        )}

        {/* THIRD PLACE (RIGHT) */}
        {rank3 && (
          <div className="flex flex-col items-center gap-2.5 w-24 md:w-32">
            <div className="w-14 h-14 md:w-16 md:h-16 rounded-full border-2 border-amber-300 bg-amber-50 flex items-center justify-center font-sans font-bold text-xl text-amber-700 shadow-sm">
              {rank3.init}
            </div>
            <div className="text-center">
              <div className="text-xs md:text-sm font-bold max-w-[100px] md:max-w-[130px] truncate text-slate-700">{rank3.name}</div>
              <div className="text-[10px] md:text-xs text-slate-500 font-bold uppercase tracking-wider">{rank3.pts} PTS</div>
            </div>
            {/* STAND */}
            <div className="h-12 md:h-16 w-full rounded-t-xl bg-gradient-to-b from-amber-100/50 to-amber-50/5 text-amber-700 border border-amber-200/50 flex items-center justify-center font-sans font-bold text-base md:text-lg shadow-xs">
              III
            </div>
          </div>
        )}
      </div>

      {/* SEARCH & FILTERS CONTROLS */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
        {/* Tab switchers */}
        <div className="flex gap-1 bg-slate-100 border border-slate-200 rounded-xl p-1 w-full md:w-auto overflow-x-auto">
          {[
            { id: 'overall', label: 'Overall' },
            { id: 'today', label: 'Today' },
            { id: 'prev', label: 'Previous Day' },
            { id: 'week', label: 'This Week' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4.5 py-2 rounded-lg text-xs font-bold whitespace-nowrap cursor-pointer transition-all border-none ${
                activeTab === tab.id
                  ? 'bg-white text-slate-800 border border-slate-200 shadow-sm'
                  : 'text-slate-500 hover:text-slate-800 bg-transparent'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        {/* Search Input bar */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search player..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full md:w-56 bg-white border border-slate-200 rounded-xl py-2 pl-9 pr-4 text-sm text-slate-800 placeholder-slate-400 outline-none focus:border-blue-500 shadow-xs transition-colors"
          />
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        </div>
      </div>

      {/* LEADERBOARD TABLE GRID */}
      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm">
        {/* Table header */}
        <div className="grid grid-cols-12 px-6 py-3.5 text-[11px] font-sans font-bold text-slate-500 uppercase tracking-wider bg-slate-50 border-b border-slate-200 text-left">
          <div className="col-span-2 md:col-span-1"># Rank</div>
          <div className="col-span-6 md:col-span-6">Player</div>
          <div className="col-span-4 md:col-span-3 flex items-center gap-1.5 justify-start">
            Accuracy
            <button
              onClick={() => setShowFormulaPopup(true)}
              className="p-0.5 text-blue-600 hover:text-blue-800 hover:scale-115 transition-transform cursor-pointer bg-transparent border-none"
              title="Accuracy Formula"
              id="accuracy-formula-button"
            >
              <Info className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="hidden md:block md:col-span-1 text-center">Score</div>
          <div className="col-span-3 md:col-span-1 text-right md:text-center">PTS</div>
        </div>

        {/* Table rows */}
        <div className="divide-y divide-slate-100">
          {filteredListPlayers.length > 0 ? (
            filteredListPlayers.map((player) => (
              <div
                key={player.name}
                className={`grid grid-cols-12 px-6 py-4 items-center text-sm transition-all hover:bg-slate-50/50 ${
                  player.me ? 'bg-blue-50/50 border-l-4 border-blue-600' : ''
                }`}
              >
                {/* Rank number */}
                <div className="col-span-2 md:col-span-1 font-sans font-bold text-base text-slate-400">
                  0{player.rank}
                </div>

                {/* Player details */}
                <div className="col-span-6 md:col-span-6 flex items-center gap-3">
                  <div
                    className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-xs text-white shadow-xs"
                    style={{ background: player.bg }}
                  >
                    {player.init}
                  </div>
                  <div className="truncate">
                    <span className="font-bold text-slate-800 block truncate max-w-[120px] md:max-w-[280px]">
                      {player.name}
                      {player.me && (
                        <span className="ml-2 text-[9px] bg-blue-150 text-blue-600 border border-blue-250 rounded px-1 py-0.5 uppercase font-sans font-bold">
                          You
                        </span>
                      )}
                    </span>
                    <span className="text-xs text-slate-400 font-semibold block">{player.tag}</span>
                  </div>
                </div>

                {/* Accuracy percentage bar */}
                <div className="col-span-4 md:col-span-3 flex flex-col justify-center">
                  <span className="font-bold text-slate-700">{player.acc}%</span>
                  <div className="w-20 md:w-32 h-2 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full"
                      style={{ width: `${player.acc}%` }}
                    ></div>
                  </div>
                </div>

                {/* Score badge indicator */}
                <div className="hidden md:flex md:col-span-1 items-center justify-center">
                  {player.change > 0 ? (
                    <span className="inline-flex items-center gap-0.5 text-xs text-emerald-600 font-bold bg-emerald-50 px-1.5 py-0.5 rounded border border-emerald-100">
                      <ArrowUp className="w-3 h-3" />+{player.change}
                    </span>
                  ) : player.change < 0 ? (
                    <span className="inline-flex items-center gap-0.5 text-xs text-red-600 font-bold bg-red-50 px-1.5 py-0.5 rounded border border-red-100">
                      <ArrowDown className="w-3 h-3" />{player.change}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 text-xs text-slate-400 font-bold">
                      <Minus className="w-3 h-3" /> —
                    </span>
                  )}
                </div>

                {/* Score points */}
                <div className="col-span-3 md:col-span-1 text-right md:text-center font-sans font-black text-blue-600 text-base">
                  {player.pts}
                </div>
              </div>
            ))
          ) : (
            <div className="p-8 text-center text-slate-400 font-medium">
              No players found matching your search term.
            </div>
          )}
        </div>
      </div>

      {/* INFOBAR BADGES */}
      <div className="flex flex-wrap gap-4 mt-8">
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold shadow-xs">
          <ArrowUp className="w-3.5 h-3.5 text-blue-500" /> Rankings update in real time
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold shadow-xs">
          <ShieldCheck className="w-3.5 h-3.5 text-blue-500" /> Verified anti-cheat secure scores
        </div>
        <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white border border-slate-200 text-slate-600 text-xs font-semibold shadow-xs">
          <Users className="w-3.5 h-3.5 text-blue-500" /> 24,381 total global active competitors
        </div>
      </div>

      {/* ACCURACY FORMULA MODAL POPUP */}
      {showFormulaPopup && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setShowFormulaPopup(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 max-w-sm w-full relative outline-none shadow-xl animate-scaleUp text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setShowFormulaPopup(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer bg-transparent border-none"
              id="close-formula-popup-button"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-sans font-bold text-2xl text-slate-900 mb-3">
              Accuracy Metrics
            </h3>
            <p className="text-sm text-slate-500 leading-relaxed mb-4 font-semibold">
              Accuracy represents the aggregate percentage of correct answers chosen by a player across all valid tournament attempts. Higher values mean superior scoring efficiency.
            </p>
            <div className="bg-blue-50 border border-blue-200 rounded-xl p-4 text-xs font-bold text-blue-700">
              Accuracy = (Correct Answers ÷ Total Questions Attempted) × 100
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
