import { FlexCol } from "@/components/shared/section";
import { HeadingTwo, Paragraph } from "@/components/shared/typography";
import { SigninSocialOauth } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Social Sign In</HeadingTwo>
        <Paragraph>Oauths are secure and quick.</Paragraph>
      </FlexCol>

      <SigninSocialOauth />
    </FlexCol>
  );
}
