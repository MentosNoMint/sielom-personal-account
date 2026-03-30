import {JSX} from "react";

export type WidgetInstance = {
  id: string;
  settings?: Record<string, string | number | object>;
  position: {
    x: number;
    y: number;
    w: number;
    h: number;
  }
}

export type WidgetConfig = {
  id: string;
  component: ({settings}: {settings: Record<string, string | number>}) => JSX.Element;
};
