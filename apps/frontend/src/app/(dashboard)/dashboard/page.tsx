import { auth, currentUser } from "@clerk/nextjs/server";
import { redirect } from "next/navigation";

export default async function DashboardPage() {
  const { userId } = await auth();

  if (!userId) {
    redirect("/sign-in");
  }

  const user = await currentUser();

  return (
    <div className="mx-auto max-w-6xl px-6 py-12">
      <h1 className="font-display text-4xl font-semibold text-forest-800">
        Hello, {user?.firstName ?? "there"} 👋
      </h1>
      <p className="mt-2 font-body text-forest-700/60">
        Manage your bookings and services from here.
      </p>
    </div>
  );
}
