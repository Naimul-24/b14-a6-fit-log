import { Suspense } from "react";
import { PlanContent } from "@/components/plan/plan-content";
export default function MyPlanPage() {
  return (
    <Suspense
      fallback={
        <main className="wrap plan-page loading">
          <span className="spinner" />
          Loading workouts…
        </main>
      }
    >
      <PlanContent workouts={[]} />
    </Suspense>
  );
}
