import { cn } from "@/lib/utils";

type LoaderProps = {
  className?: string;
  size?: number | string;
  color?: string;
};

export const Loader = ({ className, size, color }: LoaderProps) => {
  return (
    <div
      className={cn("loader", className)}
      style={{
        ...(size ? { width: size } : {}),
        ...(color ? { borderColor: color } : {}),
      }}
    />
  );
};
