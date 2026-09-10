export function SparkleField() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="fx-void absolute inset-0" />
      <div className="fx-grid absolute inset-0" />
      <div className="fx-perspective absolute inset-x-0 bottom-0 h-[45%]" />
      <div className="fx-glow fx-glow-a" />
      <div className="fx-glow fx-glow-b" />
      <div className="fx-scanlines absolute inset-0" />
    </div>
  );
}
