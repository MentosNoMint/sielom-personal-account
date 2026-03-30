import { apiClient } from "@/lib/api-client";
import { CreateTvMessage, TvMessage } from "@/widgets/tv";

export const tvService = {
  async sendMessage(data: CreateTvMessage): Promise<TvMessage> {
    const response = await apiClient.post<TvMessage>(
      "/api/tv/send-message",
      data,
    );
    return response.data;
  },
};
