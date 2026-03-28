import Link from "next/link";
import { Separator } from "@/components/ui/separator";

const navItems = [
  { href: "/dashboard/assessment", label: "Assessment" },
  { href: "/dashboard/ssp", label: "SSP" },
  { href: "/dashboard/evidence", label: "Evidence" },
  { href: "/dashboard/poam", label: "POA&M" },
  { href: "/dashboard/settings", label: "Settings" },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-56 border-r flex flex-col py-6 px-4 gap-2 shrink-0">
        <Link href="/dashboard" className="font-semibold text-sm mb-4 block">
          CMMC Platform
        </Link>
        <Separator className="mb-4" />
        <nav className="flex flex-col gap-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="rounded-md px-3 py-2 text-sm hover:bg-accent hover:text-accent-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
