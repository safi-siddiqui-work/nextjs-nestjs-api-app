import { FlexCol } from "@/components/shared/section";
import { ShadcnButtonLink } from "@/components/shared/shadcn";
import { BffRoutes } from "@/lib/constants/routes/bff-routes";
import { FaGoogle, FaMicrosoft } from "react-icons/fa";

export const SigninSocialOauth = () => {
  return (
    <FlexCol className="gap-2">
      <ShadcnButtonLink
        linkProps={{
          href: BffRoutes?.socialOauth?.google?.redirect,
          prefetch: false,
        }}
        buttonProps={{
          variant: "outline",
        }}
      >
        <FaGoogle />
        Continue using Google
      </ShadcnButtonLink>
      <ShadcnButtonLink
        linkProps={{
          href: BffRoutes?.socialOauth?.microsoft?.redirect,
          prefetch: false,
        }}
        buttonProps={{
          variant: "outline",
        }}
      >
        <FaMicrosoft />
        Continue using Microsoft
      </ShadcnButtonLink>
    </FlexCol>
  );
};
