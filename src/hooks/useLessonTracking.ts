"use client";

import { useUserStore } from "@/store/userStore";
import { useState, useEffect } from "react";
import { checkDailyLimit, getRemainingUsage } from "@/utils/planHelpers";

export function useLessonTracking() {
  const { userPlan, dailyUsage, incrementUsage, incrementLessonCompleted, checkAndResetDaily } = useUserStore();
  const [showLimitModal, setShowLimitModal] = useState(false);
  
  useEffect(() => {
    // Check and reset daily limits on mount
    checkAndResetDaily();
  }, [checkAndResetDaily]);
  
  const canStartLesson = (): boolean => {
    checkAndResetDaily();
    return checkDailyLimit(userPlan, dailyUsage);
  };
  
  const trackLessonStart = (estimatedMinutes: number = 2) => {
    if (!canStartLesson()) {
      setShowLimitModal(true);
      return false;
    }
    return true;
  };
  
  const trackLessonComplete = (actualMinutes: number = 2) => {
    incrementUsage(actualMinutes);
    incrementLessonCompleted();
    
    // Check if limit reached after this lesson
    if (!checkDailyLimit(userPlan, dailyUsage + actualMinutes)) {
      setShowLimitModal(true);
    }
  };
  
  const remainingUsage = getRemainingUsage(userPlan, dailyUsage);
  const usagePercent = userPlan === 'free' 
    ? (dailyUsage / 20) * 100  // 20 minutes for free
    : userPlan === 'pro'
    ? (dailyUsage / 60) * 100  // 60 minutes for pro
    : 0;  // unlimited for premium
  
  return {
    canStartLesson,
    trackLessonStart,
    trackLessonComplete,
    dailyUsage,
    remainingUsage,
    usagePercent,
    showLimitModal,
    setShowLimitModal,
    userPlan
  };
}



