export function PlaceholderPage({ title }: { title: string }) {
  return (
    <main className="pt-40 pb-20 px-6 max-w-7xl mx-auto min-h-[70vh]">
      <h1 className="font-headline text-4xl md:text-5xl text-primary mb-6">{title}</h1>
      <p className="text-on-surface-variant text-lg">
        This page is currently under construction. Check back later for updates.
      </p>
    </main>
  );
}
