import { TabNavigation } from "@/components/tab-navigation";
import { NuqsAdapter } from "nuqs/adapters/next/app";
import { Suspense } from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen">
      <Suspense>
        <TabNavigation />
      </Suspense>
      <div className="flex flex-1 flex-col">
        <main className="flex-1 p-4 lg:p-6">
          <NuqsAdapter>{children}</NuqsAdapter>
        </main>
      </div>
    </div>
  );
}
