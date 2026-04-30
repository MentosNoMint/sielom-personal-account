import { useMutation } from "@tanstack/react-query";
import { financeService } from "../service";
import { PaystubRequest } from "../types";

export const usePaystub = () => {
  return useMutation({
    mutationFn: (data: PaystubRequest) => financeService.getPaystub(data),
    onSuccess: (blob) => {
      const url = window.URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.setAttribute("download", `paystub-${new Date().toISOString().split("T")[0]}.pdf`);
      document.body.appendChild(link);
      link.click();

      link.remove();
      window.URL.revokeObjectURL(url);
    },
    onError: (error) => {
      console.error("Ошибка при скачивании PDF расчетного листа:", error);
    },
  });
};
