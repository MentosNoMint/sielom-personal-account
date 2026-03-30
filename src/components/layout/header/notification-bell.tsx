"use client";

import { useState } from "react";
import { BottomSheet } from "@/components/ui/common/bottom-sheet";
import Image from "next/image";

export const NotificationBell = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <BottomSheet
        isOpen={isOpen}
        render={() => (
          <div className="flex h-full w-full items-center justify-center">
            <span className="text-base font-medium text-black">
              Уведомления отсутствуют
            </span>
          </div>
        )}
        onClose={() => setIsOpen(false)}
      />
      <button
        type="button"
        className="hover:bg-custom-yellow flex h-full w-16 shrink-0 cursor-pointer items-center justify-center rounded-3xl bg-white duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Image
          src="/assets/images/bell.svg"
          width={16}
          height={16}
          className="h-4 w-4 opacity-80"
          alt="icon"
        />
      </button>
    </>
  );
};
