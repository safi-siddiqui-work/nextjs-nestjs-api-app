"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signinSocialOauthAction } from "./actions";

export const SigninSocialOauth = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    onSubmit: async () => {
      const formRes = await formAction(form, signinSocialOauthAction());

      if (formRes?.success) {
        userStore?.setUser(formRes?.data?.user);
        shadcnToast({ title: "Signed In." });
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
      <FieldGroup>
        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Proceed</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
