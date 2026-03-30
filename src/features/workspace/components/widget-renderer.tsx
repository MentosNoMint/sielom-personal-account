"use client";

import { WidgetInstance } from "@/types/widget.types";
import { WidgetId, getWidgetConfig } from "@/widgets/core/registry";

export const WidgetRenderer = ({ widget }: { widget: WidgetInstance }) => {
  const config = getWidgetConfig(widget.id as WidgetId);
  const Component = config?.component as React.ElementType | undefined;

  if (!config || !Component) {
    // console.error(`Widget component not found for id: ${widget.id}`, {config, Component});
    return <div className="text-red-500">Widget Error: {widget.id}</div>;
  }

  return <Component settings={widget.settings || {}} />;
};
