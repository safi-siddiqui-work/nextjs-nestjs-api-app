import { FlexCol } from "@/components/shared/section";
import { OtpCodeTopSection } from "@/components/web/auth/top-sections";
import { SigninEmailPasswordlessVerify } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <OtpCodeTopSection />
      <SigninEmailPasswordlessVerify />
    </FlexCol>
  );
}
