import {Card} from "@/components/ui/cards/card";
import {cn} from '@/lib/utils';
import {InfoCardProps} from "@/components/ui/cards/types";

export const InfoCard = ({title, subtitle, badges = [], classname, onClick}: InfoCardProps) => {
  return (
    <Card
      onClick={onClick}
      classname={cn(classname, "h-45 bg-custom-gray flex flex-col")}>
      <div className="flex flex-col">
        <h1 className="text-black text-base font-medium leading-5">{title}</h1>
        <p className="text-[0.938rem] text-black/55 font-medium">{subtitle}</p>
      </div>
      {badges.length > 0 && (
        <div className="mt-auto flex gap-2 flex-wrap">
          {badges.map((b, i) => (
            <p
              className={cn(
                b.classname ?? "bg-white",
                "rounded-full px-4 py-2 text-sm font-medium"
              )}
              key={`info-card-badge-${i}`}>{b.name}</p>
          ))}
        </div>
      )}
    </Card>
  );
};