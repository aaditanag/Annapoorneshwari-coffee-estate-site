import Link from "next/link";

export default function NotFound() {
  return (
    <main id="main" className="grid min-h-screen place-items-center bg-forest px-4 text-center text-cream">
      <div>
        <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cream/80">Error 404</p>
        <h1 className="mt-4 font-heading text-6xl font-semibold sm:text-8xl">Lost in the mist</h1>
        <p className="mx-auto mt-4 max-w-md text-lg text-cream/90">
          This path doesn&apos;t lead anywhere on the estate.
        </p>
        <Link
          href="/"
          className="mt-10 inline-flex min-h-12 items-center rounded-full bg-cream px-8 text-base font-semibold text-cherry transition hover:bg-white"
        >
          Back to the estate
        </Link>
      </div>
    </main>
  );
}
