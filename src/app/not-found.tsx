import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[60vh] max-w-xl flex-col items-center justify-center px-4 py-16 text-center">
      <span className="text-xs font-bold uppercase tracking-widest text-gold-600">
        404
      </span>
      <h1 className="mt-2 font-serif text-4xl font-bold text-navy-900">
        Page Not Found
      </h1>
      <p className="mt-3 text-sm text-slate-600">
        The property or page you are looking for could not be found.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-navy-900 px-6 py-3 text-sm font-semibold text-white hover:bg-navy-800"
      >
        Back to Home
      </Link>
    </div>
  );
}
