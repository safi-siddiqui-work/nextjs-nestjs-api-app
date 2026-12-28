import { FlexCol } from "@/components/shared/section";
import { UserCreateTopSection } from "@/components/web/auth/top-sections";
import { SignupEmailCreate } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <UserCreateTopSection />
      <SignupEmailCreate />
    </FlexCol>
  );
}
