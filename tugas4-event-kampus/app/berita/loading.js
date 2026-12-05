export default function LoadingBerita() {
  return (
    <div className="space-y-4">
      <p className="text-sm font-semibold text-indigo-700 animate-pulse">
        Sedang memuat buletin artikel dari API publik...
      </p>
      <div className="grid gap-4 md:grid-cols-2">
        {[1, 2, 3, 4].map((n) => (
          <div key={n} className="h-36 rounded-xl bg-slate-200 animate-pulse" />
        ))}
      </div>
    </div>
  );
}