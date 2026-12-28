import { FlexCol } from "@/components/shared/section";
import { HeadingTwo, Paragraph } from "@/components/shared/typography";
import { SignupEmailPasskeyCreatePasskey } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Create Passkey</HeadingTwo>
        <Paragraph>Create secure passkeys</Paragraph>
      </FlexCol>

      <SignupEmailPasskeyCreatePasskey />
    </FlexCol>
  );
}
