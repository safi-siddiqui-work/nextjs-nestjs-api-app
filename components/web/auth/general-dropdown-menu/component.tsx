"use client";

import ModeToggleSwitch from "@/components/core/mode-toggle-switch";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { useUserStore } from "@/lib/zustand/user-store";
import { BadgeCheckIcon, BellIcon, CreditCardIcon } from "lucide-react";
import Link from "next/link";
import { Signout } from "../sign-out/component";

export function GeneralDropdownMenu() {
  const { user } = useUserStore();

  return (
    <DropdownMenu>
      <DropdownMenuTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <Avatar>
              <AvatarImage
                // src="https://github.com/shadcn.png"
                alt="shadcn"
              />
              <AvatarFallback>SF</AvatarFallback>
            </Avatar>
          </Button>
        }
      />

      <DropdownMenuContent align="end">
        <DropdownMenuGroup>
          <DropdownMenuLabel>{user?.name}</DropdownMenuLabel>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <DropdownMenuGroup>
          <DropdownMenuItem
            render={
              <Link href={WebRoutes?.account?.home}>
                <BadgeCheckIcon />
                Account
              </Link>
            }
          ></DropdownMenuItem>
          <DropdownMenuItem>
            <CreditCardIcon />
            Billing
          </DropdownMenuItem>
          <DropdownMenuItem>
            <BellIcon />
            Notifications
          </DropdownMenuItem>
        </DropdownMenuGroup>

        <DropdownMenuSeparator />

        <ModeToggleSwitch />

        <DropdownMenuSeparator />

        <Signout />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
