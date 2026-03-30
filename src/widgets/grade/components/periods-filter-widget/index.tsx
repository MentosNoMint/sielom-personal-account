import { SearchParams } from "@/components/ui/common/search-params";
import { usePeriods } from "@/widgets/grade";
import { Card } from "@/components/ui/cards";

const PeriodsFilterWidget = () => {
  const userId = "88c01519-f9e1-11ec-bba8-3cecef1f6e0c";
  const { periods, isPeriodsLoading, periodsError } = usePeriods(userId);

  if (isPeriodsLoading) {
    return (
     <Card classname="bg-custom-gray animate-pulse h-37" />
    )
  }
    return (
      <SearchParams
        title="Параметры поиска"
        filters={[
          {
            paramName: "period",
            options:
              periods?.map((period) => ({
                id: period["Код"],
                name: period["Наименование"],
                value: period["Код"],
                current: period["Текущий"],
              })) ?? [],
          },
        ]}
      />
    );
};

export const PeriodsFilterWidgetConfig = {
  id: "periods-filter",
  component: PeriodsFilterWidget,
};
