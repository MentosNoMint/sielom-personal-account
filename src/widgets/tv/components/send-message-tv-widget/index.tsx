import Image from "next/image";
import { Card } from "@/components/ui/cards";
import { useState, type SubmitEvent } from "react";
import { BottomSheet } from "@/components/ui/common/bottom-sheet";
import { Confirm } from "@/components/ui/common/confirm";
import { cn } from "@/lib/utils";
import { useSendMessages } from "./hooks/use-send-messages";

const SendMessageTvWidget = () => {
  const [isOpen, setIsOpen] = useState(false)
  const [message, setMessage] = useState("");
  const [showInputError, setShowInputError] = useState(false);
  const { trigger, isLoading, status, setStatus } = useSendMessages();

  const handleSubmit = (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!message.trim()) {
      setShowInputError(true);
      setTimeout(() => setShowInputError(false), 2000);
      return;
    }
    setShowInputError(false);
    setIsOpen(true);
  };

  const handleConfirm = async () => {
    await trigger({
      message,
      author: "user",
      group: "user",
    });

    setTimeout(() => {
      setIsOpen(false);

      setTimeout(() => {
        setMessage("");
        setStatus("idle");
      }, 500);
    }, 1200);
  };

  return (
    <>
      <BottomSheet
        isOpen={isOpen}
        render={() => (
          <Confirm
            title="Обратите внимание это не анонимно 😁"
            buttonText="Отправить"
            status={status}
            isLoading={isLoading}
            onConfirm={handleConfirm}
          />
        )}
        onClose={() => setIsOpen(false)}
        height={isLoading ? 264 : 200}
      />
      <Card classname="bg-custom-gray">
        <p className="text-base font-medium text-black">
          Сообщение на ТВ в холле
        </p>
        <form
          className="mt-3 flex w-full gap-2"
          onSubmit={handleSubmit}
        >
          <label className="w-full">
            <input
              value={message}
              onChange={(e) => {
                setMessage(e.target.value);
                setShowInputError(false);
              }}
              placeholder="Введите сообщение"
              className={cn(
                "h-18 w-full rounded-3xl font-medium bg-white px-4 transition-shadow duration-300 outline-none",
                showInputError &&
                  "ring-offset-custom-gray ring-2 ring-red-500 ring-offset-2",
              )}
            />
          </label>
          <button className="bg-custom-yellow flex w-full max-w-26.5 cursor-pointer items-center justify-center rounded-3xl">
            <Image
              src="/assets/images/airplane.svg"
              width={22}
              height={22}
              className="h-5.5 w-5.5"
              alt="icon"
            />
          </button>
        </form>
      </Card>
    </>
  );
};

export const SendMessageTvWidgetConfig = {
  id: "send-message-tv",
  component: SendMessageTvWidget,
};
