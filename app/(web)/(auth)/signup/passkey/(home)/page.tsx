import { FlexCol } from "@/components/shared/section";
import { HeadingTwo } from "@/components/shared/typography";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import Link from "next/link";
import { SignupEmailPasskey } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Passkey</HeadingTwo>
        <Link href={WebRoutes?.auth?.signup?.home}>
          Alternate ways to Register? Go Back
        </Link>
      </FlexCol>

      <SignupEmailPasskey />
    </FlexCol>
  );
}
