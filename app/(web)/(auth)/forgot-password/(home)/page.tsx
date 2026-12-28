import { FlexCol } from "@/components/shared/section";
import { HeadingTwo } from "@/components/shared/typography";
import { WebRoutes } from "@/lib/constants/routes/web-routes";
import Link from "next/link";
import { ForgotPasswordEmail } from "./_private/component";

export default function Page() {
  return (
    <FlexCol className="gap-6">
      <FlexCol className="">
        <HeadingTwo>Forgot Password</HeadingTwo>
        <Link href={WebRoutes?.auth?.signin?.home}>
          Already know your credentials? Sign In
        </Link>
      </FlexCol>

      <ForgotPasswordEmail />
    </FlexCol>
  );
}
