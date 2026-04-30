import {
  CurrentPairWidgetConfig,
  ScheduleListWidgetConfig,
} from "@/widgets/schedule";
import {
  AverageScoreWidgetConfig,
  CurrentPlaceWidgetConfig,
  TotalNumberScoreWidgetConfig,
  SubjectListWidgetConfig,
  PeriodsFilterWidgetConfig,
} from "@/widgets/grade";
import { SendMessageTvWidgetConfig } from "@/widgets/tv";
import {
  SwitcherWidgetConfig,
  DataSelectorWidgetConfig,
} from "@/widgets/shared";
import { SendMessageAllWidgetConfig } from "@/widgets/communication";
import { PaystubWidgetConfig } from "@/widgets/finance";

export const WIDGET_REGISTRY = {
  "current-pair": {
    config: CurrentPairWidgetConfig,
  },
  "average-score": {
    config: AverageScoreWidgetConfig,
  },
  "data-selector": {
    config: DataSelectorWidgetConfig,
  },
  "schedule-list": {
    config: ScheduleListWidgetConfig,
  },
  "current-place": {
    config: CurrentPlaceWidgetConfig,
  },
  "total-number-score": {
    config: TotalNumberScoreWidgetConfig,
  },
  "send-message-tv": {
    config: SendMessageTvWidgetConfig,
  },
  "switcher": {
    config: SwitcherWidgetConfig,
  },
  "subject-list": {
    config: SubjectListWidgetConfig,
  },
  "periods-filter": {
    config: PeriodsFilterWidgetConfig,
  },
  "send-message-all": {
    config: SendMessageAllWidgetConfig,
  },
  "paystub": {
    config: PaystubWidgetConfig,
  }
} as const;

export type WidgetId = keyof typeof WIDGET_REGISTRY;

// Геттер конфига (пока что так сделал, возможно можно придумать получше)
export function getWidgetConfig(id: WidgetId) {
  return WIDGET_REGISTRY[id]?.config;
}
