import { useQuery } from "@tanstack/react-query";
import { gradeService } from "../service";
import { HOUR } from "@/config/react-query.config";

export const usePeriods = (userId: string) => {
  const periodsQuery = useQuery({
    queryKey: ["grade", "periods", userId],
    queryFn: () => gradeService.getPeriods(userId),
    staleTime: HOUR * 2,
    enabled: !!userId,
  });

  return {
    periods: periodsQuery.data?.data,
    isPeriodsLoading: periodsQuery.isLoading,
    isPeriodsError: periodsQuery.isError,
    periodsError: periodsQuery.error,
  };
};
