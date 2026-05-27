/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './components/Home';
import Leaderboard from './components/Leaderboard';
import Profile from './components/Profile';
import ClosedQuizzes from './components/ClosedQuizzes';
import Auth from './components/Auth';
import QuizPlayer from './components/QuizPlayer';
import { INITIAL_QUIZZES } from './data/quizzes';
import { Quiz, UserAttempt, Player } from './types';

export default function App() {
  // Client-side state views routing tracker
  const [currentView, setCurrentView] = useState<string>('home');
  const [activeQuizId, setActiveQuizId] = useState<string | null>(null);

  // Authentication states
  const [isLoggedIn, setIsLoggedIn] = useState<boolean>(() => {
    const saved = localStorage.getItem('quizarena_logged_in');
    return saved ? saved === 'true' : true; // Default to true for premium experience!
  });

  const [userName, setUserName] = useState<string>(() => {
    const saved = localStorage.getItem('quizarena_username');
    return saved || 'Gaurav Sharma';
  });

  const [userBio, setUserBio] = useState<string>(() => {
    const saved = localStorage.getItem('quizarena_bio');
    return saved || 'Passionate quiz enthusiast. Science & History nerd. Competing to reach the top of the leaderboard!';
  });

  // Quiz items list
  const [quizzes] = useState<Quiz[]>(INITIAL_QUIZZES);

  // Completed user attempt logs state
  const [attempts, setAttempts] = useState<UserAttempt[]>(() => {
    const saved = localStorage.getItem('quizarena_attempts');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error(e);
      }
    }
    // Default initial efforts (7 quizzes completed)
    return [
      {
        quizId: 'yoga-2026',
        quizTitle: 'Bharatiya Gyan Quiz on Yoga & Holistic Well-being',
        category: 'science',
        date: '06/04/26',
        correct: 22,
        wrong: 8,
        skipped: 0,
        efficiency: 56, // Inconsistent but matching their mock percentage
        pointsEarned: 150
      },
      {
        quizId: 'digital-india',
        quizTitle: 'Digital India Technology Challenge',
        category: 'science',
        date: '02/04/26',
        correct: 32,
        wrong: 3,
        skipped: 0,
        efficiency: 91,
        pointsEarned: 320
      },
      {
        quizId: 'income-survey',
        quizTitle: 'Household Income Survey Quiz',
        category: 'economy',
        date: '28/03/26',
        correct: 10,
        wrong: 15,
        skipped: 0,
        efficiency: 42,
        pointsEarned: 80
      },
      {
        quizId: 'sc-welfare',
        quizTitle: 'Senior Citizens Welfare Quiz',
        category: 'history',
        date: '20/03/26',
        correct: 17,
        wrong: 3,
        skipped: 0,
        efficiency: 88,
        pointsEarned: 280
      },
      {
        quizId: 'ipl-2026',
        quizTitle: 'IPL Cricket Champions Quiz',
        category: 'sports',
        date: '15/03/26',
        correct: 5,
        wrong: 0,
        skipped: 0,
        efficiency: 67, // matching mock efficiency
        pointsEarned: 210
      },
      {
        quizId: 'yoga-2026-past',
        quizTitle: 'Bharatiya Gyan Yoga Quiz (March-Round)',
        category: 'science',
        date: '02/03/26',
        correct: 20,
        wrong: 5,
        skipped: 5,
        efficiency: 80,
        pointsEarned: 400
      },
      {
        quizId: 'republic-day-past',
        quizTitle: 'Republic Day History Quiz',
        category: 'history',
        date: '26/01/26',
        correct: 4,
        wrong: 1,
        skipped: 0,
        efficiency: 90,
        pointsEarned: 350
      }
    ];
  });

  // Base leaderboard standings (excluding our current user)
  const [basePlayers] = useState<Omit<Player, 'me' | 'pts' | 'acc'>[]>([
    { rank: 1, name: 'Arjun Pandit', tag: '@arjun_p', init: 'AJ', bg: 'linear-gradient(135deg,#f0b429,#e05c1a)', change: 0 },
    { rank: 2, name: 'Rajveer Singh', tag: '@rajveer_s', init: 'RV', bg: 'linear-gradient(135deg,#b0b8c9,#7a8099)', change: 1 },
    { rank: 3, name: 'Ejoy Rana', tag: '@ejoy_r', init: 'ER', bg: 'linear-gradient(135deg,#c97b2a,#8b5a1e)', change: -1 },
    { rank: 5, name: 'Rohit Kumar', tag: '@rohit_k', init: 'RK', bg: 'linear-gradient(135deg,#a855f7,#7c3aed)', change: -1 },
    { rank: 6, name: 'Simran Singh', tag: '@simran_s', init: 'SS', bg: 'linear-gradient(135deg,#ec4899,#be185d)', change: 0 },
    { rank: 7, name: 'Aman Gupta', tag: '@aman_g', init: 'AG', bg: 'linear-gradient(135deg,#22c55e,#16a34a)', change: 3 },
    { rank: 8, name: 'Neha Dhiman', tag: '@neha_d', init: 'ND', bg: 'linear-gradient(135deg,#f97316,#ea580c)', change: -2 },
    { rank: 9, name: 'Priya Kapoor', tag: '@priya_k', init: 'PK', bg: 'linear-gradient(135deg,#14b8a6,#0f766e)', change: 1 },
    { rank: 10, name: 'Vikram Tiwari', tag: '@vikram_t', init: 'VT', bg: 'linear-gradient(135deg,#f43f5e,#be123c)', change: 0 }
  ]);

  // Sync state variables with local storage
  useEffect(() => {
    localStorage.setItem('quizarena_attempts', JSON.stringify(attempts));
  }, [attempts]);

  useEffect(() => {
    localStorage.setItem('quizarena_logged_in', String(isLoggedIn));
  }, [isLoggedIn]);

  useEffect(() => {
    localStorage.setItem('quizarena_username', userName);
  }, [userName]);

  useEffect(() => {
    localStorage.setItem('quizarena_bio', userBio);
  }, [userBio]);

  // Handles custom user profiles updates
  const handleUpdateProfile = (name: string, bio: string) => {
    setUserName(name);
    setUserBio(bio);
  };

  const handleLogin = (name: string) => {
    setUserName(name);
    setIsLoggedIn(true);
    // Refresh efforts if they log in as someone else, or preserve Gaurav
    if (name !== 'Gaurav Sharma') {
      setAttempts([]);
      setUserBio('Novice player looking to conquer QuizArena tournaments!');
    }
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setUserName('Guest Player');
    setUserBio('');
    setAttempts([]);
  };

  // Compile full standings dynamically
  const getLeaderboardStandings = (): Player[] => {
    // Determine user stats dynamically
    const pointsSum = attempts.reduce((acc, curr) => acc + curr.pointsEarned, 0);
    const totalCorrect = attempts.reduce((acc, curr) => acc + curr.correct, 0);
    const totalQuestions = attempts.reduce((acc, curr) => acc + curr.correct + curr.wrong + curr.skipped, 0);
    const overallAccuracy = totalQuestions > 0 ? Math.round((totalCorrect / totalQuestions) * 100) : 0;

    // Standard static scores representing competitors
    const staticCompetitorsScores: Record<string, { pts: number; acc: number }> = {
      'Arjun Pandit': { pts: 2150, acc: 92 },
      'Rajveer Singh': { pts: 1420, acc: 88 },
      'Ejoy Rana': { pts: 1100, acc: 84 },
      'Rohit Kumar': { pts: 920, acc: 82 },
      'Simran Singh': { pts: 850, acc: 79 },
      'Aman Gupta': { pts: 780, acc: 76 },
      'Neha Dhiman': { pts: 680, acc: 74 },
      'Priya Kapoor': { pts: 530, acc: 70 },
      'Vikram Tiwari': { pts: 420, acc: 68 }
    };

    // Reconstruct lists
    const standings: Player[] = basePlayers.map((bp) => {
      const stats = staticCompetitorsScores[bp.name] || { pts: 200, acc: 60 };
      return {
        ...bp,
        pts: stats.pts,
        acc: stats.acc
      };
    });

    // Add current user if logged in
    if (isLoggedIn) {
      const initialsStr = userName
        .split(' ')
        .map((w) => w[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);

      const userRecord: Player = {
        rank: 0, // reassigned below on sort
        name: userName,
        tag: `@${userName.toLowerCase().replace(/\s+/g, '_')}`,
        init: initialsStr || 'GS',
        pts: pointsSum,
        acc: overallAccuracy || 85,
        change: 2,
        bg: 'linear-gradient(135deg,#0ea5e9,#0284c7)',
        me: true
      };
      standings.push(userRecord);
    }

    // Sort descending by PTS and assign ranks
    return standings
      .sort((a, b) => b.pts - a.pts)
      .map((player, idx) => ({
        ...player,
        rank: idx + 1
      }));
  };

  const dynamicStandingsList = getLeaderboardStandings();

  const handleSelectQuizToAttempt = (quizId: string) => {
    // If not logged in, prompt to log in first! This is an excellent validation workflow.
    if (!isLoggedIn) {
      setCurrentView('auth');
      return;
    }
    setActiveQuizId(quizId);
    setCurrentView('quiz');
  };

  // Append new attempt records
  const handleRecordNewQuizAttempt = (attempt: UserAttempt) => {
    // Append to efforts list
    setAttempts((prev) => [attempt, ...prev]);
  };

  // Active playing quiz finder
  const activePlayingQuiz = quizzes.find((q) => q.id === activeQuizId);

  return (
    <div className="flex flex-col min-h-screen relative overflow-x-hidden bg-slate-50 text-slate-800">
      
      {/* Dynamic Navbar */}
      <Navbar
        currentView={currentView}
        setCurrentView={(view) => {
          setCurrentView(view);
          setActiveQuizId(null);
        }}
        isLoggedIn={isLoggedIn}
        onLogout={handleLogout}
        userName={userName}
      />

      {/* Main Routing Screen View */}
      <main className="flex-grow">
        {currentView === 'home' && (
          <Home
            quizzes={quizzes}
            onSelectQuiz={handleSelectQuizToAttempt}
            setCurrentView={setCurrentView}
            isLoggedIn={isLoggedIn}
            topPlayers={dynamicStandingsList}
          />
        )}

        {currentView === 'closed-quizzes' && (
          <ClosedQuizzes
            quizzes={quizzes}
            attempts={attempts}
            setCurrentView={setCurrentView}
          />
        )}

        {currentView === 'leaderboard' && (
          <Leaderboard players={dynamicStandingsList} />
        )}

        {currentView === 'profile' && (
          <Profile
            attempts={attempts}
            topPlayers={dynamicStandingsList}
            userName={userName}
            onUpdateProfile={handleUpdateProfile}
            userBio={userBio}
          />
        )}

        {currentView === 'auth' && (
          <Auth
            setCurrentView={setCurrentView}
            onLogin={handleLogin}
          />
        )}

        {currentView === 'quiz' && activePlayingQuiz && (
          <QuizPlayer
            quiz={activePlayingQuiz}
            onFinishQuiz={handleRecordNewQuizAttempt}
            setCurrentView={setCurrentView}
          />
        )}
      </main>

      {/* Persistent modern styled Footer */}
      {currentView !== 'quiz' && (
        <Footer setCurrentView={(view) => {
          setCurrentView(view);
          setActiveQuizId(null);
        }} />
      )}
    </div>
  );
}
