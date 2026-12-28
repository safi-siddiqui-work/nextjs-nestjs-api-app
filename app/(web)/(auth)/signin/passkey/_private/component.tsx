"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { startAuthentication } from "@simplewebauthn/browser";
import { KeyRoundIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  signinEmailPasskeyGenerateAuthenticateOptionsAction,
  signinEmailPasskeyVerifyAuthenticateOptionsAction,
} from "./actions";
import {
  signinEmailPasskeyOptionsSchema,
  SigninEmailPasskeyOptionsSchemaType,
} from "./schema";

export const SigninEmailPasskey = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    defaultValues: {
      extraUserEmail: "",
    } as SigninEmailPasskeyOptionsSchemaType,
    validators: {
      onSubmit: signinEmailPasskeyOptionsSchema,
    },
    onSubmit: async ({ value }) => {
      const formData = new FormData();
      formData.append("extraUserEmail", value?.extraUserEmail);

      const formResA = await formAction(
        form,
        signinEmailPasskeyGenerateAuthenticateOptionsAction(formData),
      );

      if (
        !formResA?.success ||
        !formResA?.data?.passkey?.extraPublicKeyCredentialRequestOptionsJSON
      ) {
        return shadcnToast({
          title: formResA?.error?.message ?? "passkey options error",
          type: "error",
        });
      }

      shadcnToast({ title: "Passkey process begins." });

      try {
        const authResult = await startAuthentication({
          optionsJSON:
            formResA?.data?.passkey?.extraPublicKeyCredentialRequestOptionsJSON,
        });

        formData?.append(
          "extraAuthenticationResponseJSON",
          JSON.stringify(authResult),
        );

        const formResB = await formAction(
          form,
          signinEmailPasskeyVerifyAuthenticateOptionsAction(formData),
        );

        if (!formResB?.success) {
          return shadcnToast({
            title: formResB?.error?.message ?? "passkey verify error",
            type: "error",
          });
        }

        userStore?.setUser(formResB?.data?.user);
        shadcnToast({ title: "Signed In." });
        return router?.push(WebRoutes?.home);
      } catch (error) {
        if (error instanceof Error) {
          return shadcnToast({ title: error?.message, type: "error" });
        }
      }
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
        <form.AppField name="extraUserEmail">
          {(field) => (
            <field.TextField
              label="Email"
              placeholder="safi-work@gmail.com"
            />
          )}
        </form.AppField>

        <form.AppForm>
          <form.SubmitButton icon={KeyRoundIcon}>Sign In</form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
