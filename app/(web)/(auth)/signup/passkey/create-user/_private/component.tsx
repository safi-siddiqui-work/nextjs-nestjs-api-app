"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signupEmailPasskeyCreateUserAction } from "./actions";
import {
  signupEmailPasskeyCreateUserSchema,
  SignupEmailPasskeyCreateUserSchemaType,
} from "./schema";

export const SignupEmailPasskeyCreateUser = () => {
  const router = useRouter();
  const form = useAppForm({
    defaultValues: {
      name: "",
      username: "",
    } as SignupEmailPasskeyCreateUserSchemaType,
    validators: {
      onSubmit: signupEmailPasskeyCreateUserSchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("name", value?.name);
      formData.append("username", value?.username);

      const formRes = await formAction(
        form,
        signupEmailPasskeyCreateUserAction(formData),
      );

      if (formRes?.success) {
        shadcnToast({ title: "Proceed to create passkey." });
        return router?.push(WebRoutes?.auth?.signup?.passkey?.createPasskey);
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
        <form.AppField name="name">
          {(field) => (
            <field.TextField
              label="Name"
              placeholder="Safi Work"
            />
          )}
        </form.AppField>
        <form.AppField name="username">
          {(field) => (
            <field.TextField
              label="Username"
              placeholder="safi-work"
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
