import { PerformanceResponse, CreditBookResponse } from "@/widgets/grade";
import { useQuery } from "@tanstack/react-query";
import { gradeService } from "@/widgets/grade/service";
import { HOUR } from "@/config/react-query.config";

export const useSubjectList = (
  userId: string,
  period: string,
  mode: string,
) => {
  const isCurrent = mode === "current";

  const performanceQuery = useQuery<PerformanceResponse>({
    queryKey: ["grade", "performance", userId, period],
    queryFn: () => gradeService.getPerformance(period, userId),
    staleTime: HOUR * 2,
    enabled: !!userId && !!period && isCurrent,
  });

  const creditBookQuery = useQuery<CreditBookResponse>({
    queryKey: ["grade", "creditbook", userId, period],
    queryFn: () => gradeService.getCreditBook(period, userId),
    staleTime: HOUR * 2,
    enabled: !!userId && !!period && !isCurrent,
  });

  return {
    subjects: isCurrent
      ? performanceQuery.data?.data
      : creditBookQuery.data?.data,
    isLoading: isCurrent
      ? performanceQuery.isLoading
      : creditBookQuery.isLoading,
    isError: isCurrent ? performanceQuery.isError : creditBookQuery.isError,
  };

  // // 1. Получаем семестры, чтобы найти нужный Код (periodId)
  // const periodsQuery = useQuery({
  //   queryKey: ["grade", "periods", userId],
  //   queryFn: () => gradeService.getPeriods(userId),
  //   staleTime: HOUR * 2,
  // });

  // // Вычисляем нужный periodId на основе курса и семестра
  // // Логика: 1 курс 1 семестр = индекс 0, 1 курс 2 сем = 1, 2 курс 1 сем = 2 и т.д.
  // const periodIndex = (parseInt(course) - 1) * 2 + (parseInt(semester) - 1);
  // const periods = periodsQuery.data?.data || [];

  // // Если не нашли период по индексу — берем текущий (или пустоту)
  // const period =
  //   periods[periodIndex] || periods.find((p) => p["Текущий"]) || periods[0];
  // const periodId = period?.["Код"];

  // // 2. Делаем запрос в зависимости от мода (Текущие / Зачетка)
  // const isCreditBook = mode === "gradeBook";

  // const performanceQuery = useQuery({
  //   queryKey: ["grade", "performance", userId, periodId],
  //   queryFn: () => gradeService.getPerformance(periodId!, userId),
  //   enabled: !!periodId && !isCreditBook,
  // });

  // const creditBookQuery = useQuery({
  //   queryKey: ["grade", "creditbook", userId, periodId],
  //   queryFn: () => gradeService.getCreditBook(periodId!, userId),
  //   enabled: !!periodId && isCreditBook,
  // });

  // return {
  //   periodName: period?.["Наименование"],
  //   subjects: isCreditBook
  //     ? creditBookQuery.data?.data
  //     : performanceQuery.data?.data,
  //   isLoading:
  //     periodsQuery.isLoading ||
  //     performanceQuery.isLoading ||
  //     creditBookQuery.isLoading ||
  //     (!periodId && periodsQuery.isFetching),
  //   isError:
  //     periodsQuery.isError ||
  //     performanceQuery.isError ||
  //     creditBookQuery.isError,
  // };
};
