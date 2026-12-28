import { FlexCol } from "@/components/shared/section";
import { HeadingTwo, Paragraph } from "@/components/shared/typography";
import { ForgotPasswordUpdatePassword } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Update Password</HeadingTwo>
        <Paragraph>Enter secure credentials</Paragraph>
      </FlexCol>

      <ForgotPasswordUpdatePassword />
    </FlexCol>
  );
}
