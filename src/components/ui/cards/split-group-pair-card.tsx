import type {ScheduleResponse} from "@/widgets/schedule";
import {Card} from "@/components/ui/cards/card";
import {cn} from "@/lib/utils";

const SUBGROUP_COLORS = [
  "bg-purple-200",
  "bg-blue-200",
];

export const SplitGroupPairCard = ({pairs}: { pairs: ScheduleResponse[] }) => {
  const pairName = pairs[0]?.subject?.name;
  const time = `${pairs[0].timeStart} - ${pairs[0].timeEnd}`;

  return (
    <Card
      classname="h-45 bg-custom-gray flex flex-col">
      <div className="flex flex-col">
        <h1 className="text-black text-base font-medium leading-5.5 truncate max-w-[85%]">
          {pairName}
        </h1>
        {pairs.map((pair, i) => (
          <div className="flex gap-1 items-center"
               key={pair._id}>
            <div className={cn(
              SUBGROUP_COLORS[i],
              "w-2 h-2 rounded-full mt-0.5"
            )}></div>
            <p className="text-[0.938rem] text-black/55 font-medium leading-5">
              {pair.teacher.abb_name}
            </p>
          </div>
        ))}
      </div>
      <div className="mt-auto flex gap-2 flex-wrap">
        <p className="bg-white rounded-full px-4 py-2 font-medium text-sm">
          {time}
        </p>
        {pairs.map((pair, i) => (
          <div className="bg-white rounded-full px-4 py-2"
               key={pair._id}>
            <div className={cn(
              SUBGROUP_COLORS[i],
              "w-3 h-3 rounded-full border-2 border-white absolute -mt-2.5 -ml-3.5"
            )}></div>
            <p className="font-medium text-sm">
              {pair.cabinet.number}
            </p>
          </div>
        ))}
      </div>
    </Card>
  );
};