import { FlexCol } from "@/components/shared/section";
import { HeadingTwo, Paragraph } from "@/components/shared/typography";

export const OtpCodeTopSection = () => (
  <FlexCol className="">
    <HeadingTwo>Verify Otp</HeadingTwo>
    <Paragraph>Enter your one-time password</Paragraph>
  </FlexCol>
);

export const UserCreateTopSection = () => (
  <FlexCol className="">
    <HeadingTwo>Create User</HeadingTwo>
    <Paragraph>Enter your credentials</Paragraph>
  </FlexCol>
);
