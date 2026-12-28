import { FlexCol } from "@/components/shared/section";
import { ShadcnButtonLink } from "@/components/shared/shadcn";
import { HeadingTwo } from "@/components/shared/typography";
import { SigninSocialOauth } from "@/components/web/auth/signin-social-oauth/component";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import { LockIcon, MailIcon } from "lucide-react";
import Link from "next/link";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Sign In</HeadingTwo>
        <Link href={WebRoutes?.auth?.signup?.home}>
          Create a new account? Sign Up
        </Link>
      </FlexCol>

      <FlexCol className="gap-2">
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signin?.email,
          }}
        >
          <MailIcon />
          Continue using email
        </ShadcnButtonLink>
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signin?.passwordless?.home,
          }}
        >
          <LockIcon />
          Continue using passwordless
        </ShadcnButtonLink>
        <ShadcnButtonLink
          linkProps={{
            href: WebRoutes?.auth?.signin?.passkey,
          }}
        >
          <LockIcon />
          Continue using passkey
        </ShadcnButtonLink>
      </FlexCol>

      <SigninSocialOauth />
    </FlexCol>
  );
}
