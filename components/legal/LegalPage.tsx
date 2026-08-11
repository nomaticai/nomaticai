export function LegalPage({
  title,
  updated,
  children,
}: {
  title: string;
  updated: string;
  children: React.ReactNode;
}) {
  return (
    <main className="pt-20">
      <section className="bg-white px-margin-mobile md:px-margin-desktop py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="font-display-lg text-4xl sm:text-5xl font-bold text-nomatic-navy mb-3">
            {title}
          </h1>
          <p className="text-sm text-nomatic-navy/50 mb-4">Last updated: {updated}</p>
          <div className="rounded-lg bg-nomatic-mint-light border border-nomatic-mint/30 p-4 mb-10 text-sm text-nomatic-navy/70">
            This is placeholder legal copy for development. Replace with counsel-reviewed
            text before launch.
          </div>
          <div className="space-y-6 text-nomatic-navy/80 leading-relaxed [&_h2]:font-headline-lg-mobile [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-nomatic-navy [&_h2]:mt-8 [&_h2]:mb-2">
            {children}
          </div>
        </div>
      </section>
    </main>
  );
}
