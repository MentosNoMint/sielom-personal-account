"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/cards";
import { DatePicker } from "@/components/ui/common/date-picker";
import { cn } from "@/lib/utils";

export default function PaystubAdminPage() {
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ text: string; type: "success" | "error" } | null>(null);

  useEffect(() => {
    fetch("/api/finance/paystub/config")
      .then((res) => res.json())
      .then((data) => {
        setStartDate(data.startDate);
        setEndDate(data.endDate);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const handleSave = async () => {
    setSaving(true);
    setMessage(null);
    try {
      await fetch("/api/finance/paystub/config", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ startDate, endDate }),
      });
      setMessage({ text: "Диапазон успешно сохранен", type: "success" });
    } catch {
      setMessage({ text: "Ошибка при сохранении", type: "error" });
    } finally {
      setSaving(false);
      setTimeout(() => setMessage(null), 3000);
    }
  };

  if (loading) return null;

  return (
    <div className="flex h-screen w-full flex-col items-center justify-center bg-transparent p-6">
      <div className="w-full max-w-md">
        <Card classname="bg-custom-gray flex flex-col gap-6">
          <div>
            <h1 className="text-xl font-semibold text-black">Настройки расчетных листов</h1>
            <p className="mt-1 text-sm font-medium text-black/50">
              Выберите видимый диапазон месяцев
            </p>
          </div>

          {message && (
            <div
              className={cn(
                "rounded-2xl px-4 py-3 text-sm font-semibold",
                message.type === "success" ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"
              )}
            >
              {message.text}
            </div>
          )}

          <div className="flex flex-col gap-4">
            <DatePicker
              defaultPlaceholder="Не раньше"
              value={startDate}
              onChange={setStartDate}
            />
            <DatePicker
              defaultPlaceholder="Не позже"
              value={endDate}
              onChange={setEndDate}
              minDate={startDate}
            />
          </div>

          <button
            onClick={handleSave}
            disabled={saving || !startDate || !endDate}
            className={cn(
              "bg-custom-yellow flex h-18 w-full cursor-pointer items-center justify-center rounded-3xl font-medium transition-transform active:scale-[0.98]",
              (saving || !startDate || !endDate) && "pointer-events-none opacity-70"
            )}
          >
            {saving ? "Сохранение..." : "Сохранить"}
          </button>
        </Card>
      </div>
    </div>
  );
}
