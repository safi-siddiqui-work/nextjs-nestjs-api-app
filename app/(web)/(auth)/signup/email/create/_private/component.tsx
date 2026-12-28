"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { LogInIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import { signupEmailCreateAction } from "./actions";
import { signupEmailCreateSchema, SignupEmailCreateSchemaType } from "./schema";

export const SignupEmailCreate = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    defaultValues: {
      name: "",
      password: "",
      username: "",
    } as SignupEmailCreateSchemaType,
    validators: {
      onSubmit: signupEmailCreateSchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("name", value?.name);
      formData.append("password", value?.password);
      formData.append("username", value?.username);

      const formRes = await formAction(form, signupEmailCreateAction(formData));

      if (formRes?.success) {
        userStore?.setUser(formRes?.data?.user);
        shadcnToast({ title: "User Created." });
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
        <form.AppField name="name">
          {(field) => (
            <field.TextField
              label="Name"
              placeholder="Safi Siddiqui"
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

        <form.AppField name="password">
          {(field) => (
            <field.TextField
              label="Password (Optional)"
              placeholder="********"
              type="password"
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton icon={LogInIcon}>Create</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
