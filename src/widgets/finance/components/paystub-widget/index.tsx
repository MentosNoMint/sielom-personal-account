import { WidgetConfig } from "@/types/widget.types";
import { Card } from "@/components/ui/cards";
import { useState, useEffect, useMemo } from "react";
import { cn } from "@/lib/utils";
import { usePaystub } from "../../hooks/use-paystub";
import { eachMonthOfInterval, format, startOfMonth, endOfMonth, parseISO } from "date-fns";
import { ru } from "date-fns/locale";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";

const PaystubWidget = () => {
  const [config, setConfig] = useState<{ startDate: string; endDate: string } | null>(null);
  const [selectedMonth, setSelectedMonth] = useState<Date | null>(null);
  const [loadingConfig, setLoadingConfig] = useState(true);

  const { mutate: fetchPaystub, isPending } = usePaystub();

  useEffect(() => {
    fetch("/api/finance/paystub/config")
      .then((res) => res.json())
      .then((data) => {
        setConfig(data);
        if (data.startDate && data.endDate) {
          const start = startOfMonth(parseISO(data.startDate));
          const end = startOfMonth(parseISO(data.endDate));
          
          const months = eachMonthOfInterval({ start, end });
          if (months.length > 0) {
            // Select the most recent month by default
            setSelectedMonth(months[months.length - 1]);
          }
        }
      })
      .finally(() => setLoadingConfig(false));
  }, []);

  const availableMonths = useMemo(() => {
    if (!config) return [];
    try {
      const start = startOfMonth(parseISO(config.startDate));
      const end = startOfMonth(parseISO(config.endDate));
      return eachMonthOfInterval({ start, end }).reverse(); // newest first
    } catch {
      return [];
    }
  }, [config]);

  const handleFetch = () => {
    if (!selectedMonth) return;

    const startdate = format(startOfMonth(selectedMonth), "yyyy-MM-dd");
    const enddate = format(endOfMonth(selectedMonth), "yyyy-MM-dd");

    fetchPaystub({ startdate, enddate });
  };

  return (
    <Card classname="bg-custom-gray">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleFetch();
        }}
        className="flex h-full flex-col justify-between"
      >
        <div>
          <div className="flex items-center justify-between">
            <p className="text-base font-medium text-black ml-2">
              Получить расчетный лист
            </p>
          </div>
          <div className="mt-3 w-full">
            {loadingConfig ? (
              <div className="flex h-18 w-full items-center justify-center rounded-3xl bg-white text-[0.938rem] font-medium text-black/50">
                Загрузка...
              </div>
            ) : availableMonths.length === 0 ? (
              <div className="flex h-18 w-full items-center justify-center rounded-3xl bg-white text-[0.938rem] font-medium text-red-500/80">
                Нет доступных периодов
              </div>
            ) : (
              <Listbox value={selectedMonth} onChange={setSelectedMonth}>
                <div className="relative">
                  <ListboxButton className="flex h-18 w-full cursor-pointer items-center justify-between rounded-3xl bg-white px-6 text-[0.938rem] font-medium text-black/80 outline-none transition-all focus:ring-2 focus:ring-black/10">
                    <span className="capitalize">
                      {selectedMonth ? format(selectedMonth, "LLLL yyyy", { locale: ru }) : "Выберите месяц"}
                    </span>
                    <ChevronDownIcon className="size-5 opacity-75" aria-hidden="true" />
                  </ListboxButton>
                  <ListboxOptions
                    transition
                    anchor="bottom"
                    className="z-10000 mt-2 max-h-45! w-(--button-width) overflow-auto rounded-3xl border border-[#ebeaed] bg-white p-2 shadow-xl outline-none transition-opacity duration-100 ease-in data-closed:opacity-0 scrollbar-hide"
                  >
                    {availableMonths.map((month, idx) => (
                      <ListboxOption
                        key={idx}
                        value={month}
                        className="group flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-[0.938rem] font-medium data-focus:bg-custom-yellow"
                      >
                        <CheckIcon className="invisible size-4 group-data-selected:visible" />
                        <span className="capitalize">{format(month, "LLLL yyyy", { locale: ru })}</span>
                      </ListboxOption>
                    ))}
                  </ListboxOptions>
                </div>
              </Listbox>
            )}
          </div>
        </div>
        <button
          type="submit"
          disabled={isPending || !selectedMonth}
          className={cn(
            "bg-custom-yellow mt-2 flex h-18 w-full cursor-pointer items-center justify-center rounded-3xl font-medium transition-transform active:scale-[0.98]",
            (isPending || !selectedMonth) && "opacity-70 pointer-events-none"
          )}
        >
          {isPending ? "Скачивание..." : "Получить"}
        </button>
      </form>
    </Card>
  );
};

export const PaystubWidgetConfig: WidgetConfig = {
  id: "paystub",
  component: PaystubWidget,
};