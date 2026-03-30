import {apiClient} from "@/lib/api-client";
import {ScheduleResponse, WeekIdResponse} from "@/widgets/schedule";

export const scheduleService = {
  async getWeekId(date: string): Promise<WeekIdResponse[]> {
    const response = await apiClient.get<WeekIdResponse[]>(`/api/schedule/weeks/${date}`);
    return response.data;
  },
  async getSchedule(groupId: string, weekId: string): Promise<ScheduleResponse[]> {
    const response = await apiClient.get<ScheduleResponse[]>(`/api/schedule/lessons/${groupId}?week_id=${weekId}`);
    return response.data;
  },
  async getTeacherSchedule(name: string, weekId: string): Promise<ScheduleResponse[]> {
    const response = await apiClient.get<ScheduleResponse[]>(`/api/schedule/teacher/${name}?week_id=${weekId}`);
    return response.data;
  }

};

