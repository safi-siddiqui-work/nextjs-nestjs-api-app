"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signinEmailPasswordlessVerifyAction } from "./actions";
import {
  signinEmailPasswordlessVerifySchema,
  SigninEmailPasswordlessVerifySchemaType,
} from "./schema";

export const SigninEmailPasswordlessVerify = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    defaultValues: {
      code: "",
    } as SigninEmailPasswordlessVerifySchemaType,
    validators: {
      onSubmit: signinEmailPasswordlessVerifySchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("code", value?.code);

      const formRes = await formAction(
        form,
        signinEmailPasswordlessVerifyAction(formData),
      );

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
        <form.AppField name="code">
          {(field) => (
            <field.OtpField
              label="Code"
              maxLength={8}
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Sign In</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
