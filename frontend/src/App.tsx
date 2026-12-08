import { Link, Route, Routes } from "react-router-dom";

function HomePage() {
  return (
    <section>
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.2em] text-cyan-400">
        MorphShield
      </p>
      <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">
        Frontend is ready
      </h1>
      <p className="mt-4 max-w-xl text-slate-300">
        React, TypeScript, routing, and Tailwind CSS are set up.
      </p>
    </section>
  );
}

function NotFoundPage() {
  return (
    <section>
      <h1 className="text-4xl font-bold">Page not found</h1>
      <Link className="mt-4 inline-block text-cyan-400 hover:underline" to="/">
        Return home
      </Link>
    </section>
  );
}

export default function App() {
  return (
    <main className="min-h-screen bg-slate-950 px-6 py-24 text-slate-100">
      <div className="mx-auto max-w-4xl">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </div>
    </main>
  );
}
