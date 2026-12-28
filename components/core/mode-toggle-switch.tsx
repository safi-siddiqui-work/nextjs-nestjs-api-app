"use client";

import useAppTheme from "@/hooks/general/use-app-theme";
import { MoonIcon, SunIcon } from "lucide-react";
import { FlexRow } from "../shared/section";
import { DropdownMenuItem } from "../ui/dropdown-menu";
import { Switch } from "../ui/switch";

export default function ModeToggleSwitch() {
  const { setAppTheme, theme } = useAppTheme();

  return (
    <DropdownMenuItem
      closeOnClick={false}
      onClick={() =>
        theme == "dark" ? setAppTheme("light") : setAppTheme("dark")
      }
    >
      <FlexRow className="flex-1 gap-1.5">
        {theme == "dark" ? <MoonIcon /> : <SunIcon />}
        Mode
      </FlexRow>

      <Switch
        size="sm"
        checked={theme == "dark"}
        className=""
      />
    </DropdownMenuItem>
  );
}
