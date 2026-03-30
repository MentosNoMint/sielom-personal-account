import { useState } from "react";
import { CreateTvMessage } from "@/widgets/tv/types";
import { tvService } from "@/widgets/tv/service";

export const useSendMessages = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  const trigger = async (data: CreateTvMessage) => {
    setIsLoading(true);
    setStatus("idle");
    setError(null);
    try {
      await new Promise((resolve) => setTimeout(resolve, 1200));

      const response = await tvService.sendMessage(data);
      setStatus("success");
      return { success: true, data: response };
    } catch (error) {
      const err = error as Error;
      setStatus("error");
      setError(err?.message || "Error");
      return { success: false, error: err };
    } finally {
      setIsLoading(false);
    }
  };

  return { trigger, isLoading, status, setStatus, error };
};
