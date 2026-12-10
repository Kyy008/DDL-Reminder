import { redirect } from "next/navigation";
import { getCurrentSession } from "@/lib/auth-session";
import { TaskDashboard } from "./task-dashboard";

export default async function Home() {
  const session = await getCurrentSession();

  if (!session) {
    redirect("/login");
  }

  // eslint-disable-next-line react-hooks/purity -- Sample the clock once for this authenticated request.
  const initialServerNowMs = Date.now();

  return (
    <main className="h-[calc(100dvh-4rem)] overflow-hidden">
      <TaskDashboard initialServerNowMs={initialServerNowMs} mode="manage" />
    </main>
  );
}
