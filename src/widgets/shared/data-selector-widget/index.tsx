"use client";

import {useRouter, useSearchParams} from "next/navigation";
import {format, addDays, isSameDay, startOfWeek, parseISO} from "date-fns";
import {ru} from "date-fns/locale";
import {Card} from "@/components/ui/cards/card";
import {WidgetConfig} from "@/types/widget.types";

const DateSelectorWidget = () => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const dateParam = searchParams.get("date");
  const selectedDate = dateParam ? parseISO(dateParam) : new Date();

  const currentWeekStart = startOfWeek(selectedDate, {weekStartsOn: 1});
  const weekDays = Array.from({length: 6}).map((_, i) =>
    addDays(currentWeekStart, i)
  );

  const handleSelect = (date: Date) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("date", format(date, "yyyy-MM-dd"));

    router.push(`?${params.toString()}`, {scroll: false});
  };

  return (
    <Card>
      <p className="text-black text-base font-medium ml-0.5">Выбрать дату</p>
      <div className="w-full h-18 bg-white rounded-3xl flex gap-2 items-center px-2 overflow-x-auto mt-3 scrollbar-hide md:justify-center">
        {weekDays.map((day) => {
          const isSelected = isSameDay(day, selectedDate);
          return (
            <button
              key={day.toString()}
              onClick={() => handleSelect(day)}
              className={`
                flex flex-col items-center px-4 py-2 rounded-2xl min-w-15 transition-colors
                ${isSelected ? "bg-custom-yellow" : "bg-transparent hover:bg-gray-50"}
              `}
            >
              <span className="text-black text-[0.938rem] font-semibold leading-4">
                {format(day, "d")}
              </span>
              <span className="text-black text-[0.938rem] font-normal capitalize">
                {format(day, "EEEEEE", {locale: ru})}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};

export const DataSelectorWidgetConfig: WidgetConfig = {
  id: "data-selector",
  component: DateSelectorWidget,
};

