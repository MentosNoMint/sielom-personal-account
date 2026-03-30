import {InfoCard} from "@/components/ui/cards/info-card";
import {PairCardProps} from "@/components/ui/cards/types";

export const PairCard = ({name, teacher, time, cab}: PairCardProps) => {
  return (
    <InfoCard
      title={name}
      subtitle={teacher}
      badges={[
        {name: time},
        {name: cab},
      ]}
    />
  );
};

export default PairCard;