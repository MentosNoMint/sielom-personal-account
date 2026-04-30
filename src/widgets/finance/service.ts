import { apiClient } from "@/lib/api-client";
import { PaystubRequest } from "./types";

export const financeService = {
  async getPaystub(data: PaystubRequest): Promise<Blob> {
    const response = await apiClient.post<Blob>(
      `/api/finance/paystub`,
      data,
      {
        responseType: "blob",
      }
    );
    return response.data;
  },
};
