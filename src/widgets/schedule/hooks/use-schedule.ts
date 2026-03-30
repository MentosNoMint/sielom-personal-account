import {useQuery} from "@tanstack/react-query";
import {scheduleService} from "@/widgets/schedule/service";
import {HOUR} from "@/config/react-query.config";
import {UserRole} from "@/types/role.types";

export const useSchedule = (role: UserRole | undefined, id: string, date: string) => {
  const isTeacher = role === "Преподаватель";

  const weekQuery = useQuery({
    queryKey: ['schedule', 'week', date],
    queryFn: () => scheduleService.getWeekId(date),
    staleTime: HOUR * 2,
    select: (data) => data[0]?._id || null,
    enabled: !!role,
  });

  const weekId = weekQuery.data;

  const scheduleQuery = useQuery({
    queryKey: ['schedule', 'lessons', role, id, weekId],
    queryFn: () => isTeacher 
      ? scheduleService.getTeacherSchedule(id, weekId!)
      : scheduleService.getSchedule(id, weekId!),
    enabled: !!role && !!id && !!weekId,
  });

  return {
    data: scheduleQuery.data,
    isLoading: weekQuery.isLoading || (!!weekId && scheduleQuery.isLoading),
    isError: weekQuery.isError || scheduleQuery.isError,
    error: weekQuery.error || scheduleQuery.error,
  };
};