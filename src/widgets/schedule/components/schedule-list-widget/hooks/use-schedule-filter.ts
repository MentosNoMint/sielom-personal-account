import { ScheduleResponse } from "@/widgets/schedule/types";

export const useScheduleFilter = ({
  data,
  queryDate,
}: {
  data: ScheduleResponse[];
  queryDate: string | Date;
}) => {
  const filteredSchedule = data?.filter((item) => item.date === queryDate);

  const groupedByLesson = filteredSchedule.reduce(
    (acc, item) => {
      if (!acc[item.lessonNumber]) {
        acc[item.lessonNumber] = [];
      }

      acc[item.lessonNumber].push(item);
      return acc;
    },
    {} as Record<number, ScheduleResponse[]>,
  );

  return {
    groupedPairs: Object.values(groupedByLesson),
  };
};
