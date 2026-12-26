import { getWorkouts } from "@/lib/workouts";
import { HomeContent } from "@/components/layout/site-shell";
export const revalidate = 1800;
export default async function HomePage() {
  const workouts = await getWorkouts();
  return <HomeContent workouts={workouts} />;
}
