"use client";
import Image from "next/image";
import Link from "next/link";
import { Bookmark, ClipboardList } from "lucide-react";
import { usePathname } from "next/navigation";
import { usePlan } from "@/context/plan-context";
export function Navbar() {
  const pathname = usePathname();
  const { plan, saved } = usePlan();
  return (
    <header className="nav wrap">
      <Link href="/" className="brand">
        <Image src="/logo.png" alt="" width={28} height={28} priority />
        <span>FITLOG</span>
      </Link>
      <nav aria-label="Main navigation">
        <Link
          href="/"
          className={`navlink ${pathname === "/" ? "active" : ""}`}
        >
          Workout
        </Link>
        <Link
          href="/my-plan"
          className={`navlink ${pathname === "/my-plan" ? "active" : ""}`}
        >
          My Plan
        </Link>
      </nav>
      <div className="badges">
        <Link href="/my-plan" className="badge lime">
          <ClipboardList size={14} /> Plan <b>{plan.length}</b>
        </Link>
        <Link href="/my-plan?tab=saved" className="badge outline">
          <Bookmark size={14} /> Saved <b>{saved.length}</b>
        </Link>
      </div>
    </header>
  );
}
