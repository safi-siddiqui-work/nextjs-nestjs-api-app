import { FlexCol } from "@/components/shared/section";
import { HeadingTwo } from "@/components/shared/typography";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import Link from "next/link";
import { SignupEmail } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Email</HeadingTwo>
        <Link href={WebRoutes?.auth?.signup?.home}>
          Alternate ways to Register? Go Back
        </Link>
      </FlexCol>

      <SignupEmail />
    </FlexCol>
  );
}
