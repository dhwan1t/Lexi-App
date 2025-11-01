import { UserPlan } from "@/store/userStore";

export function hasAccess(feature: string, plan: UserPlan | undefined | null): any {
  // Default to "base" plan if plan is invalid or undefined
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  // Warn if invalid plan was passed
  if (plan && !validPlans.includes(plan as UserPlan)) {
    console.warn(`[hasAccess] Invalid plan "${plan}", defaulting to "base"`);
  }
  
  const rules: Record<UserPlan, Record<string, any>> = {
    base: {
      lessonsPerDay: 5,
      voices: 1,
      fonts: ["Lexend"],
      contestsPerWeek: 1,
      messagesPerDay: 3,
    },
    plus: {
      lessonsPerDay: 999,
      voices: 3,
      fonts: ["Lexend", "OpenDyslexic", "Arial", "Georgia"],
      contestsPerDay: 5,
      messagesPerDay: 20,
    },
    premium: {
      lessonsPerDay: Infinity,
      voices: "all",
      fonts: "all",
      contestsPerDay: Infinity,
      messagesPerDay: Infinity,
    },
  };
  
  // Ensure plan exists in rules
  const planRules = rules[safePlan];
  if (!planRules) {
    console.warn(`[hasAccess] No rules found for plan "${safePlan}", using base plan rules`);
    const baseRules = rules["base"];
    if (!feature || !(feature in baseRules)) {
      console.warn(`[hasAccess] Invalid feature "${feature}"`);
      return null;
    }
    return baseRules[feature];
  }
  
  // Check if feature exists
  if (!feature || !(feature in planRules)) {
    console.warn(`[hasAccess] Feature "${feature}" not found for plan "${safePlan}"`);
    return null;
  }
  
  return planRules[feature];
}

export const PLAN_LIMITS = {
  base: {
    dailyLessons: 5,
    dailyMinutes: 20,
    contestsPerWeek: 1,
    contestsPerDay: 0,
    chatMessagesPerDay: 3,
    fonts: ["Lexend"],
    voices: 1,
    features: {
      communityWrite: false,
      extension: false,
      weeklyReport: false,
      mentorSupport: false,
      offlineMode: false,
    }
  },
  plus: {
    dailyLessons: 999,
    dailyMinutes: 60,
    contestsPerWeek: Infinity,
    contestsPerDay: 5,
    chatMessagesPerDay: 20,
    fonts: ["Lexend", "OpenDyslexic", "Arial", "Georgia"],
    voices: 3,
    features: {
      communityWrite: true,
      extension: true,
      weeklyReport: true,
      mentorSupport: false,
      offlineMode: false,
    }
  },
  premium: {
    dailyLessons: Infinity,
    dailyMinutes: Infinity,
    contestsPerWeek: Infinity,
    contestsPerDay: Infinity,
    chatMessagesPerDay: Infinity,
    fonts: ["Lexend", "OpenDyslexic", "Arial", "Georgia"],
    voices: Infinity,
    features: {
      communityWrite: true,
      extension: true,
      weeklyReport: true,
      mentorSupport: true,
      offlineMode: true,
    }
  }
};

export const PLAN_DETAILS = {
  base: {
    name: "Base",
    displayName: "Free",
    price: "₹0",
    period: "forever",
    tagline: "Basic access for all learners",
    description: "5 lessons/day",
    features: [
      "5 lessons per day",
      "1 voice available",
      "Lexend font only",
      "1 contest per week",
      "3 Lexi-Mate messages/day",
      "Read-only community access"
    ],
    streakBonus: 300
  },
  plus: {
    name: "Plus",
    displayName: "Pro",
    price: "₹999",
    period: "/month",
    tagline: "Smarter tools for serious readers",
    description: "60 mins/day usage",
    features: [
      "Unlimited lessons (60 mins/day)",
      "3 AI voices",
      "All dyslexia-friendly fonts",
      "5 contests per day",
      "Unlimited Lexi-Mate chat",
      "Chrome Extension access",
      "Weekly progress reports"
    ],
    streakBonus: 700
  },
  premium: {
    name: "Premium",
    displayName: "Premium",
    price: "₹1499",
    period: "/month",
    tagline: "Unlimited access for educators and mentors",
    description: "Fully unlimited",
    features: [
      "Unlimited usage",
      "All AI voices",
      "All fonts + custom options",
      "Unlimited contests",
      "Priority Lexi-Mate support",
      "One-to-one mentor guidance",
      "Offline mode enabled",
      "Advanced analytics"
    ],
    streakBonus: 1000
  }
};

export function checkDailyLimit(plan: UserPlan | undefined | null, currentUsage: number): boolean {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits || typeof planLimits.dailyMinutes !== 'number') {
    console.warn(`[checkDailyLimit] Invalid plan or missing dailyMinutes for "${safePlan}"`);
    return true; // Default to allowing usage if plan data is invalid
  }
  
  const limit = planLimits.dailyMinutes;
  return currentUsage < limit;
}

export function checkLessonLimit(plan: UserPlan | undefined | null, completedLessons: number): boolean {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits || typeof planLimits.dailyLessons !== 'number') {
    console.warn(`[checkLessonLimit] Invalid plan or missing dailyLessons for "${safePlan}"`);
    return true; // Default to allowing lessons if plan data is invalid
  }
  
  const limit = planLimits.dailyLessons;
  if (limit === Infinity) return true;
  return completedLessons < limit;
}

export function getRemainingUsage(plan: UserPlan | undefined | null, currentUsage: number): number {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits || typeof planLimits.dailyMinutes !== 'number') {
    console.warn(`[getRemainingUsage] Invalid plan or missing dailyMinutes for "${safePlan}"`);
    return Infinity; // Default to unlimited if plan data is invalid
  }
  
  const limit = planLimits.dailyMinutes;
  if (limit === Infinity) return Infinity;
  return Math.max(0, limit - currentUsage);
}

export function getAvailableFonts(plan: UserPlan | undefined | null): string[] {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits || !Array.isArray(planLimits.fonts)) {
    console.warn(`[getAvailableFonts] Invalid plan or missing fonts for "${safePlan}", defaulting to Lexend`);
    return ["Lexend"];
  }
  
  return planLimits.fonts;
}

export function getAvailableVoiceCount(plan: UserPlan | undefined | null): number {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits) {
    console.warn(`[getAvailableVoiceCount] Invalid plan "${safePlan}", defaulting to 1`);
    return 1;
  }
  
  const voices = planLimits.voices;
  if (voices === Infinity) return Infinity;
  if (typeof voices === 'number') return voices;
  
  console.warn(`[getAvailableVoiceCount] Invalid voices value for "${safePlan}", defaulting to 1`);
  return 1;
}

export function canAccessFeature(plan: UserPlan | undefined | null, feature: keyof typeof PLAN_LIMITS.base.features): boolean {
  const validPlans: UserPlan[] = ["base", "plus", "premium"];
  const safePlan: UserPlan = (plan && validPlans.includes(plan as UserPlan)) ? plan as UserPlan : "base";
  
  const planLimits = PLAN_LIMITS[safePlan];
  if (!planLimits || !planLimits.features) {
    console.warn(`[canAccessFeature] Invalid plan or missing features for "${safePlan}"`);
    return false;
  }
  
  if (!(feature in planLimits.features)) {
    console.warn(`[canAccessFeature] Feature "${String(feature)}" not found for plan "${safePlan}"`);
    return false;
  }
  
  return Boolean(planLimits.features[feature]);
}

export function getUpgradeMessage(feature: string): string {
  const messages: Record<string, string> = {
    font: "Upgrade to Pro to unlock all dyslexia-friendly fonts",
    voice: "Upgrade to Pro to access multiple AI voices",
    contest: "Upgrade to Pro for more contests",
    chat: "Upgrade to Pro for unlimited Lexi-Mate conversations",
    community: "Upgrade to Pro to post and interact in the community",
    extension: "Upgrade to Pro to unlock the Chrome Extension",
    report: "Upgrade to Pro to view weekly progress reports",
    mentor: "Upgrade to Premium for one-to-one mentor guidance",
    offline: "Upgrade to Premium to enable offline mode",
    usage: "You've reached your daily limit! Upgrade to continue learning."
  };
  
  return messages[feature] || "Upgrade to unlock this feature";
}



