export default function HomePage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center p-6">
      <div className="w-full max-w-2xl rounded-2xl border border-border/70 bg-muted/20 p-10 backdrop-blur">
        <p className="text-sm uppercase tracking-[0.2em] text-primary">Vaakk AI Studio</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight">
          Malayalam content creation, reimagined.
        </h1>
        <p className="mt-4 text-lg text-muted-foreground font-malayalam leading-relaxed">
          കൃത്യതയും സംസ്കാരബോധവും ഉള്ള പ്രീമിയം എഐ ഉള്ളടക്ക സ്റ്റുഡിയോ.
        </p>
      </div>
    </main>
  );
}
