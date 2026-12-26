import Image from "next/image";
import { ArrowDown } from "lucide-react";
import type { Workout } from "@/types/workout";
import { Library } from "@/components/workouts/library";
export function HomeContent({ workouts }: { workouts: Workout[] }) {
  return (
    <main>
      <section className="hero wrap">
        <div className="hero-copy">
          <p className="eyebrow">
            <span /> WORKOUT LIBRARY
          </p>
          <h1>
            TRAIN WITH INTENT.
            <br />
            <i>LOG EVERY SET.</i>
          </h1>
          <p className="hero-sub">
            FitLog is a dark, no-nonsense gym companion: pick a lift, lock it
            into today&apos;s plan, and watch the week&apos;s work add up.
          </p>
          <a className="btn primary" href="#library">
            BROWSE WORKOUTS <ArrowDown size={17} />
          </a>
          <div className="hero-note">01 / BUILD YOUR ROUTINE</div>
        </div>
        <div className="hero-art">
          <Image
            src="/banner.png"
            alt="Gym training illustration"
            fill
            priority
            sizes="(max-width: 650px) 70vw, 44vw"
          />
        </div>
        <div className="hero-stamp">
          STRENGTH
          <br />
          IN EVERY
          <br />
          REPETITION
        </div>
      </section>
      <Library workouts={workouts} />
    </main>
  );
}
