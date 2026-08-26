export function LoadingState() {
  return (
    <div className="space-y-4">
      <div className="h-8 w-56 animate-pulse rounded-md bg-[#dfe9e3]" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((item) => (
          <div className="rounded-lg border border-[#d9e5de] bg-white p-5" key={item}>
            <div className="h-4 w-28 animate-pulse rounded bg-[#dfe9e3]" />
            <div className="mt-5 h-8 w-16 animate-pulse rounded bg-[#dfe9e3]" />
            <div className="mt-4 h-4 w-40 animate-pulse rounded bg-[#edf3ef]" />
          </div>
        ))}
      </div>
      <div className="h-64 animate-pulse rounded-lg border border-[#d9e5de] bg-white" />
    </div>
  );
}
