"use client";

import { WidgetRenderer } from "@/features";
import { WidgetInstance } from "@/types/widget.types";
import { useRole } from "@/features/role/role-provider";

const COLS = 12;

export const WidgetGrid = ({ widgets }: { widgets: WidgetInstance[] }) => {
  const { canAccessWidget } = useRole();

  const sorted = [...widgets]
    .filter((widget) => canAccessWidget(widget.id))
    .sort((a, b) => a.position.y - b.position.y || a.position.x - b.position.x);

  return (
    <div
      className="grid gap-2"
      style={{
        gridTemplateColumns: `repeat(${COLS}, 1fr)`,
        gridAutoRows: "auto",
      }}
    >
      {sorted.map((widget) => (
        <div
          key={widget.id}
          style={{
            gridColumn: `${widget.position.x + 1} / span ${widget.position.w}`,
          }}
        >
          <WidgetRenderer widget={widget} />
        </div>
      ))}
    </div>
  );
};
