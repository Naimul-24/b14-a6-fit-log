import Image from "next/image";
export function Footer() {
  return (
    <footer className="footer wrap">
      <div className="brand">
        <Image src="/logo.png" alt="" width={28} height={28} /> FITLOG
      </div>
      <span>© 2026 FitLog — Workout Library. Train hard, log honest.</span>
    </footer>
  );
}
