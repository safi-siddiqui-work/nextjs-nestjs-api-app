"use client";

import { shadcnToast } from "@/components/shared/shadcn";
import { FieldGroup } from "@/components/ui/field";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { formAction } from "@/lib/tanstack-form";
import { useAppForm } from "@/lib/tanstack-form/context";
import { useUserStore } from "@/lib/zustand/user-store";
import { startRegistration } from "@simplewebauthn/browser";
import { KeyRoundIcon } from "lucide-react";
import { useRouter } from "next/navigation";
import {
  signupEmailPasskeyCreatePasskeyGenerateRegisterOptionsAction,
  signupEmailPasskeyCreatePasskeyVerifyRegisterOptionsAction,
} from "./actions";

export const SignupEmailPasskeyCreatePasskey = () => {
  const router = useRouter();
  const userStore = useUserStore();
  const form = useAppForm({
    onSubmit: async () => {
      const formResA = await formAction(
        form,
        signupEmailPasskeyCreatePasskeyGenerateRegisterOptionsAction(),
      );

      if (
        !formResA?.success ||
        !formResA?.data?.passkey?.extraPublicKeyCredentialCreationOptions
      ) {
        return shadcnToast({
          title: formResA?.error?.message ?? "passkey options error",
          type: "error",
        });
      }

      shadcnToast({ title: "Passkey process begins." });

      try {
        const regResult = await startRegistration({
          optionsJSON:
            formResA?.data?.passkey?.extraPublicKeyCredentialCreationOptions,
        });

        const formData = new FormData();
        formData?.append(
          "extraRegistrationResponse",
          JSON.stringify(regResult),
        );

        const formResB = await formAction(
          form,
          signupEmailPasskeyCreatePasskeyVerifyRegisterOptionsAction(formData),
        );

        if (!formResB?.success) {
          return shadcnToast({
            title: formResB?.error?.message ?? "passkey verify error",
            type: "error",
          });
        }

        userStore?.setUser(formResB?.data?.user);
        shadcnToast({ title: "Passkey created." });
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
        <form.AppForm>
          <form.SubmitButton icon={KeyRoundIcon}>
            Create Passkey
          </form.SubmitButton>
        </form.AppForm>
      </FieldGroup>
    </form>
  );
};
