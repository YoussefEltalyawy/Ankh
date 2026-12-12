import { getCurrentUser } from "../lib/auth-utils";
import type { User as AppUser } from "@/app/types";
import DashboardClient from "./DashboardClient";
import getTasks from "../actions/getTask";
import getNotes from "../actions/getNote";

async function DashboardPage() {
  const user = await getCurrentUser();
  const [tasks, notes] = await Promise.all([getTasks(user.id), getNotes(user.id)]);

  const appUser: AppUser = {
    id: user.id,
    email: user.email ?? null,
    name: user.name ?? null,
    image: user.image ?? null,
  };

  return <DashboardClient user={appUser} initialTasks={tasks} initialNotes={notes} />;
}

export default DashboardPage;
