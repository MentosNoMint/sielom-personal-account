import { WidgetConfig } from "@/types/widget.types";
import { Card } from "@/components/ui/cards";
import { useState, type SubmitEvent } from "react";
import { cn } from "@/lib/utils";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import {
  CheckIcon,
  ChevronDownIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/20/solid";

type Option = {
  id: string;
  name: string;
  value: string;
};

const TARGET_OPTIONS: Option[] = [
  { id: "group", name: "Группе", value: "group" },
  { id: "building", name: "Корпусу", value: "building" },
];

const BUILDING_OPTIONS: Option[] = [
  { id: "b1", name: "Нежинская, 7", value: "nezinskaya" },
  { id: "b2", name: "Кронштадтский, 38", value: "kr_bulvar" },
  { id: "b3", name: "Авиамоторная, 8", value: "aviamotornaya" },
];

const GROUP_OPTIONS: Option[] = [
  { id: "g1", name: "20ИСП-1", value: "20isp1" },
  { id: "g2", name: "21ИСП-2", value: "21isp2" },
  { id: "g3", name: "22ВЕБ-1", value: "22web1" },
];

const SendMessageAll = () => {
  const [target, setTarget] = useState<Option>(TARGET_OPTIONS[0]);
  const [subTarget, setSubTarget] = useState<Option | null>(null);
  const [query, setQuery] = useState("");
  const [title, setTitle] = useState("");
  const [message, setMessage] = useState("");
  const [showTitleError, setShowTitleError] = useState(false);
  const [showMessageError, setShowMessageError] = useState(false);

  const currentSubOptions =
    target.value === "building" ? BUILDING_OPTIONS : GROUP_OPTIONS;

  const filteredOptions =
    query === ""
      ? currentSubOptions
      : currentSubOptions.filter((option) =>
          option.name.toLowerCase().includes(query.toLowerCase()),
        );

  const handleTargetChange = (newTarget: Option) => {
    setTarget(newTarget);
    setSubTarget(null);
    setQuery("");
  };

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    let hasError = false;

    if (!title.trim()) {
      setShowTitleError(true);
      setTimeout(() => setShowTitleError(false), 2000);
      hasError = true;
    }

    if (!message.trim()) {
      setShowMessageError(true);
      setTimeout(() => setShowMessageError(false), 2000);
      hasError = true;
    }

    if (hasError) return;

    setShowTitleError(false);
    setShowMessageError(false);
    console.log({
      target,
      subTarget,
      title,
      message,
      targetValue: target.value,
    });
  };

  const selectedSub = subTarget || currentSubOptions[0];

  return (
    <Card>
      <form onSubmit={handleSubmit}>
        <p className="text-base font-medium text-black">Сделать объявление</p>
        <div className="mt-3 flex items-center gap-2">
          <div className="w-full">
            <Listbox
              value={target}
              onChange={handleTargetChange}
            >
              <ListboxButton className="flex h-18 w-full cursor-pointer items-center justify-between rounded-3xl bg-white px-6 text-[0.938rem] font-medium text-black/80">
                {target.name}
                <ChevronDownIcon
                  className="size-4 whitespace-nowrap opacity-75"
                  aria-hidden="true"
                />
              </ListboxButton>
              <ListboxOptions
                anchor="bottom"
                transition
                className="z-10 mt-1 w-(--button-width) min-w-[revert-layer] rounded-3xl border border-[#ebeaed] bg-white p-2 transition-opacity duration-100 ease-in data-closed:opacity-0"
              >
                {TARGET_OPTIONS.map((option) => (
                  <ListboxOption
                    key={option.id}
                    value={option}
                    className="group data-focus:bg-custom-yellow flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-[0.938rem] font-medium"
                  >
                    <CheckIcon className="invisible size-4 group-data-selected:visible" />
                    {option.name}
                  </ListboxOption>
                ))}
              </ListboxOptions>
            </Listbox>
          </div>
          <div className="w-full">
            <Listbox
              value={selectedSub}
              onChange={(val) => {
                setSubTarget(val);
                setQuery("");
              }}
            >
              <ListboxButton className="flex h-18 w-full cursor-pointer items-center justify-between rounded-3xl bg-white px-6 text-[0.938rem] font-medium text-black/80">
                {selectedSub.name}
                <ChevronDownIcon
                  className="size-4 whitespace-nowrap opacity-75"
                  aria-hidden="true"
                />
              </ListboxButton>
              <ListboxOptions
                anchor="bottom"
                transition
                className="z-10 mt-1 w-(--button-width) min-w-[revert-layer] rounded-3xl border border-[#ebeaed] bg-white p-2 transition-opacity duration-100 ease-in data-closed:opacity-0"
              >
                <div
                  className="sticky top-0 z-20 mb-1 bg-white"
                  onClick={(e) => e.stopPropagation()}
                >
                  <div className="relative flex items-center">
                    <MagnifyingGlassIcon className="absolute left-6 size-4 text-black/40" />
                    <input
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Поиск..."
                      className="bg-custom-gray h-12 w-full rounded-2xl pr-4 pl-11 text-[0.875rem] font-medium text-black outline-none placeholder:text-black/40"
                      autoFocus
                    />
                  </div>
                  <div className="mx-2 my-2 h-px bg-[#ebeaed]" />
                </div>

                <div className="max-h-60 overflow-y-auto">
                  {filteredOptions.length === 0 ? (
                    <div className="px-4 py-3 text-center text-[0.875rem] font-medium text-black/60">
                      Ничего не найдено
                    </div>
                  ) : (
                    filteredOptions.map((option) => (
                      <ListboxOption
                        key={option.id}
                        value={option}
                        className="group data-focus:bg-custom-yellow flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-[0.875rem] font-medium"
                      >
                        <CheckIcon className="invisible size-4 group-data-selected:visible" />
                        {option.name}
                      </ListboxOption>
                    ))
                  )}
                </div>
              </ListboxOptions>
            </Listbox>
          </div>
        </div>
        <div className="mt-2">
          <label className="w-full">
            <input
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setShowTitleError(false);
              }}
              placeholder="Заголовок объявления"
              className={cn(
                "h-18 w-full rounded-3xl bg-white px-5 font-medium transition-shadow duration-300 outline-none",
                showTitleError &&
                  "ring-offset-custom-gray ring-2 ring-red-500 ring-offset-2",
              )}
            />
          </label>
        </div>
        <div className="mt-2 flex items-center gap-2">
          <label className="w-full">
            <textarea
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setShowMessageError(false);
              }}
              placeholder="Текст объявления"
              className={cn(
                "min-h-32 w-full resize-none rounded-3xl bg-white px-5 py-5 font-medium transition-shadow duration-300 outline-none",
                showMessageError &&
                  "ring-offset-custom-gray ring-2 ring-red-500 ring-offset-2",
              )}
            />
          </label>
        </div>
        <button className="bg-custom-yellow mt-2 flex h-18 w-full cursor-pointer items-center justify-center rounded-3xl font-medium">
          Отправить
        </button>
      </form>
    </Card>
  );
};

export const SendMessageAllWidgetConfig: WidgetConfig = {
  id: "send-message-all",
  component: SendMessageAll,
};
