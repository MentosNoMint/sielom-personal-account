import { Card } from "@/components/ui/cards";
import { WidgetConfig } from "@/types/widget.types";
import { useAverageScore } from "./hooks/use-average-score";
import { useMemo, useState, useEffect } from "react";
import { useAuthStore } from "@/features/auth/auth.store";

const AverageScoreWidget = () => {
  const user = useAuthStore((s) => s.user);
  const userId = user?.userId || "";

  const { averageScore, isLoading } = useAverageScore(userId);

  const fillPercentage = useMemo(() => {
    const maxScore = 5;
    const percentage = (averageScore / maxScore) * 100;
    return Math.min(percentage, 100);
  }, [averageScore]);

  const [animatedWidth, setAnimatedWidth] = useState(0);

  useEffect(() => {
    const timer = setTimeout(() => {
      setAnimatedWidth(fillPercentage);
    }, 50);

    return () => clearTimeout(timer);
  }, [fillPercentage]);

  if (isLoading) {
    return <Card classname="bg-custom-gray h-41 animate-pulse" />;
  }

  return (
    <Card classname="bg-custom-gray">
      <p className="text-base font-medium text-black ml-0.5">Средний балл</p>
      <div className="mt-3 flex w-full items-center">
        <div className="relative h-18 w-full">
          <div className="absolute flex h-full w-full rounded-3xl bg-white" />
          <div
            className="bg-custom-yellow absolute h-full rounded-3xl transition-all duration-500 ease-out"
            style={{ width: `${animatedWidth}%` }}
          />
        </div>
        <p className="mr-1 pl-5 text-2xl font-medium text-black">
          {averageScore.toFixed(1)}
        </p>
      </div>
    </Card>
  );
};

export const AverageScoreWidgetConfig: WidgetConfig = {
  id: "average-score",
  component: AverageScoreWidget,
};
