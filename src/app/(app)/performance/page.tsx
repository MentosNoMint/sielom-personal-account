import { WidgetGrid } from "@/features";
import { WidgetInstance } from "@/types/widget.types";

const PERFORMANCE_LAYOUT: WidgetInstance[] = [
  {
    id: "switcher",
    settings: {
      title: "Выбрать режим",
      options: [
        { label: "Текущая", value: "current" },
        { label: "Зачетка (итог)", value: "gradeBook" },
      ],
    },
    position: {
      x: 0,
      y: 0,
      w: 12,
      h: 2,
    }
  },
  {
    id: "periods-filter",
    // settings: {
    //   title: "Параметры поиска",
    //   filters: [
    //     {
    //       paramName: "course",
    //       options: [
    //         { id: 1, name: "1 курс", value: "1" },
    //         { id: 2, name: "2 курс", value: "2" },
    //         { id: 3, name: "3 курс (тек.)", value: "3", current: true },
    //       ],
    //     },
    //     {
    //       paramName: "semester",
    //       options: [
    //         { id: 1, name: "1 семестр", value: "1" },
    //         { id: 2, name: "2 семестр (тек.)", value: "2", current: true },
    //       ],
    //     },
    //   ],
    // },
    position: {
      x: 0,
      y: 1,
      w: 12,
      h: 2,
    }
  },
  {
    id: "subject-list",
    position: {
      x: 0,
      y: 2,
      w: 12,
      h: 2,
    }
  },
];

const PerformancePage = () => {
  return (
    <>
      <WidgetGrid widgets={PERFORMANCE_LAYOUT} />
    </>
  );
};

export default PerformancePage;
