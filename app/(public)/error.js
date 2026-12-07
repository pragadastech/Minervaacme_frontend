"use client";

export default function Error({ error, reset }) {
  return (
    <div className="container-site flex min-h-[50vh] flex-col items-center justify-center text-center">
      <h2 className="display text-2xl font-semibold">Something went wrong</h2>
      <p className="mt-3 max-w-md text-muted">{error?.message || "Unable to load this page."}</p>
      <button type="button" className="btn-primary mt-6" onClick={() => reset()}>
        Try again
      </button>
    </div>
  );
}
