import { PerformanceResponse } from "@/widgets/grade/types";

export const GradeList = ({
  grades,
}: {
  grades: PerformanceResponse["data"][0]["Оценка"];
}) => {
  if (!grades || grades.length === 0) {
    return (
      <div className="mt-4 flex w-full flex-col gap-2 overflow-y-auto">
        <p className="text-center text-sm text-gray-500 font-medium">Оценок пока нет</p>
      </div>
    );
  }

  return (
    <div className="mt-4 flex w-full flex-col gap-2 overflow-y-auto">
      {grades.map((grade, index) => {
        let icon = "❓";
        if (grade["Опоздание"]) {
          icon = "⏰";
        } else if (grade["Явка"]) {
          icon = "✅";
        } else {
          icon = "❌";
        }

        const dateString = grade["Дата"]
          ? new Date(grade["Дата"]).toLocaleDateString("ru-RU", {
              day: "numeric",
              month: "long",
            })
          : "Нет даты";

        let scoreText = "Без оценки";
        if (grade["Оценка"] && grade["Оценка"] !== "Н") {
          scoreText = `Оценка: ${grade["Оценка"]}`;
        } else if (grade["Оценка"] === "Н") {
          scoreText = "Неявка";
        }
        
        return (
          <div
            key={`grade-${index}`}
            className="bg-custom-gray flex h-18 w-full items-center rounded-full px-1 py-1"
          >
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white text-xl">
              {icon}
            </div>
            <div className="flex h-16 w-32 shrink-0 items-center justify-center rounded-full bg-white text-sm font-medium">
              {dateString}
            </div>
            <div
              className="flex h-16 w-full items-center justify-center rounded-full bg-white text-sm font-medium"
              style={{ color: grade["Цвет"] || "inherit" }}
            >
              {scoreText}
            </div>
          </div>
        );
      })}
    </div>
  );
};
