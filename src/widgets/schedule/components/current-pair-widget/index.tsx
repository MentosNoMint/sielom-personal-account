"use client";

import { format } from "date-fns";

import { useSchedule } from "@/widgets/schedule/hooks/use-schedule";
import { WidgetConfig } from "@/types/widget.types";
import { useScheduleStatus } from "@/widgets/schedule/components/current-pair-widget/hooks/use-schedule-status";
import { useState, useEffect } from "react";
import Image from "next/image";
import { PairCard } from "@/components/ui/cards";
import { SplitGroupPairCard } from "@/components/ui/cards/split-group-pair-card";
import { useAuthStore } from "@/features/auth/auth.store";
import { formatTeacherScheduleName } from "@/lib/utils";

const CurrentPairWidget = () => {
  const today = new Date();

  const todayFormat = format(today, "yyyy-MM-dd");
  const { user } = useAuthStore();
  const role = user?.status;
  const scheduleId = role === "Преподаватель"
    ? formatTeacherScheduleName(user?.fullName || "")
    : (user?.groupId || "");

  const { data, isLoading } = useSchedule(role, scheduleId, todayFormat);


  const {
    statusText,
    activeIcon,
    progressWidths,
    uniqueLessonPairs,
    displayPairs,
    isSplitGroup,
    isReady,
  } = useScheduleStatus({
    data: data || [],
    now: today,
  });
  const [isAnimationReady, setIsAnimationReady] = useState(false);

  useEffect(() => {
    if (!isLoading && isReady) {
      const timer = setTimeout(() => setIsAnimationReady(true), 100);
      return () => clearTimeout(timer);
    }
  }, [isLoading, isReady]);

  const showLoading = isLoading || !isReady;

  return (
    <div className="flex flex-col gap-2">
      <div className="flex w-full gap-1">
        <div className="flex h-11 w-full gap-1">
          {showLoading ? (
            <div className="bg-custom-gray h-full w-full animate-pulse rounded-full" />
          ) : uniqueLessonPairs.length === 0 ? (
            [1, 2, 3].map((num) => (
              <div
                key={num}
                className="bg-custom-gray relative h-full w-full overflow-hidden rounded-full"
              >
                <p className="absolute inset-0 z-10 flex items-center justify-center text-sm font-bold text-black/15">
                  {num}
                </p>
              </div>
            ))
          ) : (
            uniqueLessonPairs.map((pair) => (
              <div
                key={pair._id}
                className="bg-custom-gray relative h-full w-full overflow-hidden rounded-full"
              >
                <p className="absolute inset-0 z-10 flex items-center justify-center text-sm font-bold text-black/15">
                  {pair.lessonNumber}
                </p>

                <div
                  className="bg-custom-yellow h-full rounded-full transition-all duration-500 ease-out"
                  style={{
                    width: isAnimationReady
                      ? `${progressWidths[pair._id] || 0}%`
                      : "0%",
                  }}
                />
              </div>
            ))
          )}
        </div>

        {!showLoading && displayPairs.length > 0 && (
          <div className="bg-custom-gray flex h-11 w-60 items-center rounded-full px-1">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white">
              <Image
                width={14}
                height={14}
                alt="icon"
                src={activeIcon}
                className="h-3.5 w-3.5"
              />
            </div>

            <div className="flex w-full items-center justify-center">
              <p className="-mt-0.5 px-2 text-sm font-medium whitespace-nowrap text-black">
                {statusText}
              </p>
            </div>
          </div>
        )}
      </div>

      {showLoading ? (
        <div className="bg-custom-gray flex h-45 w-full animate-pulse flex-col items-center justify-center rounded-[2.25rem] p-4" />
      ) : displayPairs.length === 0 ? (
        <div className="bg-custom-gray flex h-45 w-full flex-col items-center justify-center gap-1 rounded-[2.25rem] p-4 font-medium text-black/50">
          <span className="text-3xl">😴</span>
          Нет пар
        </div>
      ) : isSplitGroup ? (
        <SplitGroupPairCard pairs={displayPairs} />
      ) : (
        <PairCard
          name={displayPairs[0].subject.name}
          cab={displayPairs[0].cabinet.number}
          teacher={displayPairs[0].teacher.abb_name}
          time={`${displayPairs[0].timeStart} - ${displayPairs[0].timeEnd}`}
        />
      )}
    </div>
  );
};

export const CurrentPairWidgetConfig: WidgetConfig = {
  id: "current-pair",
  component: CurrentPairWidget,
};
