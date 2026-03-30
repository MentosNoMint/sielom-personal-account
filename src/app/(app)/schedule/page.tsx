import {WidgetGrid} from "@/features";

const SCHEDULE_LAYOUT = [
  {
    id: "data-selector",
    position: {
      x: 0,
      y: 0,
      w: 12,
      h: 2,
    }
  },
  {
    id: "schedule-list",
    position: {
      x: 0,
      y: 1,
      w: 12,
      h: 2,
    }
  },
];


const SchedulePage = () => {
  return (
    <>
      <WidgetGrid widgets={SCHEDULE_LAYOUT} />
    </>
  );
};

export default SchedulePage;