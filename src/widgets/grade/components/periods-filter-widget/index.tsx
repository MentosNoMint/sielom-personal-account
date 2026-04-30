import { SearchParams } from "@/components/ui/common/search-params";
import { usePeriods } from "@/widgets/grade";
import { Card } from "@/components/ui/cards";
import { useAuthStore } from "@/features/auth/auth.store";

const PeriodsFilterWidget = () => {
  const user = useAuthStore((s) => s.user);
  const userId = user?.userId || "";
  const { periods, isPeriodsLoading } = usePeriods(userId);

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
