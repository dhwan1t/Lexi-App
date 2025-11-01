"use client";

import { create } from "zustand";
import { persist } from "zustand/middleware";

export type UserPlan = "base" | "plus" | "premium";

interface UserState {
  // Plan & Identity
  userPlan: UserPlan;
  userName: string;
  
  // Usage Tracking
  dailyUsage: number; // in minutes or lesson count
  lastUsageDate: string; // ISO date string
  credits: number;
  
  // Streak Tracking
  streakDays: number;
  lastStreakDate: string; // ISO date string
  totalLessonsCompleted: number;
  
  // Contest Tracking
  dailyContestsUsed: number;
  lastContestDate: string;
  weeklyContestsUsed: number;
  lastWeeklyReset: string;
  
  // Lexi-Mate Tracking
  dailyChatMessages: number;
  lastChatDate: string;
  
  // Actions
  setUserPlan: (plan: UserPlan) => void;
  incrementUsage: (minutes: number) => void;
  checkAndResetDaily: () => void;
  incrementLessonCompleted: () => void;
  updateStreak: () => void;
  awardStreakBonus: () => void;
  incrementContestUsage: () => void;
  checkContestLimit: () => boolean;
  incrementChatMessage: () => void;
  checkChatLimit: () => boolean;
  addCredits: (amount: number) => void;
  canAccessFeature: (feature: string) => boolean;
}

const getTodayDateString = () => new Date().toISOString().split("T")[0];

export const useUserStore = create<UserState>()(
  persist(
    (set, get) => ({
      // Initial State
      userPlan: "base",
      userName: "Learner",
      dailyUsage: 0,
      lastUsageDate: getTodayDateString(),
      credits: 0,
      streakDays: 0,
      lastStreakDate: "",
      totalLessonsCompleted: 0,
      dailyContestsUsed: 0,
      lastContestDate: getTodayDateString(),
      weeklyContestsUsed: 0,
      lastWeeklyReset: getTodayDateString(),
      dailyChatMessages: 0,
      lastChatDate: getTodayDateString(),

      // Actions
      setUserPlan: (plan) => set({ userPlan: plan }),

      checkAndResetDaily: () => {
        const today = getTodayDateString();
        const state = get();
        
        if (state.lastUsageDate !== today) {
          set({ 
            dailyUsage: 0, 
            lastUsageDate: today,
            dailyContestsUsed: 0,
            lastContestDate: today,
            dailyChatMessages: 0,
            lastChatDate: today
          });
        }

        // Check weekly reset for contests
        const lastReset = new Date(state.lastWeeklyReset);
        const now = new Date();
        const daysDiff = Math.floor((now.getTime() - lastReset.getTime()) / (1000 * 60 * 60 * 24));
        
        if (daysDiff >= 7) {
          set({ 
            weeklyContestsUsed: 0, 
            lastWeeklyReset: today 
          });
        }
      },

      incrementUsage: (minutes) => {
        get().checkAndResetDaily();
        set((state) => ({ 
          dailyUsage: state.dailyUsage + minutes 
        }));
      },

      incrementLessonCompleted: () => {
        set((state) => ({
          totalLessonsCompleted: state.totalLessonsCompleted + 1
        }));
        get().updateStreak();
      },

      updateStreak: () => {
        const today = getTodayDateString();
        const state = get();
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);
        const yesterdayStr = yesterday.toISOString().split("T")[0];

        if (state.lastStreakDate === today) {
          // Already updated today
          return;
        } else if (state.lastStreakDate === yesterdayStr) {
          // Continue streak
          const newStreak = state.streakDays + 1;
          set({ 
            streakDays: newStreak, 
            lastStreakDate: today 
          });
          
          // Award bonus at 30 days
          if (newStreak === 30) {
            get().awardStreakBonus();
          }
        } else if (state.lastStreakDate === "") {
          // First streak day
          set({ 
            streakDays: 1, 
            lastStreakDate: today 
          });
        } else {
          // Streak broken
          set({ 
            streakDays: 1, 
            lastStreakDate: today 
          });
        }
      },

      awardStreakBonus: () => {
        const state = get();
        let bonus = 0;
        
        switch (state.userPlan) {
          case "base":
            bonus = 300;
            break;
          case "plus":
            bonus = 700;
            break;
          case "premium":
            bonus = 1000;
            break;
        }
        
        set((state) => ({ 
          credits: state.credits + bonus 
        }));
      },

      incrementContestUsage: () => {
        get().checkAndResetDaily();
        set((state) => ({
          dailyContestsUsed: state.dailyContestsUsed + 1,
          weeklyContestsUsed: state.weeklyContestsUsed + 1
        }));
      },

      checkContestLimit: () => {
        const state = get();
        
        switch (state.userPlan) {
          case "base":
            return state.weeklyContestsUsed < 1;
          case "plus":
            return state.dailyContestsUsed < 5;
          case "premium":
            return true; // unlimited
          default:
            return false;
        }
      },

      incrementChatMessage: () => {
        get().checkAndResetDaily();
        set((state) => ({
          dailyChatMessages: state.dailyChatMessages + 1
        }));
      },

      checkChatLimit: () => {
        const state = get();
        
        switch (state.userPlan) {
          case "base":
            return state.dailyChatMessages < 3;
          case "plus":
            return state.dailyChatMessages < 20;
          case "premium":
            return true; // unlimited
          default:
            return false;
        }
      },

      addCredits: (amount) => {
        set((state) => ({ 
          credits: state.credits + amount 
        }));
      },

      canAccessFeature: (feature: string) => {
        const state = get();
        
        switch (feature) {
          case "allFonts":
            return state.userPlan === "plus" || state.userPlan === "premium";
          case "multipleVoices":
            return state.userPlan === "plus" || state.userPlan === "premium";
          case "communityWrite":
            return state.userPlan === "plus" || state.userPlan === "premium";
          case "extension":
            return state.userPlan === "plus" || state.userPlan === "premium";
          case "weeklyReport":
            return state.userPlan === "plus" || state.userPlan === "premium";
          case "mentorSupport":
            return state.userPlan === "premium";
          case "offlineMode":
            return state.userPlan === "premium";
          default:
            return true;
        }
      }
    }),
    {
      name: "lexi-user-store",
    }
  )
);



