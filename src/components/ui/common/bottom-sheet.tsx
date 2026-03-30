"use client";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useRef, type ReactNode } from "react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(useGSAP);

interface BottomSheetProps {
  isOpen: boolean;
  render: () => ReactNode;
  onClose?: () => void;
  height?: number | string;
}

export const BottomSheet = ({
  isOpen,
  render,
  onClose,
  height,
}: BottomSheetProps) => {
  const bg = useRef(null);
  const block = useRef(null);

  useGSAP(() => {
    if (isOpen) {
      gsap.to(bg.current, { duration: 0.3, opacity: 0.15 });
      gsap.to(block.current, { duration: 0.3, translateY: "0" });
    } else {
      gsap.to(bg.current, { duration: 0.3, opacity: 0 });
      gsap.to(block.current, {
        duration: 0.3,
        translateY: "100%",
      });
    }
  }, [isOpen]);

  return (
    <>
      <div
        className={cn(
          !isOpen && "pointer-events-none",
          "fixed top-1/2 left-1/2 z-40 h-screen w-full -translate-x-1/2 -translate-y-1/2 transform bg-black opacity-0",
        )}
        onClick={() => {
          if (onClose) onClose();
        }}
        ref={bg}
      />
      <div
        className={cn(
          "fixed inset-x-0 bottom-0 z-60 flex translate-y-full flex-col items-center overflow-hidden rounded-t-4xl bg-white px-3 py-3 transition-[height] duration-300 ease-in-out",
          !height && "h-80",
        )}
        style={height ? { height } : undefined}
        ref={block}
      >
        <div className="h-1.5 w-20 shrink-0 rounded-full bg-black/15" />
        {render()}
      </div>
    </>
  );
};
