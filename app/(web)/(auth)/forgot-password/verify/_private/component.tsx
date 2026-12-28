"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { forgotPasswordEmailVerifyAction } from "./actions";
import {
  forgotPasswordEmailVerifySchema,
  ForgotPasswordEmailVerifySchemaType,
} from "./schema";

export const ForgotPasswordEmailVerify = () => {
  const router = useRouter();
  const form = useAppForm({
    defaultValues: {
      code: "",
    } as ForgotPasswordEmailVerifySchemaType,
    validators: {
      onSubmit: forgotPasswordEmailVerifySchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("code", value?.code);

      const formRes = await formAction(
        form,
        forgotPasswordEmailVerifyAction(formData),
      );

      if (formRes?.success) {
        shadcnToast({ title: "Proceed to update." });
        return router?.push(WebRoutes?.auth?.forgotPassword?.update);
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
          <form.SubmitButton icon={LogInIcon}>Verify</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
