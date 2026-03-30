export type WeekIdResponse = {
  _id: string,
}

export type ScheduleResponse = {
  _id: string,
  date: string,
  lessonNumber: number,
  cabinet: {
    number: string;
    name: string,
  },
  subject: {
    name: string,
  },
  teacher: {
    abb_name: string,
  },
  timeStart: string,
  timeEnd: string,
}

export type ScheduleWidgetSettings = {
  city?: string,
}