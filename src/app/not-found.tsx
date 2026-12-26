import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap not-found">
      <p className="eyebrow">PAGE NOT FOUND</p>
      <h1>404</h1>
      <p className="muted">This workout or page could not be found.</p>
      <Link href="/" className="btn primary">
        Back to FitLog
      </Link>
    </main>
  );
}
