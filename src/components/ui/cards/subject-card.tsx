import {InfoCard} from "@/components/ui/cards/info-card";
import {SubjectCardProps} from "@/components/ui/cards/types";

export const SubjectCard = ({title, score, course, semester, hours, onClick}: SubjectCardProps) => {
  return (
    <InfoCard
      title={title}
      subtitle={hours}
      classname="cursor-pointer"
      badges={[
        {name: score, classname: "bg-custom-yellow"},
        ...(course ? [{name: course}] : []),
        ...(semester ? [{name: semester}] : []),
      ]}
      onClick={onClick}
    />
  );
};