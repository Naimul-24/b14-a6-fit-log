import { Clock, Flame, Star } from "lucide-react";
import type { Workout } from "@/types/workout";
export function Stats({ workout }: { workout: Workout }) {
  return (
    <div className="stats">
      <span>
        <Clock size={14} />
        {workout.duration} min
      </span>
      <span>
        <Flame size={14} />
        {workout.calories} kcal
      </span>
      <span>
        <Star size={14} />
        {workout.rating.toFixed(1)}
      </span>
    </div>
  );
}
