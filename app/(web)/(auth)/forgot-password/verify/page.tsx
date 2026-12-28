import { FlexCol } from "@/components/shared/section";
import { OtpCodeTopSection } from "@/components/web/auth/top-sections";
import { ForgotPasswordEmailVerify } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <OtpCodeTopSection />
      <ForgotPasswordEmailVerify />
    </FlexCol>
  );
}
