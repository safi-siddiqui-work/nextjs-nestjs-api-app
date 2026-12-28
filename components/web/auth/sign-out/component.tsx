"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { LogOutIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signoutAction } from "./actions";

export const Signout = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    onSubmit: async () => {
      return;

      const formRes = await formAction(form, signoutAction());

      if (formRes?.success) {
        userStore?.setUser(undefined);
        shadcnToast({ title: "Signed Out." });
        return router?.push(WebRoutes?.home);
      }
      shadcnToast({ title: formRes?.error?.message, type: "error" });
    },
  });

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(e) => {
        e.preventDefault();
        form?.handleSubmit();
      }}
    >
      <form.AppForm>
        <form.SubmitButton
          size={"sm"}
          icon={LogOutIcon}
          variant={"ghost"}
          className="justify-start gap-1.5 px-2"
        >
          Sign Out
        </form.SubmitButton>
      </form.AppForm>
    </form>
  );
};
