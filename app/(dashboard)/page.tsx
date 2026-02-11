"use client";

import useSWR from "swr";
import { getUsers } from "@/lib/api/users";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

type User = {
  id: number;
  name: string;
  email: string;
};

export default function DashboardPage() {
  const { data, error, isLoading } = useSWR<User[]>("users", getUsers);

  if (isLoading) return <div className="p-6">Loading...</div>;

  if (error)
    return <div className="p-6 text-red-500">Failed to load users</div>;

  return (
    <div className="p-6 space-y-6">
      <h1 className="text-2xl font-bold">Dashboard</h1>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {data?.map((user) => (
          <Card key={user.id}>
            <CardHeader>
              <CardTitle>{user.name}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{user.email}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
