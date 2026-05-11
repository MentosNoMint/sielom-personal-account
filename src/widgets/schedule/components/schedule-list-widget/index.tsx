import { useSearchParams } from "next/navigation";
import { useSchedule } from "@/widgets/schedule/hooks/use-schedule";
import { useScheduleFilter } from "@/widgets/schedule/components/schedule-list-widget/hooks/use-schedule-filter";
import { PairCard } from "@/components/ui/cards";
import { formatTeacherScheduleName, truncate } from "@/lib/utils";
import { format } from "date-fns";
import { WidgetConfig } from "@/types/widget.types";
import { SplitGroupPairCard } from "@/components/ui/cards/split-group-pair-card";
import { useAuthStore } from "@/features/auth/auth.store";

const ScheduleListWidget = () => {
  const today = new Date();
  const todayFormat = format(today, "yyyy-MM-dd");
  const searchParams = useSearchParams();
  const queryDate = searchParams.get("date") || todayFormat;

  const { user } = useAuthStore();
  const role = user?.status;
  const scheduleId = role === "Преподаватель"
    ? formatTeacherScheduleName(user?.fullName || "")
    : (user?.groupId || "");

  const { data, isLoading } = useSchedule(role, scheduleId, todayFormat);
  const { groupedPairs } = useScheduleFilter({
    data: data || [],
    queryDate: queryDate,
  });

  if (isLoading) {
    return (
      <div className="mt-6 flex w-full flex-col items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/gifs/loading.gif"
          className="w-12 opacity-90"
          width={48}
          height={48}
          alt="icon"
        />
        <span className="font-medium text-gray-400">Загрузка...</span>
      </div>
    );
  }

  if (groupedPairs?.length > 0) {
    return (
      <div className="flex min-h-50 flex-col gap-1.5">
        <div className="flex flex-col gap-2">
          {groupedPairs.map((pairs) => {
            const isSplitGroup = pairs.length > 1;

            if (isSplitGroup) {
              return (
                <SplitGroupPairCard
                  key={pairs[0]._id}
                  pairs={pairs}
                />
              );
            }

            const lesson = pairs[0];

            return (
              <PairCard
                key={lesson._id}
                name={
                  truncate(lesson.subject.name, 40) ||
                  "Не удалось загрузить название 🤫"
                }
                cab={lesson.cabinet.number || "-"}
                teacher={lesson.teacher.abb_name || "-"}
                time={lesson.timeStart || "-"}
              />
            );
          })}
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-50 flex-col gap-1.5">
      <div className="flex flex-col items-center justify-center gap-2 py-10 text-gray-400">
        <span className="text-4xl">😴</span>
        <p>Нет пар</p>
      </div>
    </div>
  );
};

export const ScheduleListWidgetConfig: WidgetConfig = {
  id: "schedule-list",
  component: ScheduleListWidget,
};
