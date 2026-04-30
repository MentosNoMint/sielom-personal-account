export type UserRole = "Студент" | "Преподаватель";

export const ROLE_ACCESS: Record<
  UserRole,
  {
    allowedRoutes: string[];
    allowedWidgets: string[];
  }
> = {
  "Студент": {
    allowedRoutes: ["/", "/schedule", "/performance"],
    allowedWidgets: [
      "current-pair",
      "average-score",
      "current-place",
      "total-number-score",
      "schedule-list",
      "data-selector",
      "switcher",
      "search-params",
      "subject-list",
      "send-message-tv",
      "periods-filter",
    ],
  },
  "Преподаватель": {
    allowedRoutes: ["/", "/schedule"],
    allowedWidgets: [
      "current-pair",
      "schedule-list",
      "data-selector",
      "send-message-tv",
      "send-message-all",
      "paystub",
    ],
  },
};
