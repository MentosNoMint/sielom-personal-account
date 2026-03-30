import { useState } from "react";
import { CheckIcon } from "@heroicons/react/24/solid";
import { cn } from "@/lib/utils";
import { Loader } from "@/components/ui/common/loader";

type ConfirmProps = {
  status?: "idle" | "success" | "error" | "loading" | string;
  isLoading?: boolean;
  onConfirm: () => void;
  title?: string;
  buttonText?: string;
}

export const Confirm = ({
  status = "idle",
  isLoading = false,
  onConfirm,
  title,
  buttonText,
}: ConfirmProps) => {
  const [isAgreed, setIsAgreed] = useState(false);
  const [showError, setShowError] = useState(false);
  const [prevStatus, setPrevStatus] = useState(status);

  if (status !== prevStatus) {
    setPrevStatus(status);
    if (status === "idle") {
      setIsAgreed(false);
      setShowError(false);
    }
  }

  const handleConfirmClick = () => {
    if (!isAgreed || isLoading || status !== "idle") {
      if (!isAgreed) {
        setShowError(true);
        setTimeout(() => setShowError(false), 2000);
      }
      return;
    }
    onConfirm();
  };
  return (
    <div className="flex w-full flex-col items-center">
      <div className="bg-custom-gray my-3 w-full rounded-[2.25rem] px-5.5 py-5">
        <p className="text-base leading-5.5 font-medium text-black">{title}</p>
        <div className="flex items-center gap-2">
          <div
            className={cn(
              "mt-3 flex h-18 w-30 cursor-pointer items-center justify-center rounded-3xl transition-shadow duration-300",
              isAgreed ? "bg-custom-yellow" : "bg-white",
              showError &&
                !isAgreed &&
                "ring-offset-custom-gray ring-2 ring-red-500 ring-offset-2",
            )}
            onClick={() => {
              setIsAgreed(!isAgreed);
              setShowError(false);
            }}
          >
            <CheckIcon
              className={cn(
                "h-5 w-5 duration-300",
                isAgreed ? "text-black" : "text-black/40",
              )}
            />
          </div>
          <div
            className={cn(
              "mt-3 flex h-18 w-full items-center justify-center rounded-3xl font-medium duration-300",
              status === "idle" &&
                isAgreed &&
                "hover:bg-custom-yellow cursor-pointer bg-white text-black",
              (isLoading ||
                status === "loading" ||
                (status === "idle" && !isAgreed)) &&
                "bg-white text-black/40 opacity-90",
              status === "success" && "bg-green-400",
              status === "error" && "bg-red-400",
              (isLoading || status !== "idle" || !isAgreed) &&
                "cursor-not-allowed",
            )}
            onClick={
              isLoading || status !== "idle" ? undefined : handleConfirmClick
            }
          >
            {buttonText}
          </div>
        </div>
      </div>
      {isLoading && (
        <Loader
          className="mt-3"
          color="#F3D45E"
          size={40}
        />
      )}
    </div>
  );
};
