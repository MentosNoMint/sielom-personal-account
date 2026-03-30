import {WidgetConfig} from "@/types/widget.types";
import {Card} from "@/components/ui/cards";
import {useState, useEffect} from "react";

const TotalNumberScoreWidget = () => {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setTimeout(() => {
      setIsLoading(false);
    }, 2000);
  }, []);

  if(isLoading) {
    return (
      <Card classname="bg-custom-gray animate-pulse h-40.5" />
    )
  }

  return (
    <Card classname="bg-custom-gray flex flex-col">
      <p className="text-black text-base font-medium leading-[1.25rem]">Количество <br /> баллов</p>
      <p className="text-2xl font-medium text-black mt-12.5 ml-auto">0</p>
    </Card>
  );
};

export const TotalNumberScoreWidgetConfig: WidgetConfig = {
  id: "total-number-score",
  component: TotalNumberScoreWidget,
};