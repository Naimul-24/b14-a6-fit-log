import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Workout } from "@/types/workout";
import { Stats } from "./stats";
export function WorkoutCard({ workout }: { workout: Workout }) {
  return (
    <Link
      href={`/workout/${encodeURIComponent(workout.id)}`}
      className="work-card"
    >
      <div className="card-image">
        <img src={workout.image} alt={workout.name} loading="lazy" />
        <span className="card-arrow">
          <ArrowUpRight size={18} />
        </span>
      </div>
      <div className="card-body">
        <div className="tags">
          {workout.categories.map((category) => (
            <span key={category}>{category}</span>
          ))}
        </div>
        <h3>{workout.name}</h3>
        <p className="equipment">{workout.equipment}</p>
        <Stats workout={workout} />
      </div>
    </Link>
  );
}
