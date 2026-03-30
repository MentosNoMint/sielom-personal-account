"use client";

import { ArrowLeftIcon } from "@heroicons/react/24/solid";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export default function LoginPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      gsap.fromTo(
        itemsRef.current,
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.1, ease: "power3.out" },
      );
    },
    { scope: containerRef },
  );

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 flex flex-col items-center justify-center bg-white px-4"
    >
      <div className="flex w-full max-w-md flex-col items-center">
        <div
          ref={(el) => {
            if (el) itemsRef.current[0] = el;
          }}
          className="bg-custom-gray mb-6 flex h-30 w-30 items-center justify-center rounded-[2.5rem]"
        >
          <p className="text-[3rem] opacity-80">🤒</p>
        </div>

        <div
          ref={(el) => {
            if (el) itemsRef.current[1] = el;
          }}
          className="mb-10 flex w-full flex-col items-center gap-2 px-4 text-center"
        >
          <h1 className="text-[1.35rem] font-semibold tracking-tight text-black">
            Вы не авторизованы
          </h1>
          <p className="text-[0.938rem] leading-tight font-medium text-black/50">
            Для доступа к расписанию и вашей успеваемости необходимо войти в
            аккаунт
          </p>
        </div>

        {/* Кнопки */}
        <div
          ref={(el) => {
            if (el) itemsRef.current[2] = el;
          }}
          className="flex w-full items-center justify-center gap-2"
        >
          <div
            onClick={() => {
              window.location.href = "https://sielom.ru";
            }}
            className="bg-custom-gray flex h-18 w-20 shrink-0 cursor-pointer items-center justify-center rounded-3xl transition-transform duration-300 hover:scale-[0.96] active:scale-95"
          >
            <ArrowLeftIcon
              className="h-5 w-5 text-black/80"
              strokeWidth={2.5}
            />
          </div>
          <div
            onClick={() => {
              window.location.href = "https://sielom.ru/login";
            }}
            className="bg-custom-yellow flex h-18 w-full cursor-pointer items-center justify-center rounded-3xl transition-transform duration-300 hover:scale-[0.98] active:scale-[0.97]"
          >
            <p className="text-[0.938rem] font-medium text-black">
              Авторизоваться
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
