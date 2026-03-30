import {
  PeriodsResponse,
  PerformanceResponse,
  CreditBookResponse,
} from "@/widgets/grade";
import { apiClient } from "@/lib/api-client";

export const gradeService = {
  async getPeriods(userId: string): Promise<PeriodsResponse> {
    const response = await apiClient.get<PeriodsResponse>(
      `/api/grade/periods/${userId}`,
    );
    return response.data;
  },
  async getPerformance(
    period: string,
    userId: string,
  ): Promise<PerformanceResponse> {
    const response = await apiClient.get<PerformanceResponse>(
      `/api/grade/assessment/${period}/${userId}`,
    );
    return response.data;
  },
  async getCreditBook(
    period: string,
    userId: string,
  ): Promise<CreditBookResponse> {
    const response = await apiClient.get<CreditBookResponse>(
      `/api/grade/gradebook/${period}/${userId}`,
    );
    return response.data;
  },
};
