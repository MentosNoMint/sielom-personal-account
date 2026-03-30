import { useQuery } from "@tanstack/react-query";
import { gradeService } from "@/widgets/grade/service";
import { useMemo } from "react";
import { usePeriods } from "@/widgets/grade/hooks/use-periods";

export const useAverageScore = (userId: string) => {
  const { periods, isPeriodsLoading, isPeriodsError, periodsError } =
    usePeriods(userId);

  const currentPeriod = periods?.find((p) => p["Текущий"]);
  const periodId = currentPeriod?.["Код"];

  const performanceQuery = useQuery({
    queryKey: ["grade", "performance", userId, periodId],
    queryFn: () => gradeService.getPerformance(periodId!, userId),
    enabled: !!periodId,
  });

  const averageScore = useMemo(() => {
    const subjects = performanceQuery.data?.data;
    if (!subjects || subjects.length === 0) return 0;
    const validSubjects = subjects.filter((s) => s["СреднийБалл"] > 0);
    if (validSubjects.length === 0) return 0;

    const totalScore = validSubjects.reduce(
      (acc, curr) => acc + curr["СреднийБалл"],
      0,
    );

    return Math.round((totalScore / validSubjects.length) * 100) / 100;
  }, [performanceQuery.data]);

  return {
    averageScore,
    periodName: currentPeriod?.["Наименование"],
    isLoading: isPeriodsLoading || (!!periodId && performanceQuery.isLoading),
    isError: isPeriodsError || performanceQuery.isError,
    error: periodsError || performanceQuery.error,
  };
};
