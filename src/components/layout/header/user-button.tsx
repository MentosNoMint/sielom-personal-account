"use client";

import { useState } from "react";
import { BottomSheet } from "@/components/ui/common/bottom-sheet";
import { UserIcon } from "@heroicons/react/24/outline";
import { useAuthStore } from "@/features/auth/auth.store";
import axios from "axios";
import { useRouter } from "next/navigation";

export const UserButton = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, status, logout } = useAuthStore();
  const router = useRouter();

  const handleLogout = async () => {
    try {
      await axios.post("/api/auth/logout");
      logout();
      router.push("/login");
    } catch (error) {
      console.error("Logout failed:", error);
      logout();
      router.push("/login");
    }
  };

  return (
    <>
      <BottomSheet
        isOpen={isOpen}
        render={() => (
          <div className="flex w-full flex-col items-center">
            <div className="bg-custom-gray mt-3 w-full rounded-[2.25rem] p-4.5">
              <p className="text-base leading-5.5 font-medium text-black ml-0.5">
                Данные аккаунта
              </p>
              <div className="flex flex-col gap-2">
                <div className="ext-[0.938rem] mt-3 flex h-18 w-full items-center justify-center rounded-3xl bg-white font-medium duration-300">
                  <p>{user?.fullName}</p>
                </div>
              </div>
            </div>
            <div className="-mt-1 w-full">
              <div className="bg-custom-gray my-3 w-full rounded-[2.25rem] p-4.5">
                <p className="text-base leading-5.5 font-medium text-black ml-0.5">
                  Выбрать действие
                </p>
                <div
                  className="mt-3 flex h-18 w-full cursor-pointer items-center justify-center rounded-3xl bg-white transition-shadow font-medium hover:bg-custom-yellow duration-300"
                  onClick={handleLogout}
                >
                  Выйти
                </div>
              </div>
            </div>
          </div>
        )}
        onClose={() => setIsOpen(false)}
        height={status === "loading" ? 420 : 345}
      />
      <button
        type="button"
        className="hover:bg-custom-yellow flex h-full w-16 shrink-0 cursor-pointer items-center justify-center rounded-3xl bg-white duration-300"
        onClick={() => setIsOpen(!isOpen)}
      >
        <UserIcon
          strokeWidth={1.7}
          className="h-4.5 w-4.5 opacity-80"
        />
      </button>
    </>
  );
};
