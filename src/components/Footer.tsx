export function Footer() {
  return (
    <footer className="no-print mt-24 border-t border-border/60">
      <div className="mx-auto w-[min(1200px,94%)] py-10 text-sm text-muted-foreground">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="font-display text-xl text-foreground">Resume</div>
            <p className="mt-1 max-w-md">
              Build ATS-friendly resumes, find your skill gaps, and match with jobs that fit.
            </p>
          </div>
          <div className="flex gap-6">
            <span>© {new Date().getFullYear()} Resume</span>
            <span>Crafted for graduates</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
