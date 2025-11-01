"use client";

import { useUserStore } from "@/store/userStore";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Lock, Zap } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { PLAN_LIMITS } from "@/utils/planHelpers";

interface ContestAccessControlProps {
  children: React.ReactNode;
  onAccessGranted?: () => void;
}

export default function ContestAccessControl({ children, onAccessGranted }: ContestAccessControlProps) {
  const { userPlan, checkContestLimit, dailyContestsUsed, weeklyContestsUsed, incrementContestUsage } = useUserStore();
  
  const canAccess = checkContestLimit();
  const planLimits = PLAN_LIMITS[userPlan];
  
  if (!canAccess) {
    const isFreePlan = userPlan === 'free';
    const usageText = isFreePlan 
      ? `You've used ${weeklyContestsUsed}/${planLimits.contestsPerWeek} weekly contest${weeklyContestsUsed !== 1 ? 's' : ''}`
      : `You've used ${dailyContestsUsed}/${planLimits.contestsPerDay} daily contests`;
    
    return (
      <div className="min-h-[60vh] flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-md"
        >
          <Card className="border-2 border-yellow-400 shadow-xl">
            <CardHeader className="text-center space-y-4 pb-6">
              <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-yellow-100 dark:bg-yellow-900/30">
                <Lock className="h-10 w-10 text-yellow-600 dark:text-yellow-400" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100 mb-2">
                  Contest Limit Reached
                </h2>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {usageText}
                </p>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-4 space-y-2">
                <p className="text-sm font-semibold text-gray-900 dark:text-gray-100">
                  Upgrade to get more contests:
                </p>
                <ul className="text-sm text-gray-600 dark:text-gray-400 space-y-1">
                  <li className="flex items-center">
                    <Zap className="h-4 w-4 mr-2 text-purple-500" />
                    <span><strong>Pro:</strong> 5 contests/day</span>
                  </li>
                  <li className="flex items-center">
                    <Zap className="h-4 w-4 mr-2 text-yellow-500" />
                    <span><strong>Premium:</strong> Unlimited contests</span>
                  </li>
                </ul>
              </div>
              
              <div className="flex gap-3">
                <Link href="/" className="flex-1">
                  <Button variant="outline" className="w-full">
                    Go Back
                  </Button>
                </Link>
                <Link href="/plans" className="flex-1">
                  <Button className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-semibold">
                    Upgrade Now
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }
  
  // User has access - render children and increment contest usage when appropriate
  return <>{children}</>;
}



