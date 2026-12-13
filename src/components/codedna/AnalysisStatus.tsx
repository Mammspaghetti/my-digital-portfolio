export function AnalysisStatus({
  loading,
  progress,
  error,
}: {
  loading: boolean;
  progress: [number, number];
  error: string | null;
}) {
  return (
    <>
      {loading && (
        <div className="w-full max-w-md" role="status">
          <div className="h-1.5 overflow-hidden rounded-full bg-muted">
            <div
              className="h-full bg-primary transition-all"
              style={{ width: progress[1] ? `${(progress[0] / progress[1]) * 100}%` : "10%" }}
            />
          </div>
          <p className="mt-2 text-center text-xs text-muted-foreground">
            {progress[1] ? `Analyse ${progress[0]}/${progress[1]} repositories…` : "Récupération des repositories…"}
          </p>
        </div>
      )}
      {error && (
        <p role="alert" className="rounded-lg border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-destructive">
          {error}
        </p>
      )}
    </>
  );
}
