/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Question {
  q: string;
  opts: string[];
  ans: number; // Index of correct answer
}

export interface Quiz {
  id: string;
  title: string;
  category: 'science' | 'history' | 'economy' | 'sports' | 'general' | 'culture';
  duration: string;
  questionsCount: number;
  maxPoints: number;
  imageEmoji: string;
  description: string;
  questions: Question[];
  status: 'live' | 'upcoming' | 'closed';
  participantsCount: number;
}

export interface UserAttempt {
  quizId: string;
  quizTitle: string;
  category: string;
  date: string;
  correct: number;
  wrong: number;
  skipped: number;
  efficiency: number; // Percentage
  pointsEarned: number;
}

export interface Player {
  rank: number;
  init: string;
  name: string;
  tag: string;
  acc: number;
  pts: number;
  change: number; // positive = up, negative = down, 0 = same
  bg: string;
  me?: boolean;
}

export interface UserProfile {
  name: string;
  username: string;
  id: string;
  bio: string;
  joinedDate: string;
  badges: string[]; // unlocked badge IDs
}
