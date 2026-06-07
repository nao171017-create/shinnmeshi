export function Loading() {
  return (
    <div className="loading-box" role="status" aria-live="polite">
      <span className="loading-dot" aria-hidden="true" />
      CSVを読み込んでいます
    </div>
  );
}
