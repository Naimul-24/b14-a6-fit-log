import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { notFound } from "next/navigation";
import { getWorkout } from "@/lib/workouts";
import { DetailActions } from "@/components/plan/detail-actions";
export const revalidate = 1800;
export default async function WorkoutDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const workout = await getWorkout(id);
  if (!workout) notFound();
  const specs: [string, string][] = [
    ["EQUIPMENT", workout.equipment],
    ["DIFFICULTY", workout.difficulty],
    ["SETS", String(workout.sets)],
    ["REPS", workout.reps],
    ["DURATION", `${workout.duration} min`],
    ["CALORIES", `${workout.calories} kcal`],
    ["RATING", workout.rating.toFixed(1)],
  ];
  return (
    <main className="wrap detail-page">
      <Link href="/#library" className="back-link">
        <ArrowLeft size={16} /> BACK TO LIBRARY
      </Link>
      <div className="detail-grid">
        <div className="detail-visual">
          <img src={workout.image} alt={workout.name} />
          <span className="visual-caption">FITLOG / MOVEMENT GUIDE</span>
        </div>
        <div className="detail-content">
          <p className="eyebrow">WORKOUT / {workout.id.padStart(2, "0")}</p>
          <h1>{workout.name}</h1>
          <p className="detail-description">{workout.description}</p>
          <div className="tags detail-tags">
            {workout.categories.map((category) => (
              <span key={category}>{category}</span>
            ))}
          </div>
          <h3 className="subhead">KEY SPECS</h3>
          <div className="spec-grid">
            {specs.map(([label, value]) => (
              <div key={label}>
                <span>{label}</span>
                <strong>{value}</strong>
              </div>
            ))}
          </div>
          <h3 className="subhead">INSTRUCTIONS</h3>
          <ol className="instructions">
            {workout.instructions.slice(0, 4).map((instruction, index) => (
              <li key={`${index}-${instruction}`}>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {instruction}
              </li>
            ))}
          </ol>
          <DetailActions workout={workout} />
        </div>
      </div>
    </main>
  );
}
