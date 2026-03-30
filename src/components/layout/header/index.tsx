import { Search } from "@/components/layout/header/search";
import { NotificationBell } from "@/components/layout/header/notification-bell";
import { UserButton } from "@/components/layout/header/user-button";

export const Header = () => {
  return (
    <header className="mb-2 flex w-full flex-col">
      <div className="bg-custom-gray w-full rounded-b-[2.25rem] px-3.5 py-3.5">
        <div className="flex h-16 w-full gap-2">
          <UserButton />
          <Search />
          <NotificationBell />
        </div>
      </div>
    </header>
  );
};
