import {ScheduleResponse} from "@/widgets/schedule/types";
import {
  format,
  isBefore,
  parse,
  isWithinInterval,
  differenceInMinutes,
} from "date-fns";

const parseTime = (timeStr: string, baseDate: Date) =>
  parse(timeStr, "HH:mm", baseDate);

export const useScheduleStatus = ({
                                    data,
                                    now,
                                  }: {
  data: ScheduleResponse[];
  now: Date;
}) => {
  const emptyState = {
    activePair: null as ScheduleResponse | null,
    nextPair: null as ScheduleResponse | null,
    statusText: "Загрузка...",
    activeIcon: "/assets/images/close.svg",
    progressWidths: {} as Record<string, number>,
    filteredData: [] as ScheduleResponse[],
    uniqueLessonPairs: [] as ScheduleResponse[],
    displayPairs: [] as ScheduleResponse[],
    isSplitGroup: false,
    isReady: false,
  };

  if (!now) return emptyState;

  const queryDate = format(now, "yyyy-MM-dd");

  const currentDayData = Array.isArray(data)
    ? data.filter((item) => item.date === queryDate)
    : [];

  if (!currentDayData.length) {
    return {
      ...emptyState,
      statusText: "Нет пар",
      isReady: true,
    };
  }

  let active: ScheduleResponse | null = null;
  let next: ScheduleResponse | null = null;
  let status = "Нет пар";
  let icon = "/assets/images/close.svg";
  const widths: Record<string, number> = {};

  for (const pair of currentDayData) {
    const startDate = parseTime(pair.timeStart, now);
    const endDate = parseTime(pair.timeEnd, now);

    const isCurrent = isWithinInterval(now, {
      start: startDate,
      end: endDate,
    });

    if (isCurrent) {
      active = pair;
      status = "Идет пара";
      icon = "/assets/images/active-icon.svg";
    } else if (isBefore(now, startDate) && !next) {
      next = pair;
    }

    let progress = 0;

    if (isCurrent) {
      const total = differenceInMinutes(endDate, startDate);
      const elapsed = differenceInMinutes(now, startDate);
      progress =
        total > 0
          ? Math.min(100, Math.max(0, (elapsed / total) * 100))
          : 0;
    } else if (isBefore(endDate, now)) {
      progress = 100;
    }

    widths[pair._id] = progress;
  }

  if (!active && next) {
    icon = "/assets/images/forward.svg";
    status = "След. пара";
  }

  const groupedByLesson = currentDayData.reduce<
    Record<number, ScheduleResponse[]>
  >((acc, pair) => {
    if (!acc[pair.lessonNumber]) acc[pair.lessonNumber] = [];
    acc[pair.lessonNumber].push(pair);
    return acc;
  }, {});

  const uniqueLessonPairs = [
    ...new Map(
      [...currentDayData]
        .sort((a, b) => a.lessonNumber - b.lessonNumber)
        .map((p) => [p.lessonNumber, p])
    ).values(),
  ];

  const rawDisplayPair = active || next;

  const displayPairs = rawDisplayPair
    ? groupedByLesson[rawDisplayPair.lessonNumber] ?? [rawDisplayPair]
    : [];

  const isSplitGroup = displayPairs.length > 1;

  return {
    activePair: active,
    nextPair: next,
    statusText: status,
    activeIcon: icon,
    progressWidths: widths,
    filteredData: currentDayData,
    uniqueLessonPairs,
    displayPairs,
    isSplitGroup,
    isReady: true,
  };
};