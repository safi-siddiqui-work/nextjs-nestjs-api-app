"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signupEmailPasskeyAction } from "./actions";
import {
  signupEmailPasskeySchema,
  SignupEmailPasskeySchemaType,
} from "./schema";

export const SignupEmailPasskey = () => {
  const router = useRouter();
  const form = useAppForm({
    defaultValues: {
      email: "",
    } as SignupEmailPasskeySchemaType,
    validators: {
      onSubmit: signupEmailPasskeySchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("email", value?.email);

      const formRes = await formAction(
        form,
        signupEmailPasskeyAction(formData),
      );

      if (formRes?.success) {
        shadcnToast({ title: "Check your email." });
        return router?.push(WebRoutes?.auth?.signup?.passkey?.verify);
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

        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Sign Up</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
