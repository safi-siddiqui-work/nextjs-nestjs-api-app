"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { forgotPasswordUpdateAction } from "./actions";
import {
  forgotPasswordUpdateSchema,
  forgotPasswordUpdateSchemaType,
} from "./schema";

export const ForgotPasswordUpdatePassword = () => {
  const router = useRouter();
  const form = useAppForm({
    defaultValues: {
      password: "",
      confirmPassword: "",
    } as forgotPasswordUpdateSchemaType,
    validators: {
      onSubmit: forgotPasswordUpdateSchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("password", value?.password);
      formData.append("confirmPassword", value?.confirmPassword);

      const formRes = await formAction(
        form,
        forgotPasswordUpdateAction(formData),
      );

      if (formRes?.success) {
        shadcnToast({ title: "Password Updated." });
        return router?.push(WebRoutes?.auth?.signin?.home);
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
        <form.AppField name="password">
          {(field) => (
            <field.TextField
              label="Password"
              placeholder="********"
              type="password"
            />
          )}
        </form.AppField>

        <form.AppField name="confirmPassword">
          {(field) => (
            <field.TextField
              label="Confirm Password"
              placeholder="********"
              type="password"
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Update</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
