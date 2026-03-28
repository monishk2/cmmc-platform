import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-8 p-8">
      <div className="text-center space-y-4 max-w-2xl">
        <h1 className="text-4xl font-bold tracking-tight">
          CMMC Compliance Platform
        </h1>
        <p className="text-xl text-muted-foreground">Coming Soon</p>
        <p className="text-muted-foreground">
          CMMC Level 2 compliance automation for defense manufacturers.
          Simplify your SPRS scoring, SSP generation, evidence management, and
          POA&amp;M tracking.
        </p>
      </div>
      <Button asChild>
        <Link href="/dashboard">Go to Dashboard</Link>
      </Button>
    </main>
  );
}
