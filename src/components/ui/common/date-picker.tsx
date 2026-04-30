"use client";

import { Popover, PopoverButton, PopoverPanel } from "@headlessui/react";
import { format, startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, isSameMonth, isSameDay, addMonths, subMonths, isToday } from "date-fns";
import { ru } from "date-fns/locale";
import { useState } from "react";
import { ChevronLeftIcon, ChevronRightIcon, CalendarIcon } from "@heroicons/react/24/outline";
import { cn } from "@/lib/utils";

interface DatePickerProps {
  value: string;
  onChange: (value: string) => void;
  defaultPlaceholder: string;
  error?: boolean;
  minDate?: string;
  align?: "left" | "right";
}

export const DatePicker = ({ value, onChange, defaultPlaceholder, error, minDate, align = "left" }: DatePickerProps) => {
  const [currentMonth, setCurrentMonth] = useState(value ? new Date(value) : new Date());
  const selectedDate = value ? new Date(value) : null;

  const days = eachDayOfInterval({
    start: startOfWeek(startOfMonth(currentMonth), { weekStartsOn: 1 }),
    end: endOfWeek(endOfMonth(currentMonth), { weekStartsOn: 1 }),
  });

  const nextMonth = () => setCurrentMonth(addMonths(currentMonth, 1));
  const prevMonth = () => setCurrentMonth(subMonths(currentMonth, 1));

  const handleSelect = (date: Date, close: () => void) => {
    onChange(format(date, "yyyy-MM-dd"));
    close();
  };

  return (
    <div className="flex w-full flex-col">
      <Popover className="relative w-full">
        {({ open, close }) => (
          <>
            <PopoverButton
              className={cn(
                "flex h-18 w-full cursor-pointer items-center justify-between rounded-3xl bg-white px-5 text-[0.938rem] font-medium text-black/80 outline-none transition-all hover:ring-2 hover:ring-black/5 focus:ring-2 focus:ring-black/10",
                open && "ring-2 ring-black/10",
                error && "ring-2 ring-red-500 hover:ring-red-500 focus:ring-red-500"
              )}
            >
              <span>
                {selectedDate ? format(selectedDate, "d MMMM yyyy", { locale: ru }) : defaultPlaceholder}
              </span>
              <CalendarIcon className="h-5 w-5 text-black/30" />
            </PopoverButton>

            <PopoverPanel
              transition
              className={cn(
                "absolute z-10000 mt-2 w-72 rounded-3xl bg-white p-4 shadow-2xl ring-1 ring-black/5 transition duration-200 ease-out data-closed:scale-95 data-closed:opacity-0",
                align === "left" ? "left-0 origin-top-left" : "right-0 origin-top-right"
              )}
            >
              <div className="mb-4 flex items-center justify-between px-2">
                <button
                  type="button"
                  onClick={prevMonth}
                  className="rounded-full p-1.5 hover:bg-gray-100 transition-colors"
                >
                  <ChevronLeftIcon className="h-5 w-5 text-black/60" />
                </button>
                <span className="text-sm font-semibold text-black/80 capitalize">
                  {format(currentMonth, "LLLL yyyy", { locale: ru })}
                </span>
                <button
                  type="button"
                  onClick={nextMonth}
                  className="rounded-full p-1.5 hover:bg-gray-100 transition-colors"
                >
                  <ChevronRightIcon className="h-5 w-5 text-black/60" />
                </button>
              </div>

              <div className="grid grid-cols-7 gap-1 text-center">
                {["Пн", "Вт", "Ср", "Чт", "Пт", "Сб", "Вс"].map((day) => (
                  <span key={day} className="text-[10px] font-bold text-black/30 uppercase py-1">
                    {day}
                  </span>
                ))}
                {days.map((day, idx) => {
                  const isCurrentMonth = isSameMonth(day, currentMonth);
                  const isSelected = selectedDate && isSameDay(day, selectedDate);
                  const isTodayDate = isToday(day);
                  const isBeforeMin = !!(minDate && day < new Date(minDate));

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={isBeforeMin}
                      onClick={() => handleSelect(day, close)}
                      className={cn(
                        "h-8 w-8 rounded-full text-xs font-medium transition-all flex items-center justify-center relative",
                        !isCurrentMonth && "text-black/10",
                        isCurrentMonth && "text-black/70 hover:bg-black/5",
                        isSelected && "bg-custom-yellow text-black font-bold hover:bg-custom-yellow",
                        isTodayDate && !isSelected && "text-custom-yellow font-bold",
                        isBeforeMin && "opacity-20 cursor-not-allowed pointer-events-none"
                      )}
                    >
                      {format(day, "d")}
                      {isTodayDate && !isSelected && (
                        <span className="absolute bottom-1 left-1/2 -translate-x-1/2 w-1 h-1 bg-custom-yellow rounded-full" />
                      )}
                    </button>
                  );
                })}
              </div>
            </PopoverPanel>
          </>
        )}
      </Popover>
    </div>
  );
};
