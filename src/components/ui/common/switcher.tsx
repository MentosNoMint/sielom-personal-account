import { cn } from "@/lib/utils";
import { Card } from "@/components/ui/cards/card";

type SwitcherProps = {
  title: string;
  options: { label: string; value: string }[];
  value: string;
  onChange: (value: string) => void;
  className?: string;
};

export const Switcher = ({
  title,
  className,
  options,
  value,
  onChange,
}: SwitcherProps) => {
  return (
    <Card classname={className}>
      <p className="text-base font-medium text-black ml-0.5">{title}</p>
      <div className="mt-3 flex h-18 w-full items-center gap-2 overflow-x-auto rounded-3xl bg-white px-2 py-2">
        {options.map((option) => {
          const active = option.value === value;

          return (
            <button
              key={option.value}
              type="button"
              onClick={() => onChange(option.value)}
              className={cn(
                active ? "bg-custom-yellow" : "bg-white",
                "flex h-full w-full flex-col items-center justify-center rounded-2xl",
              )}
            >
              <span className="text-[0.938rem] leading-4 font-medium text-black">
                {option.label}
              </span>
            </button>
          );
        })}
      </div>
    </Card>
  );
};
