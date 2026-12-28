"use client";

import { FlexCol } from "@/components/shared/section";
import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { LogInIcon } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { signinEmailPasswordAction } from "./actions";
import {
  signinEmailPasswordSchema,
  SigninEmailPasswordSchemaType,
} from "./schema";

export const SigninEmailPassword = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    defaultValues: {
      email: "",
      password: "",
    } as SigninEmailPasswordSchemaType,
    validators: {
      onSubmit: signinEmailPasswordSchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("email", value?.email);
      formData.append("password", value?.password);

      const formRes = await formAction(
        form,
        signinEmailPasswordAction(formData),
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
        <form.AppField name="email">
          {(field) => (
            <field.TextField
              label="Email"
              placeholder="safi-work@gmail.com"
            />
          )}
        </form.AppField>

        <FlexCol className="gap-1">
          <form.AppField name="password">
            {(field) => (
              <field.TextField
                label="Password"
                placeholder="********"
                type="password"
              />
            )}
          </form.AppField>
          <Link
            href={WebRoutes?.auth?.forgotPassword?.home}
            className="self-end"
          >
            Forgot Password?
          </Link>
        </FlexCol>

        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Sign In</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
