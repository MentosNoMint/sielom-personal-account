import { Switcher } from "@/components/ui/common/switcher";
import { useRouter, useSearchParams } from "next/navigation";

type SwitcherWidgetSettings = {
  title: string,
  options: { label: string; value: string }[];
};

const SwitcherWidget = ({
  settings,
}: {
  settings: SwitcherWidgetSettings;
}) => {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentMode = searchParams.get("mode") || settings.options[0].value;

  const handleModeChange = (value: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("mode", value);
    router.push(`?${params.toString()}`, { scroll: false });
  };

  return (
    <Switcher
      title={settings.title}
      options={settings.options}
      value={currentMode}
      onChange={handleModeChange}
    />
  );
};

export const SwitcherWidgetConfig = {
  id: "switcher",
  component: SwitcherWidget,
};
