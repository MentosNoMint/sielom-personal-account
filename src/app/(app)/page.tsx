import { WidgetGrid } from "@/features";

const DASHBOARD_LAYOUT = [
  {
    id: "current-pair",
    settings: {
      city: "Surgut",
    },
    position: {
      x: 0,
      y: 0,
      w: 12,
      h: 2,
    }
  },
  {
    id: "average-score",
    position: {
      x: 0,
      y: 1,
      w: 12,
      h: 2,
    }
  },
  {
    id: "current-place",
    position: {
      x: 0,
      y: 2,
      w: 6,
      h: 2,
    }
  },
  {
    id: "total-number-score",
    position: {
      x: 6,
      y: 2,
      w: 6,
      h: 2,
    }
  },
  {
    id: "paystub",
    position: {
      x: 0,
      y: 3,
      w: 12,
      h: 2,
    }
  },
  {
    id: "send-message-tv",
    position: {
      x: 0,
      y: 4,
      w: 12,
      h: 2,
    }
  },
  // {
  //   id: "send-message-all",
  //   position: {
  //     x: 0,
  //     y: 3,
  //     w: 12,
  //     h: 2,
  //   }
  // },
];

export default function Home() {
  return (
    <>
      <WidgetGrid widgets={DASHBOARD_LAYOUT} />
    </>
  );
}
