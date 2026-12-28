import { FlexCol } from "@/components/shared/section";
import { UserCreateTopSection } from "@/components/web/auth/top-sections";
import { SignupEmailPasskeyCreateUser } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <UserCreateTopSection />
      <SignupEmailPasskeyCreateUser />
    </FlexCol>
  );
}
