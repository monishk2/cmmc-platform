import { currentUser } from "@clerk/nextjs/server";
import { isClerkConfigured, getMockAuth } from "@/lib/clerk/mock";

export default async function DashboardPage() {
  let email: string;

  if (isClerkConfigured()) {
    const user = await currentUser();
    email = user?.emailAddresses?.[0]?.emailAddress ?? "Unknown";
  } else {
    const mockUser = getMockAuth();
    email = mockUser.email;
  }

  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-bold">Welcome to your dashboard</h1>
      <p className="text-muted-foreground">Signed in as: {email}</p>
    </div>
  );
}
