"use client";

import { useState } from "react";
import { bottomBarLinks } from "@/components/layout/bottom-navigation/constants";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/dist/client/components/navigation";
import { useRole } from "@/features/role/role-provider";

export const BottomNavigation = () => {
  const pathname = usePathname();
  const { canAccessRoute } = useRole();

  const visibleLinks = bottomBarLinks.filter((link) =>
    canAccessRoute(link.src),
  );

  const [currentLink, setCurrentLink] = useState(() => {
    const activeLink = visibleLinks.find((link) => link.src === pathname);
    return activeLink ? activeLink.id : 0;
  });

  return (
    <div className="fixed bottom-5 left-1/2 z-50 flex -translate-x-1/2 items-center rounded-full bg-black/75 px-2 py-2">
      {visibleLinks.map((link) => (
        <Link
          href={link.src}
          className={cn(
            "flex w-24 cursor-pointer flex-col items-center rounded-full py-3 transition-colors duration-500 ease-in-out",
            currentLink === link.id && "bg-white",
          )}
          key={link.id}
          onClick={() => setCurrentLink(link.id)}
        >
          <Image
            width={18}
            height={18}
            src={link.imgSrc}
            alt="icon"
            className={cn("h-4.5 w-4.5", currentLink === link.id && "invert")}
          />
          <p
            className={cn(
              "text-[0.625rem] font-normal",
              currentLink === link.id ? "text-black" : "text-white",
            )}
          >
            {link.name}
          </p>
        </Link>
      ))}
    </div>
  );
};
