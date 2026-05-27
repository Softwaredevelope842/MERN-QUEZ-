/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Award, Star, Pencil, Trophy, History, BarChart2, CheckCircle2, ShieldAlert, X, HeartPulse, Cpu, Landmark, Sparkles } from 'lucide-react';
import { useState } from 'react';
import { UserAttempt, Player } from '../types';

interface ProfileProps {
  attempts: UserAttempt[];
  topPlayers: Player[];
  userName: string;
  onUpdateProfile: (name: string, bio: string) => void;
  userBio: string;
}

export default function Profile({ attempts, topPlayers, userName, onUpdateProfile, userBio }: ProfileProps) {
  const [activeTab, setActiveTab] = useState<'activities' | 'past' | 'performance'>('activities');
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(userName);
  const [editBio, setEditBio] = useState(userBio);

  const getInitials = (nameStr: string) => {
    return nameStr
      .split(' ')
      .map((w) => w[0])
      .join('')
      .toUpperCase()
      .slice(0, 2);
  };

  // Find overall ranking of Gaurav in dynamic leaderboards
  const pointsSum = attempts.reduce((acc, current) => acc + current.pointsEarned, 0);
  const totalCorrect = attempts.reduce((acc, current) => acc + current.correct, 0);
  const totalQuestions = attempts.reduce((acc, current) => acc + current.correct + current.wrong + current.skipped, 0);
  const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

  // Find rank dynamically by placing Gaurav in the top players
  const allStandings = [...topPlayers]
    .sort((a, b) => b.pts - a.pts)
    .map((p, idx) => ({ ...p, rank: idx + 1 }));
  
  const gauravStanding = allStandings.find((p) => p.me);
  const dynamicRankStr = gauravStanding ? `#${gauravStanding.rank}` : '#4';

  const handleSaveProfile = () => {
    if (editName.trim()) {
      onUpdateProfile(editName, editBio);
      setIsEditing(false);
    }
  };

  // Performance analytics: Accuracy per successful quiz attempt (max 7 items)
  const accuracyDataset = attempts.slice().reverse().map((a) => ({
    label: a.quizTitle.length > 15 ? a.quizTitle.slice(0, 15) + '...' : a.quizTitle,
    val: a.efficiency,
    score: a.pointsEarned
  }));

  const getQuizMarkerColor = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'science':
        return '#22c55e';
      case 'economy':
        return '#indigo';
      case 'sports':
        return '#ef4444';
      case 'history':
        return '#a855f7';
      default:
        return '#f0b429';
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-6 py-6 animate-fadeIn bg-slate-50">
      {/* Cover graphics background */}
      <div className="h-44 rounded-2xl mb-[-60px] bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 border border-slate-200 relative overflow-hidden shadow-sm z-0">
        <div className="absolute inset-0 opacity-10 bg-[radial-gradient(ellipse_60%_60%_at_50%_-10%,#3b82f6,transparent)]"></div>
        {/* Striped design accent */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: 'repeating-linear-gradient(45deg, #3b82f6 0px, #3b82f6 1px, transparent 1px, transparent 10px)',
          backgroundSize: '15px 15px'
        }}></div>
      </div>
 
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 relative z-10 items-start">
        {/* LEFT COLUMN: VISUAL AVATAR CARD & BIO EDIT & STATS */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white border border-slate-200 rounded-2xl p-6 text-center relative pt-16 shadow-sm">
            {/* Round Avatar initials bubble */}
            <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center font-sans font-black text-2.5xl text-white border-4 border-white absolute top-[-40px] left-1/2 -translate-x-1/2 shadow-md">
              {getInitials(userName)}
              <button
                onClick={() => setIsEditing(true)}
                className="absolute bottom-0 right-0 w-6.5 h-6.5 rounded-full bg-blue-600 text-white border-2 border-white flex items-center justify-center cursor-pointer transition-transform hover:scale-110 shadow-sm"
                title="Edit Details"
                id="edit-avatar-button"
              >
                <Pencil className="w-3 h-3" />
              </button>
            </div>
 
            <h2 className="font-sans font-black text-2xl tracking-wide text-slate-900">{userName}</h2>
            <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-widest font-bold">
              User ID: #131234285 &nbsp;·&nbsp; Joined Jan 2026
            </p>
 
            <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-blue-50 border border-blue-200 text-blue-600 text-xs font-bold tracking-normal my-4">
              <Star className="w-3.5 h-3.5 fill-current text-blue-500" />
              Rank {dynamicRankStr} Overall
            </div>
 
            <p className="text-sm text-slate-500 leading-relaxed mb-6 font-medium italic">
              "{userBio || 'No bio written yet. Click the edit pencil above to write your tournament bio.'}"
            </p>
 
            <button
              onClick={() => setIsEditing(true)}
              className="w-full py-2.5 rounded-xl border border-slate-250 bg-white hover:bg-slate-50 text-slate-700 transition-all text-xs font-bold tracking-wide flex items-center justify-center gap-2 cursor-pointer shadow-xs"
              id="edit-profile-action-button"
            >
              <Pencil className="w-4 h-4 text-blue-500" /> Edit Profile
            </button>
          </div>
 
          {/* MY STATISTICS BOARD */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm">
            <h3 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest mb-4">
              My Statistics Summary
            </h3>
            <div className="grid grid-cols-2 gap-3.5">
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2.5xl text-blue-600">{pointsSum}</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-450 mt-0.5">Total Points</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2.5xl text-indigo-650">{dynamicRankStr}</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-455 mt-0.5">Global Rank</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2.5xl text-emerald-600">{overallAccuracy}%</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-450 mt-0.5">Accuracy</div>
              </div>
              <div className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                <div className="font-sans font-black text-2.5xl text-purple-600">{attempts.length}</div>
                <div className="text-[10px] uppercase font-bold tracking-wider text-slate-450 mt-0.5">Completed</div>
              </div>
            </div>
          </div>
 
          {/* UNLOCKED REWARD BADGES */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm font-sans">
            <h3 className="text-xs font-sans font-bold text-slate-400 uppercase tracking-widest mb-4">
              My Earned Badges
            </h3>
            <div className="flex flex-wrap gap-3">
              <div className="flex flex-col items-center gap-1.5 p-3 w-20 bg-slate-50 border border-slate-100 rounded-xl text-center" title="Unlocked by playing multiple tournaments">
                <Award className="w-8 h-8 text-amber-500" />
                <span className="text-[10px] font-bold text-slate-500">Champion</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 w-20 bg-slate-50 border border-slate-100 rounded-xl text-center" title="Unlocked by keeping scoring speeds high">
                <Sparkles className="w-8 h-8 text-blue-500" />
                <span className="text-[10px] font-bold text-slate-500">Speed</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 w-20 bg-slate-50 border border-slate-100 rounded-xl text-center" title="Unlocked by achieving greater than 80% accuracy">
                <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                <span className="text-[10px] font-bold text-slate-500">Accurate</span>
              </div>
              <div className="flex flex-col items-center gap-1.5 p-3 w-20 bg-slate-50 border border-slate-100 rounded-xl text-center opacity-30 cursor-not-allowed" title="Solve 15+ quizzes to unlock Legend status">
                <Star className="w-8 h-8 text-neutral-400" />
                <span className="text-[10px] text-neutral-400 font-bold">Legend</span>
              </div>
            </div>
          </div>
        </div>
 
        {/* RIGHT COLUMN: NAV TABS & TAB CONTENT SECTIONS */}
        <div className="lg:col-span-8 space-y-6">
          {/* Tabs bar selector */}
          <div className="flex gap-2.5 border-none bg-transparent">
            {[
              { id: 'activities', label: 'Activities', icon: Trophy },
              { id: 'past', label: 'Past Quizzes', icon: History },
              { id: 'performance', label: 'Performance', icon: BarChart2 }
            ].map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as any)}
                  className={`flex items-center gap-2 px-5 py-3 rounded-xl text-sm font-bold transition-all cursor-pointer border border-transparent ${
                    activeTab === tab.id
                      ? 'bg-white text-slate-800 border-slate-200 shadow-sm'
                      : 'text-slate-500 hover:text-slate-800 bg-transparent'
                  }`}
                >
                  <Icon className="w-4.5 h-4.5 text-blue-600" />
                  {tab.label}
                </button>
              );
            })}
          </div>
 
          {/* TAB 1: ACTIVITIES TABLE LIST */}
          {activeTab === 'activities' && (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-fadeIn">
              <div className="flex items-center justify-between px-6 py-4.5 border-b border-slate-200 bg-slate-50">
                <h2 className="font-sans font-bold text-lg tracking-tight uppercase text-slate-900">Recent Activities Log</h2>
                <span className="text-xs font-bold text-blue-600 font-mono uppercase bg-blue-50 px-3 py-1 rounded-lg border border-blue-150">
                  {attempts.length} attempts completed
                </span>
              </div>
 
              {/* Grid header row */}
              <div className="grid grid-cols-12 px-6 py-3 text-[10px] font-sans font-bold text-slate-500 uppercase tracking-widest bg-slate-50/50 border-b border-slate-150">
                <div className="col-span-5 md:col-span-6">Quiz Tournament Name</div>
                <div className="col-span-3 md:col-span-2 text-center">Attempt Date</div>
                <div className="col-span-2 md:col-span-2 text-center">Efficiency</div>
                <div className="col-span-2 md:col-span-2 text-right">Points</div>
              </div>
 
              <div className="divide-y divide-slate-100">
                {attempts.map((attempt, index) => {
                  const getEffBadgeClass = (eff: number) => {
                    if (eff >= 80) return 'text-emerald-700 bg-emerald-50 border-emerald-200';
                    if (eff >= 50) return 'text-amber-700 bg-amber-50 border-amber-200';
                    return 'text-red-700 bg-red-50 border-red-200';
                  };
 
                  return (
                    <div key={index} className="grid grid-cols-12 px-6 py-4 items-center text-sm hover:bg-slate-50/50 transition-colors">
                      {/* Name of the quiz with mini categorization dot indicator */}
                      <div className="col-span-5 md:col-span-6 flex items-center gap-3">
                        <span
                          className="w-2.5 h-2.5 rounded-full flex-shrink-0"
                          style={{ backgroundColor: getQuizMarkerColor(attempt.category) }}
                        ></span>
                        <span className="font-bold text-slate-800 block truncate max-w-[120px] md:max-w-[280px]">
                          {attempt.quizTitle}
                        </span>
                      </div>
 
                      {/* Date details */}
                      <div className="col-span-3 md:col-span-2 text-center text-xs text-slate-400 font-bold">
                        {attempt.date}
                      </div>
 
                      {/* Efficiency performance tag */}
                      <div className="col-span-2 md:col-span-2 text-center">
                        <span className={`inline-block text-[10px] font-extrabold px-2.5 py-1 rounded-md border ${getEffBadgeClass(attempt.efficiency)}`}>
                          {attempt.efficiency}%
                        </span>
                      </div>
 
                      {/* Points earned */}
                      <div className="col-span-2 md:col-span-2 text-right font-mono font-black text-blue-600">
                        +{attempt.pointsEarned} PTS
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
 
          {/* TAB 2: PAST QUIZZES RESULTS SUMMARY */}
          {activeTab === 'past' && (
            <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm animate-fadeIn">
              <div className="px-6 py-4.5 border-b border-slate-200 bg-slate-50">
                <h2 className="font-sans font-bold text-lg tracking-tight uppercase text-slate-900">All Term Historic Results</h2>
              </div>
 
              <div className="divide-y divide-slate-100">
                {attempts.length > 0 ? (
                  attempts.map((attempt, index) => (
                    <div key={index} className="p-6 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:bg-slate-50/50 transition-colors">
                      <div className="space-y-1">
                        <h4 className="font-bold text-slate-800 text-base">{attempt.quizTitle}</h4>
                        <div className="flex gap-4 text-xs text-slate-400 font-bold">
                          <span>Attempted on: <strong className="text-slate-700">{attempt.date}</strong></span>
                          <span>Correct Selected: <strong className="text-emerald-700">{attempt.correct}</strong></span>
                          <span>Wrong: <strong className="text-red-700">{attempt.wrong}</strong></span>
                        </div>
                      </div>
 
                      <div className="flex items-center gap-6">
                        <div className="text-left md:text-right">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Accuracy Score</div>
                          <div className="text-blue-600 font-sans font-black text-xl">{attempt.efficiency}%</div>
                        </div>
                        <div className="text-left md:text-right">
                          <div className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">Scored Points</div>
                          <div className="text-indigo-650 font-sans font-black text-xl">+{attempt.pointsEarned} PTS</div>
                        </div>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="p-8 text-center text-slate-400 font-medium">
                    You haven't attempted any quizzes in this profile history yet.
                  </div>
                )}
              </div>
            </div>
          )}
 
          {/* TAB 3: PERFORMANCE CHARTS */}
          {activeTab === 'performance' && (
            <div className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 shadow-sm animate-fadeIn space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <h2 className="font-sans font-bold text-lg tracking-tight uppercase text-slate-900">Visual Performance Analytics</h2>
                  <p className="text-xs text-slate-400 mt-0.5 font-bold">Tracking your recent scoring efficiency across quizzes</p>
                </div>
                <div className="inline-flex items-center gap-1 text-xs text-emerald-700 font-bold bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200 self-start sm:self-auto">
                  +12% vs last tournament average
                </div>
              </div>
 
              {/* Dynamic bar charts */}
              {accuracyDataset.length > 0 ? (
                <div className="space-y-6 pt-4">
                  <div className="flex gap-2.5 items-end h-44 border-b border-slate-100 pb-2">
                    {accuracyDataset.map((dataPoint, idx) => (
                      <div key={idx} className="flex-1 flex flex-col items-center justify-end gap-2 group h-full">
                        <div className="text-[10px] font-bold text-white opacity-0 group-hover:opacity-100 transition-opacity bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                          {dataPoint.val}%
                        </div>
                        <div
                          className="w-full max-w-[32px] bg-gradient-to-t from-blue-500 to-indigo-600 rounded-t-lg transition-all duration-500 ease-out hover:brightness-105 shadow-xs"
                          style={{ height: `${dataPoint.val}%` }}
                        ></div>
                        <span className="text-[10px] font-bold font-mono text-blue-600">
                          {dataPoint.score}P
                        </span>
                      </div>
                    ))}
                  </div>
                  {/* Labels index list */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 pt-2">
                    {accuracyDataset.map((dataPoint, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[11px] text-slate-500 font-bold">
                        <span className="w-2.5 h-2.5 rounded-full bg-gradient-to-r from-blue-500 to-indigo-600 flex-shrink-0"></span>
                        <span className="truncate" title={dataPoint.label}>{dataPoint.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center text-slate-400 font-medium">
                  No performances to map. Complete quizzes to populate analytics.
                </div>
              )}
            </div>
          )}
        </div>
      </div>
 
      {/* EDIT PROFILE MODAL DIALOG */}
      {isEditing && (
        <div
          className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center p-6"
          onClick={() => setIsEditing(false)}
        >
          <div
            className="bg-white border border-slate-200 rounded-2xl p-6 md:p-8 max-w-md w-full relative shadow-xl animate-scaleUp text-slate-800"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setIsEditing(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-slate-600 hover:bg-slate-50 cursor-pointer bg-transparent border-none"
              id="close-edit-profile-modal-button"
            >
              <X className="w-4.5 h-4.5" />
            </button>
            <h3 className="font-sans font-bold text-2.5xl text-slate-900 tracking-tight mb-6">
              Edit Player Credentials
            </h3>
 
            <div className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Full Player Name</label>
                <input
                  type="text"
                  value={editName}
                  onChange={(e) => setEditName(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 text-sm text-slate-800 focus:border-blue-500 outline-none transition-colors font-medium"
                  placeholder="e.g. Gaurav Sharma"
                  maxLength={25}
                />
              </div>
 
              <div className="space-y-1.5">
                <label className="text-xs uppercase font-extrabold tracking-wider text-slate-400">Short Description Bio</label>
                <textarea
                  value={editBio}
                  onChange={(e) => setEditBio(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-250 rounded-xl px-4 py-3 h-24 text-sm text-slate-800 focus:border-blue-500 outline-none transition-colors resize-none font-medium"
                  placeholder="Describe your gaming strategy..."
                  maxLength={120}
                />
              </div>
 
              <div className="flex gap-3 pt-4">
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 font-bold rounded-xl text-sm text-white cursor-pointer border-none transition-all shadow-md shadow-blue-500/10"
                  id="save-profile-credentials-button"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="flex-1 py-3 bg-slate-100 hover:bg-slate-200 border border-slate-200 font-bold rounded-xl text-sm text-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
