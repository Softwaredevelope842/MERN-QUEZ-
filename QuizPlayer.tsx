/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Clock, Users, Trophy, ChevronRight, SkipForward, ArrowLeft, ArrowRight, CheckCircle2, XCircle, BarChart2, Play } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Quiz, UserAttempt } from '../types';

interface QuizPlayerProps {
  quiz: Quiz;
  onFinishQuiz: (attempt: UserAttempt) => void;
  setCurrentView: (view: string) => void;
}

export default function QuizPlayer({ quiz, onFinishQuiz, setCurrentView }: QuizPlayerProps) {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(quiz.questions.length).fill(null));
  const [qStatus, setQStatus] = useState<('answered' | 'skipped' | 'unattempted')[]>(
    new Array(quiz.questions.length).fill('unattempted')
  );

  // Time limit (5 mins = 300 seconds)
  const [timeLeft, setTimeLeft] = useState(5 * 60);
  const [quizFinished, setQuizFinished] = useState(false);
  const [results, setResults] = useState<{
    correct: number;
    wrong: number;
    accuracy: number;
    pts: number;
  } | null>(null);

  // Countdown timer interval
  useEffect(() => {
    if (quizFinished) return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleTriggerEndQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [quizFinished]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const handleSelectOption = (optIdx: number) => {
    const newAnswers = [...answers];
    newAnswers[currentIdx] = optIdx;
    setAnswers(newAnswers);

    const newStatuses = [...qStatus];
    newStatuses[currentIdx] = 'answered';
    setQStatus(newStatuses);
  };

  const handleSkip = () => {
    const newStatuses = [...qStatus];
    if (newStatuses[currentIdx] === 'unattempted') {
      newStatuses[currentIdx] = 'skipped';
    }
    setQStatus(newStatuses);

    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      handleTriggerEndQuiz();
    }
  };

  const handleNext = () => {
    if (currentIdx < quiz.questions.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      handleTriggerEndQuiz();
    }
  };

  const handleBack = () => {
    if (currentIdx > 0) {
      setCurrentIdx((prev) => prev - 1);
    }
  };

  // Perform calculation of correct and points
  const handleTriggerEndQuiz = () => {
    setQuizFinished(true);

    let correctCount = 0;
    let wrongCount = 0;
    let skippedCount = 0;

    answers.forEach((ans, idx) => {
      if (ans === null) {
        skippedCount++;
      } else if (ans === quiz.questions[idx].ans) {
        correctCount++;
      } else {
        wrongCount++;
      }
    });

    const totalAttempted = correctCount + wrongCount;
    const accuracyValue = totalAttempted > 0 ? Math.round((correctCount / totalAttempted) * 100) : 0;

    // Award 100 points for correct answers, subtract 20 for wrong answers. Skips get zero points.
    const computedPoints = correctCount * 100 - wrongCount * 20;
    const finalPointsAwarded = Math.max(0, computedPoints);

    setResults({
      correct: correctCount,
      wrong: wrongCount,
      accuracy: accuracyValue,
      pts: finalPointsAwarded
    });

    const todayDateStr = new Date().toLocaleDateString('en-GB', {
      day: '2-digit',
      month: '2-digit',
      year: '2-digit'
    });

    // Create the completed attempt record
    const attemptRecord: UserAttempt = {
      quizId: quiz.id,
      quizTitle: quiz.title,
      category: quiz.category,
      date: todayDateStr,
      correct: correctCount,
      wrong: wrongCount,
      skipped: skippedCount,
      efficiency: accuracyValue,
      pointsEarned: finalPointsAwarded
    };

    onFinishQuiz(attemptRecord);
  };

  const currentQuestion = quiz.questions[currentIdx];

  // Live sidebar stats
  const liveCorrect = answers.filter((a, idx) => a !== null && a === quiz.questions[idx].ans).length;
  const liveWrong = answers.filter((a, idx) => a !== null && a !== quiz.questions[idx].ans).length;
  const liveSkipped = qStatus.filter((s) => s === 'skipped').length;
  const totalLiveAttempted = liveCorrect + liveWrong;
  const liveAccuracy = totalLiveAttempted > 0 ? Math.round((liveCorrect / totalLiveAttempted) * 100) : 0;

  if (quizFinished && results) {
    return (
      <div className="max-w-xl mx-auto py-12 px-6 relative z-10 animate-fadeIn" id="result-container-screen bg-slate-50">
        <div className="bg-white border border-slate-200 rounded-3xl p-8 md:p-12 text-center relative overflow-hidden shadow-sm">
          <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 to-indigo-600"></div>
          
          <div className="w-20 h-20 rounded-full bg-blue-50 border-2 border-blue-200 flex items-center justify-center text-4xl mx-auto mb-6 shadow-sm">
            🏆
          </div>

          <div className="font-sans font-black text-6xl text-blue-600 tracking-tight leading-none">
            {results.pts}
          </div>
          <div className="text-xs text-slate-405 font-bold uppercase tracking-widest mt-2 mb-4">
            Points Earned
          </div>

          <h2 className="font-sans font-black text-3xl tracking-wide uppercase text-slate-900 mb-6">
            {results.accuracy >= 80 ? '👑 EXCELLENT!' : results.accuracy >= 50 ? '⚡ WELL DONE!' : '📚 KEEP PRACTICING!'}
          </h2>

          <div className="grid grid-cols-3 gap-3 mb-8">
            <div className="bg-emerald-55/7 px-3 py-3.5 border border-emerald-200 rounded-xl text-center">
              <div className="font-sans font-black text-2.5xl text-emerald-700">{results.correct}</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 flex items-center justify-center gap-1">
                <CheckCircle2 className="w-3 h-3 text-emerald-600" /> Correct
              </div>
            </div>
            <div className="bg-red-55/7 px-3 py-3.5 border border-red-200 rounded-xl text-center">
              <div className="font-sans font-black text-2.5xl text-red-650">{results.wrong}</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 flex items-center justify-center gap-1">
                <XCircle className="w-3 h-3 text-red-500" /> Wrong
              </div>
            </div>
            <div className="bg-blue-55/7 px-3 py-3.5 border border-blue-200 rounded-xl text-center">
              <div className="font-sans font-black text-2.5xl text-blue-700">{results.accuracy}%</div>
              <div className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 flex items-center justify-center gap-1">
                <BarChart2 className="w-3 h-3 text-blue-600" /> Accuracy
              </div>
            </div>
          </div>

          <div className="flex gap-3 justify-center">
            <button
              onClick={() => setCurrentView('leaderboard')}
              className="flex-1 py-3 bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl text-sm transition-all border-none cursor-pointer flex items-center justify-center gap-1.5 shadow-md shadow-blue-500/10"
              id="result-screen-leaderboard-button"
            >
              <BarChart2 className="w-4.5 h-4.5" /> Leaderboard
            </button>
            <button
              onClick={() => setCurrentView('home')}
              className="flex-1 py-3 bg-slate-100 border border-slate-200 text-slate-755 hover:bg-slate-200 font-bold rounded-xl text-sm transition-all cursor-pointer flex items-center justify-center gap-1.5 shadow-xs"
              id="result-screen-play-button"
            >
              <Play className="w-4.5 h-4.5 text-blue-600" /> Play More
            </button>
          </div>
        </div>
      </div>
    );
  }

  const optionKeys = ['A', 'B', 'C', 'D'];

  return (
    <div className="max-w-7xl mx-auto relative z-10 animate-fadeIn bg-white border border-slate-200 rounded-3xl overflow-hidden mt-6 shadow-sm">
      {/* HEADER ROW BAR */}
      <div className="border-b border-slate-100 bg-slate-55 px-6 py-4 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <span className="text-[10px] tracking-widest uppercase font-extrabold text-[#1a56db]">Quiz Arena Tournament</span>
          <h2 className="font-sans font-black text-lg text-slate-900 mt-0.5">{quiz.title}</h2>
        </div>
        <div className="flex items-center gap-4.5">
          <span className="text-xs text-slate-400 font-extrabold hidden md:inline">TIME REMAINING:</span>
          <div className={`flex items-center gap-1.5 text-base font-bold px-4 py-2 border rounded-xl font-mono tracking-wide shadow-xs ${
            timeLeft < 60
              ? 'bg-red-50 text-red-700 border-red-200 animate-pulse'
              : 'bg-blue-50 text-blue-700 border-blue-200'
          }`} id="gameplay-timer">
            <Clock className="w-4.5 h-4.5 text-blue-600" />
            {formatTime(timeLeft)}
          </div>
        </div>
      </div>

      {/* QUIZ WORKSPACE LAYOUT */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 border-b border-slate-100">
        
        {/* LEFT COLUMN: GAME SIDEBAR NAV CONTROLLER */}
        <aside className="lg:col-span-3 bg-slate-50 border-r border-slate-200 p-6 space-y-6">
          <div>
            <h3 className="text-[10px] uppercase tracking-wider font-extrabold text-slate-400 mb-3">
              Total Questions ({quiz.questions.length})
            </h3>
            
            {/* Grid of question indexes numbers mapping */}
            <div className="grid grid-cols-5 md:grid-cols-6 gap-2">
              {quiz.questions.map((_, idx) => {
                const isSelected = idx === currentIdx;
                const isAnswered = qStatus[idx] === 'answered';
                const isSkipped = qStatus[idx] === 'skipped';

                return (
                  <button
                    key={idx}
                    onClick={() => setCurrentIdx(idx)}
                    className={`aspect-square w-full rounded-lg flex items-center justify-center text-xs font-bold transition-all border cursor-pointer ${
                      isSelected
                        ? 'bg-blue-50 border-blue-500 text-blue-700 font-black'
                        : isAnswered
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : isSkipped
                        ? 'bg-red-50 border-red-350 text-red-850'
                        : 'bg-white border-slate-200 text-slate-500 hover:bg-slate-50'
                    }`}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Status legends explanation */}
          <div className="space-y-2">
            <h4 className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">STATUS LEGEND</h4>
            <div className="flex flex-col gap-1.5 text-[11px] text-slate-500 font-bold">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-blue-50 border border-blue-400"></span> Current Question
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-emerald-50 border border-emerald-300"></span> Answered Question
              </div>
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded bg-red-50 border border-red-300"></span> Skipped / Unanswered
              </div>
            </div>
          </div>

          {/* Real-time score analytics panel */}
          <div className="space-y-3 border-t border-slate-200 pt-5 animate-fadeIn">
            <h4 className="text-[9px] uppercase tracking-widest text-slate-400 font-bold">LIVE METRICS PREVIEW</h4>
            <div className="grid grid-cols-2 gap-2">
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-center shadow-xs">
                <div className="font-bold text-emerald-700 text-base">{liveCorrect}</div>
                <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">Correct</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-center shadow-xs">
                <div className="font-bold text-red-600 text-base">{liveWrong}</div>
                <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">Wrong</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-center shadow-xs">
                <div className="font-bold text-amber-700 text-base">{liveSkipped}</div>
                <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">Skipped</div>
              </div>
              <div className="bg-white border border-slate-200 rounded-lg p-2.5 text-center shadow-xs">
                <div className="font-bold text-blue-600 text-base">{liveAccuracy}%</div>
                <div className="text-[8px] uppercase tracking-wider text-slate-400 font-bold">Accuracy</div>
              </div>
            </div>
          </div>

          {/* Absolute Warning Disclaimer Box */}
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 text-[11px] text-slate-500 leading-relaxed font-semibold">
            <strong className="text-red-700 uppercase tracking-widest block font-bold mb-1">⚠ DISCLAIMER</strong>
            Please do not <strong className="text-red-700">Close</strong> or <strong className="text-red-700">Refresh</strong> this screen workspace — doing so cancels the active tournament immediately.
          </div>
        </aside>

        {/* RIGHT COLUMN: ACTIVE PLAY WORKSPACE */}
        <main className="lg:col-span-9 p-6 md:p-10 space-y-6 flex flex-col justify-between bg-white">
          
          {/* Progress bar tracking */}
          <div className="space-y-1.5">
            <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-blue-500 to-indigo-600 rounded-full transition-all duration-300"
                style={{ width: `${((currentIdx + 1) / quiz.questions.length) * 100}%` }}
              ></div>
            </div>
          </div>

          {/* Interactive display header */}
          <div className="flex items-center gap-4 bg-white py-1">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-indigo-600 text-white font-sans font-black text-xl flex items-center justify-center shadow-xs">
              {currentIdx + 1}
            </div>
            <div>
              <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">QUESTION</span>
              <h4 className="text-slate-900 text-sm font-bold">{currentIdx + 1} of {quiz.questions.length}</h4>
            </div>
            <div className="ml-auto bg-blue-50 border border-blue-200 text-blue-600 px-3.5 py-1.5 rounded-lg text-xs font-extrabold font-sans">
              ★ +100 PTS
            </div>
          </div>

          {/* Question context */}
          <div className="p-6 bg-slate-50 border border-slate-200/60 rounded-2xl text-slate-800 font-bold text-lg leading-relaxed shadow-xs">
            {currentQuestion.q}
          </div>

          {/* Option choices list */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 bg-white">
            {currentQuestion.opts.map((opt, idx) => {
              const matchesSelected = answers[currentIdx] === idx;

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`p-4 rounded-xl border text-left text-sm font-bold transition-all cursor-pointer flex items-center gap-4 ${
                    matchesSelected
                      ? 'bg-blue-50 border-blue-500 text-blue-700 font-bold'
                      : 'bg-white border-slate-200 hover:border-blue-400 hover:bg-slate-50 text-slate-700'
                  }`}
                >
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center font-sans font-black text-sm transition-all ${
                    matchesSelected
                      ? 'bg-blue-650 text-white'
                      : 'bg-slate-100 text-slate-400'
                  }`}>
                    {optionKeys[idx]}
                  </span>
                  <span>{opt}</span>
                </button>
              );
            })}
          </div>

          {/* Bottom actions controllers buttons row */}
          <div className="flex items-center justify-between gap-4 pt-5 bg-white border-t border-slate-100">
            <button
              onClick={handleSkip}
              className="px-5 py-3 rounded-xl text-xs font-bold text-red-700 bg-red-50 border border-red-200 hover:bg-red-100/50 transition-colors flex items-center gap-1 cursor-pointer"
              id="skip-question-button"
            >
              <SkipForward className="w-4 h-4 text-red-650" /> Skip Question
            </button>

            <div className="flex items-center gap-3">
              <button
                onClick={handleBack}
                disabled={currentIdx === 0}
                className="px-5 py-3 rounded-xl text-xs font-bold text-slate-600 bg-slate-50 border border-slate-200 hover:bg-slate-100/70 disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center gap-1.5 cursor-pointer"
                id="back-question-button"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>
              
              <button
                onClick={handleNext}
                className="px-6 py-3 rounded-xl text-xs font-extrabold bg-blue-600 hover:bg-blue-700 text-white transition-all flex items-center gap-1.5 cursor-pointer border-none shadow-md shadow-blue-500/10"
                id="next-question-button"
              >
                {currentIdx < quiz.questions.length - 1 ? (
                  <>Next Question <ArrowRight className="w-4 h-4" /></>
                ) : (
                  <>Submit Answers <CheckCircle2 className="w-4 h-4 text-white" /></>
                )}
              </button>
            </div>
          </div>

        </main>
      </div>
    </div>
  );
}
