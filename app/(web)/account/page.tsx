import { FlexCol, FlexRow } from "@/components/shared/section";
import { ShadcnButtonLink } from "@/components/shared/shadcn";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { WebRoutes } from "@/lib/constants/routes/web-routes";

export default function Page() {
  return (
    <FlexCol className="p-4">
      <Card>
        <CardHeader>
          <CardTitle>Security</CardTitle>
          <CardDescription>Account security</CardDescription>
        </CardHeader>

        <CardContent>
          <FlexRow className="gap-2">
            <ShadcnButtonLink
              linkProps={{
                href: WebRoutes?.account?.home,
              }}
            >
              Add Passkey
            </ShadcnButtonLink>
            <ShadcnButtonLink
              linkProps={{
                href: WebRoutes?.account?.home,
              }}
            >
              Add MFA
            </ShadcnButtonLink>
          </FlexRow>
        </CardContent>
      </Card>
    </FlexCol>
  );
}
