import { FlexCol } from "@/components/shared/section";
import { ShadcnButtonLink } from "@/components/shared/shadcn";
import { HeadingTwo } from "@/components/shared/typography";
import { SigninSocialOauth } from "@/components/web/auth/signin-social-oauth/component";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { KeyRoundIcon, MailIcon, SmartphoneIcon } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Sign Up</HeadingTwo>
        <Link href={WebRoutes?.auth?.signin?.home}>
          Already have an account? Sign In
        </Link>
      </FlexCol>

      <FlexCol className="gap-2">
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signup?.email?.home,
          }}
        >
          <MailIcon />
          Continue using email
        </ShadcnButtonLink>
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signup?.passkey?.home,
          }}
        >
          <KeyRoundIcon />
          Continue using passkey
        </ShadcnButtonLink>
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signup?.home,
          }}
        >
          <SmartphoneIcon />
          Continue using phone
        </ShadcnButtonLink>
      </FlexCol>

      <SigninSocialOauth />
    </FlexCol>
  );
}
