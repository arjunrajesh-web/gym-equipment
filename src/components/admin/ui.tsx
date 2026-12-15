import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function AdminHeader({ title, sub, action }: { title: string; sub?: string; action?: ReactNode }) {
  return (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
      <div>
        <h1 className="text-[28px] font-light tracking-display">{title}</h1>
        {sub && <p className="mt-1 text-[13px] text-subtle">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export function Table({ head, children, className }: { head: string[]; children: ReactNode; className?: string }) {
  return (
    <div className={cn("overflow-x-auto rounded-[var(--radius-card)] border border-line bg-surface", className)}>
      <table className="w-full min-w-[720px] text-left text-[13px]">
        <thead className="border-b border-line text-[11.5px] text-subtle">
          <tr>
            {head.map((h) => (
              <th key={h} scope="col" className="px-4 py-3 font-normal">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-line">{children}</tbody>
      </table>
    </div>
  );
}
