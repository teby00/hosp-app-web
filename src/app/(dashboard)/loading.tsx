import { Skeleton } from "@heroui/react";

export default function Loading() {
  return (
    <div className="space-y-6 mt-2">
      <Skeleton className="h-5 w-40 rounded-2xl" />

      <div className="grid gap-4 grid-cols-2">
        <Skeleton className="aspect-square w-full rounded-2xl" />
        <Skeleton className="aspect-square w-full rounded-2xl" />
      </div>
    </div>
  );
}
