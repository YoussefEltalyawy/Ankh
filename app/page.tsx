import { auth } from "./lib/auth";
import HomePage from "./components/HomePage";

export default async function Home() {
  const session = await auth();
  return <HomePage isUserAuthenticated={!!session} />;
}
