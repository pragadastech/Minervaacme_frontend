import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-6 text-center">
      <p className="text-xs uppercase tracking-[0.25em] text-accent">404</p>
      <h1 className="display mt-4 text-4xl font-semibold">Page not found</h1>
      <p className="mt-3 text-muted">This page is unpublished or does not exist.</p>
      <Link href="/" className="btn-primary mt-8">
        Back home
      </Link>
    </div>
  );
}
