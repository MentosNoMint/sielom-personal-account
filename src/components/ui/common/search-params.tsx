"use client";

import { Card } from "@/components/ui/cards/card";
import {
  Listbox,
  ListboxButton,
  ListboxOption,
  ListboxOptions,
} from "@headlessui/react";
import { CheckIcon, ChevronDownIcon } from "@heroicons/react/20/solid";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect } from "react";

type FilterOption = {
  id: string | number;
  name: string;
  value: string;
  current?: boolean;
};

type DropdownFilter = {
  paramName: string;
  options: FilterOption[];
};

type SearchParamsProps = {
  title: string;
  filters: DropdownFilter[];
};

export const SearchParams = ({ title, filters }: SearchParamsProps) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const params = new URLSearchParams(searchParams.toString());
    let hasChanges = false;

    filters.forEach((filter) => {
      if (!searchParams.has(filter.paramName)) {
        const defaultOption =
          filter.options.find((o) => o.current) || filter.options[0];
        if (defaultOption) {
          params.set(filter.paramName, defaultOption.value);
          hasChanges = true;
        }
      }
    });

    if (hasChanges) {
      router.replace(`?${params.toString()}`, { scroll: false });
    }
  }, [filters, searchParams, router]);

  const handleFilterChange = (paramName: string, value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set(paramName, value);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <Card classname="bg-custom-gray">
      {title && <p className="text-base font-medium text-black ml-0.5">{title}</p>}
      <div className="mt-3 flex w-full gap-2">
        {filters?.map((filter) => {
          const defaultOptionFromConfig =
            filter.options.find((o) => o.current) || filter.options[0];

          const currentValue =
            searchParams.get(filter.paramName) ||
            (defaultOptionFromConfig ? defaultOptionFromConfig.value : "");

          const selectedOption =
            filter?.options.find((o) => o.value === currentValue) ||
            filter?.options[0];

          if (!selectedOption) return null;

          return (
            <Listbox
              key={filter.paramName}
              value={selectedOption}
              onChange={(option: FilterOption) =>
                handleFilterChange(filter.paramName, option.value)
              }
            >
              <ListboxButton className="flex h-18 w-full cursor-pointer items-center justify-between rounded-3xl bg-white px-6 text-[0.938rem] font-medium text-black/80">
                {selectedOption.name} {selectedOption.current && "(тек.)"}
                <ChevronDownIcon
                  className="size-4 opacity-75"
                  aria-hidden="true"
                />
              </ListboxButton>
              <ListboxOptions
                anchor="bottom"
                transition
                className="z-10 h-44 mt-1 w-(--button-width) min-w-max rounded-3xl border border-[#ebeaed] bg-white p-2 transition-opacity duration-100 ease-in data-closed:opacity-0"
              >
                {filter?.options.map((option) => (
                  <ListboxOption
                    key={option.id}
                    value={option}
                    className="group data-focus:bg-custom-yellow flex cursor-pointer items-center gap-2 rounded-2xl px-4 py-3 text-[0.938rem] font-medium"
                  >
                    <CheckIcon className="invisible size-4 group-data-selected:visible" />
                    {option.name} {option.current && "(тек.)"}
                  </ListboxOption>
                ))}
              </ListboxOptions>
            </Listbox>
          );
        })}
      </div>
    </Card>
  );
};
