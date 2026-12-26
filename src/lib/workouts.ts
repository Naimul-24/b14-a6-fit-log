import type { Workout } from "@/types/workout";

const API_PRIMARY =
  process.env.FITLOG_API_URL || "https://api.abcz.workers.dev/api/fitlog";
const API_ALTERNATIVE =
  process.env.FITLOG_API_FALLBACK_URL ||
  "https://api.api-store.workers.dev/api/fitlog";
const API_ENDPOINTS = [API_PRIMARY, API_ALTERNATIVE];
const photo = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&q=85`;
const steps = [
  "Set up the equipment and position your body with a stable stance.",
  "Brace your core and begin the movement with controlled technique.",
  "Move through the full comfortable range of motion without rushing.",
  "Return slowly to the starting position, reset, and repeat.",
];

// Used only if both assignment API endpoints are unavailable. The app always tries the live API first.
export const fallbackWorkouts: Workout[] = [
  {
    id: "1",
    name: "BARBELL BENCH PRESS",
    categories: ["CHEST", "ARMS"],
    equipment: "Barbell, Bench",
    description:
      "A compound press that builds chest thickness, triceps, and pressing power from a stable bench.",
    difficulty: "Intermediate",
    sets: 4,
    reps: "6–8",
    duration: 25,
    calories: 180,
    rating: 4.8,
    image: photo("photo-1534368270820-9de3d8053204"),
    instructions: [
      "Lie flat on the bench with your eyes under the bar.",
      "Grip the bar slightly wider than shoulder width and plant your feet.",
      "Lower the bar with control to your mid-chest.",
      "Press upward until your arms are extended without losing shoulder position.",
    ],
  },
  {
    id: "2",
    name: "PULL-UP",
    categories: ["BACK", "ARMS"],
    equipment: "Pull-up Bar",
    description:
      "A bodyweight pulling movement that develops back width, grip strength, and arm strength.",
    difficulty: "Intermediate",
    sets: 3,
    reps: "6–10",
    duration: 15,
    calories: 120,
    rating: 4.7,
    image: photo("photo-1598971639058-fab3c3109a00"),
    instructions: steps,
  },
  {
    id: "3",
    name: "BACK SQUAT",
    categories: ["LEGS", "CORE", "BACK"],
    equipment: "Barbell, Rack",
    description:
      "A foundational compound lift that strengthens the legs, hips, and trunk.",
    difficulty: "Advanced",
    sets: 4,
    reps: "5–8",
    duration: 30,
    calories: 240,
    rating: 4.9,
    image: photo("photo-1566241142559-40e1dbf6a9bc"),
    instructions: steps,
  },
  {
    id: "4",
    name: "OVERHEAD PRESS",
    categories: ["SHOULDERS", "ARMS"],
    equipment: "Barbell",
    description:
      "A standing vertical press that builds shoulder strength and full-body stability.",
    difficulty: "Intermediate",
    sets: 4,
    reps: "6–8",
    duration: 20,
    calories: 150,
    rating: 4.6,
    image: photo("photo-1583454110551-21f2fa2afe61"),
    instructions: steps,
  },
  {
    id: "5",
    name: "DUMBBELL BICEP CURL",
    categories: ["ARMS"],
    equipment: "Dumbbells",
    description:
      "A focused arm exercise that trains the biceps through controlled elbow flexion.",
    difficulty: "Beginner",
    sets: 3,
    reps: "10–12",
    duration: 12,
    calories: 80,
    rating: 4.3,
    image: photo("photo-1581009146145-b5ef050c2e1e"),
    instructions: steps,
  },
  {
    id: "6",
    name: "HOLLOW-BODY PLANK",
    categories: ["CORE"],
    equipment: "Bodyweight",
    description:
      "An isometric core drill that develops midline control and body tension.",
    difficulty: "Intermediate",
    sets: 3,
    reps: "30–45 sec",
    duration: 10,
    calories: 60,
    rating: 4.4,
    image: photo("photo-1517836357463-d25dfeac3438"),
    instructions: steps,
  },
  {
    id: "7",
    name: "BURPEE",
    categories: ["FULL BODY"],
    equipment: "Bodyweight",
    description:
      "A full-body conditioning movement combining a squat, plank, and explosive jump.",
    difficulty: "Intermediate",
    sets: 3,
    reps: "10–15",
    duration: 12,
    calories: 160,
    rating: 4.2,
    image: photo("photo-1517836357463-d25dfeac3438"),
    instructions: steps,
  },
  {
    id: "8",
    name: "CONVENTIONAL DEADLIFT",
    categories: ["BACK", "LEGS"],
    equipment: "Barbell",
    description:
      "A foundational hip-hinge lift that develops posterior-chain strength and total-body power.",
    difficulty: "Advanced",
    sets: 4,
    reps: "4–6",
    duration: 28,
    calories: 260,
    rating: 4.9,
    image: photo("photo-1598971639058-fab3c3109a00"),
    instructions: steps,
  },
  {
    id: "9",
    name: "PUSH-UP",
    categories: ["CHEST", "ARMS", "CORE"],
    equipment: "Bodyweight",
    description:
      "A versatile bodyweight press that trains the chest, triceps, shoulders, and core.",
    difficulty: "Beginner",
    sets: 3,
    reps: "12–20",
    duration: 10,
    calories: 90,
    rating: 4.5,
    image: photo("photo-1566241142559-40e1dbf6a9bc"),
    instructions: steps,
  },
  {
    id: "10",
    name: "WALKING LUNGE",
    categories: ["LEGS"],
    equipment: "Dumbbells (optional)",
    description:
      "A unilateral leg exercise that challenges balance while strengthening the quads and glutes.",
    difficulty: "Beginner",
    sets: 3,
    reps: "10 each leg",
    duration: 18,
    calories: 170,
    rating: 4.4,
    image: photo("photo-1534368270820-9de3d8053204"),
    instructions: steps,
  },
  {
    id: "11",
    name: "RUSSIAN TWIST",
    categories: ["CORE"],
    equipment: "Medicine Ball",
    description:
      "A rotational core exercise that develops trunk control and oblique strength.",
    difficulty: "Beginner",
    sets: 3,
    reps: "16–20",
    duration: 8,
    calories: 70,
    rating: 4.1,
    image: photo("photo-1517836357463-d25dfeac3438"),
    instructions: steps,
  },
  {
    id: "12",
    name: "KETTLEBELL SWING",
    categories: ["FULL BODY", "SHOULDERS"],
    equipment: "Kettlebell",
    description:
      "An explosive hip-hinge movement that develops power, conditioning, and posterior-chain strength.",
    difficulty: "Intermediate",
    sets: 4,
    reps: "12–15",
    duration: 16,
    calories: 200,
    rating: 4.7,
    image: photo("photo-1583454110551-21f2fa2afe61"),
    instructions: steps,
  },
];

function asRecord(value: unknown): Record<string, unknown> | null {
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : null;
}
function unwrapList(payload: unknown): unknown[] {
  if (Array.isArray(payload)) return payload;
  const root = asRecord(payload);
  if (!root) return [];
  for (const key of [
    "data",
    "result",
    "workouts",
    "workout",
    "exercises",
    "items",
  ]) {
    const value = root[key];
    if (Array.isArray(value)) return value;
    const nested = asRecord(value);
    if (nested) {
      for (const nestedKey of [
        "workouts",
        "workout",
        "exercises",
        "items",
        "results",
        "docs",
      ]) {
        if (Array.isArray(nested[nestedKey]))
          return nested[nestedKey] as unknown[];
      }
      if (
        [
          "id",
          "_id",
          "workoutId",
          "workout_id",
          "name",
          "title",
          "workoutName",
          "workout_name",
        ].some((field) => nested[field] !== undefined)
      )
        return [nested];
    }
  }
  return Object.keys(root).length ? [root] : [];
}
function stringList(value: unknown, fallback: string[]): string[] {
  if (Array.isArray(value))
    return value
      .map((item) => String(item).trim().toUpperCase())
      .filter(Boolean);
  if (typeof value === "string" && value.trim())
    return value
      .split(/[,&|]/)
      .map((item) => item.trim().toUpperCase())
      .filter(Boolean);
  return fallback;
}
function normalizeWorkout(value: unknown, index: number): Workout {
  const raw = asRecord(value) ?? {};
  const fallback = fallbackWorkouts[index % fallbackWorkouts.length];
  const pick = (...keys: string[]) =>
    keys
      .map((key) => raw[key])
      .find((item) => item !== undefined && item !== null && item !== "");
  const rawInstructions = pick("instructions", "steps", "procedure");
  const rawImage = pick(
    "image",
    "imageUrl",
    "image_url",
    "thumbnail",
    "photo",
    "imageURL",
    "img",
  );
  const imageValue =
    typeof rawImage === "string"
      ? rawImage
      : (asRecord(rawImage)?.url ?? asRecord(rawImage)?.src);
  const rawCategories = pick(
    "categories",
    "category",
    "muscleGroup",
    "muscle_group",
    "muscleGroups",
    "muscle_groups",
    "muscles",
    "targetMuscles",
    "target_muscle",
  );
  const numeric = (value: unknown, defaultValue: number) => {
    const parsed =
      typeof value === "number"
        ? value
        : Number.parseFloat(String(value ?? ""));
    return Number.isFinite(parsed) ? parsed : defaultValue;
  };
  const durationValue = numeric(
    pick(
      "duration",
      "durationMinutes",
      "duration_minutes",
      "durationInMinutes",
      "minutes",
      "time",
    ),
    fallback.duration,
  );
  const caloriesValue = numeric(
    pick("calories", "caloriesBurned", "calories_burned", "calorie", "kcal"),
    fallback.calories,
  );
  const ratingValue = numeric(
    pick("rating", "averageRating", "average_rating", "score"),
    fallback.rating,
  );
  return {
    id: String(pick("id", "_id", "workoutId", "workout_id") ?? fallback.id),
    name: String(
      pick("name", "title", "workoutName", "workout_name") ?? fallback.name,
    ).toUpperCase(),
    description: String(
      pick("description", "overview", "details", "summary") ??
        fallback.description,
    ),
    categories: stringList(rawCategories, fallback.categories),
    equipment: String(
      pick("equipment", "tools", "requiredEquipment", "required_equipment") ??
        fallback.equipment,
    ),
    difficulty: String(pick("difficulty", "level") ?? fallback.difficulty),
    sets: numeric(pick("sets", "setCount", "set_count"), fallback.sets),
    reps: String(
      pick("reps", "repetitions", "repRange", "rep_range") ?? fallback.reps,
    ),
    duration: Number.isFinite(durationValue)
      ? durationValue
      : fallback.duration,
    calories: Number.isFinite(caloriesValue)
      ? caloriesValue
      : fallback.calories,
    rating: Number.isFinite(ratingValue) ? ratingValue : fallback.rating,
    image:
      typeof imageValue === "string" && imageValue.trim()
        ? imageValue
        : fallback.image,
    instructions: Array.isArray(rawInstructions)
      ? rawInstructions
          .map((item) =>
            typeof item === "string" ? item : JSON.stringify(item),
          )
          .slice(0, 4)
      : fallback.instructions,
  };
}
async function requestJson(url: string): Promise<unknown | null> {
  try {
    const response = await fetch(url, {
      next: { revalidate: 1800 },
      signal: AbortSignal.timeout(6500),
    });
    if (!response.ok) return null;
    return await response.json();
  } catch {
    return null;
  }
}
export async function getWorkouts(): Promise<Workout[]> {
  // Try the primary assignment API first, then the documented alternative API.
  for (const endpoint of API_ENDPOINTS) {
    const payload = await requestJson(endpoint);
    const rows = unwrapList(payload);
    if (rows.length) return rows.map(normalizeWorkout);
  }
  // Explicit offline fallback: keeps the UI usable if both remote APIs are down.
  return fallbackWorkouts;
}
export async function getWorkout(id: string): Promise<Workout | undefined> {
  // The assignment provides a dedicated single-workout endpoint; use it for detail pages.
  for (const endpoint of API_ENDPOINTS) {
    const payload = await requestJson(
      `${endpoint.replace(/\/$/, "")}/${encodeURIComponent(id)}`,
    );
    const rows = unwrapList(payload);
    if (rows.length) {
      const record = rows[0];
      return normalizeWorkout(
        record,
        Math.max(
          0,
          fallbackWorkouts.findIndex((item) => item.id === id),
        ),
      );
    }
  }
  // If the detail endpoint is unavailable, locate the item in the full API collection.
  const workouts = await getWorkouts();
  return workouts.find((workout) => workout.id === id);
}
