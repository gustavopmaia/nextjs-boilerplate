import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";

export default function DashboardPage() {
  return (
    <div className="flex flex-col gap-6">
      <PageHeader title="Dashboard" description="Welcome back." />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="text-sm font-medium text-muted-foreground">Welcome</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-sm">You&apos;re logged in. Start building.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
