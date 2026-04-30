import { WidgetConfig } from "@/types/widget.types";
import { SubjectCard } from "@/components/ui/cards/subject-card";
import { BottomSheet } from "@/components/ui/common/bottom-sheet";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { useSubjectList } from "./hooks/use-subject-list";
import { GradeList } from "./grade-list";
import { PerformanceResponse, CreditBookResponse } from "@/widgets/grade/types";
import { useAuthStore } from "@/features/auth/auth.store";

const SubjectListWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const searchParams = useSearchParams();
  const user = useAuthStore((s) => s.user);

  const period = searchParams.get("period") || "0";
  const mode = searchParams.get("mode") || "current";
  const userId = user?.userId || "";

  const { subjects, isLoading } = useSubjectList(userId, period, mode);

  const [selectedSubject, setSelectedSubject] = useState<
    PerformanceResponse["data"][0] | null
  >(null);

  if (isLoading) {
    return (
      <div className="mt-6 flex w-full flex-col items-center gap-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/assets/gifs/loading.gif"
          className="w-12 opacity-90"
          width={48}
          height={48}
          alt="icon"
        />
        <span className="font-medium text-gray-400">Загрузка...</span>
      </div>
    );
  }

  if (mode === "current") {
    const currentSubjects = subjects as PerformanceResponse["data"];
    return (
      <div className="flex flex-col gap-2">
        {currentSubjects?.map((subject, i) => (
          <SubjectCard
            key={`subject-${i}`}
            title={subject["Дисциплина"]}
            score={`Оценка ${subject["СреднийБалл"] === 0 ? "Н" : subject["СреднийБалл"]} (общая)`}
            hours={`${(subject["Оценка"]?.length || 0) * 2} ч.`}
            onClick={() => {
              setSelectedSubject(subject);
              setIsOpen(true);
            }}
          />
        ))}
        <BottomSheet
          isOpen={isOpen}
          onClose={() => {
            setIsOpen(false);
          }}
          render={() =>
            selectedSubject ? (
              <GradeList grades={selectedSubject["Оценка"]} />
            ) : null
          }
        />
      </div>
    );
  }

  if (mode === "gradeBook") {
    const gradeBookSubjects = subjects as CreditBookResponse["data"];
    return (
      <div className="flex flex-col gap-2">
        {gradeBookSubjects?.map((subject, i) => (
          <SubjectCard
            key={`subject-${i}`}
            title={subject["Дисциплина"]}
            score={`Оценка ${subject["Оценка"]}`}
            course={`${subject["Зачтено"] ? "Зачтено ✅" : "Не зачтено ❌"}`}
            hours={
              subject["Дата"]
                ? new Date(subject["Дата"]).toLocaleDateString("ru-RU")
                : "Нет даты"
            }
          />
        ))}
      </div>
    );
  }
  return <></>;
};

export const SubjectListWidgetConfig: WidgetConfig = {
  id: "subject-list",
  component: SubjectListWidget,
};
