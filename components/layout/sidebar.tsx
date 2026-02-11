"use client";

import Link from "next/link";
import { useSession } from "next-auth/react";

export default function Sidebar() {
  const { data } = useSession();

  const menu = [
    { label: "Dashboard", href: "/dashboard", role: "user" },
    { label: "Admin", href: "/dashboard/admin", role: "admin" },
  ];

  return (
    <aside className="w-64 border-r p-4 space-y-2">
      {menu
        .filter((item) => item.role === "user" || data?.user.role === "admin")
        .map((item) => (
          <Link key={item.href} href={item.href}>
            {item.label}
          </Link>
        ))}
    </aside>
  );
}
