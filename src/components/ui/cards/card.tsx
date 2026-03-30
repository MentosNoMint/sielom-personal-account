import {cn} from '@/lib/utils';
import {CardProps} from "@/components/ui/cards/types";

export const Card = ({classname, children, onClick}: CardProps) => {
  return (
    <div
      onClick={onClick}
      className={cn(classname, 'w-full rounded-[2.25rem] px-5.5 py-5 bg-custom-gray')}>
      {children}
    </div>
  );
};
