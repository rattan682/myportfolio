export function HitCounter({ digits = "0001337" }: { digits?: string }) {
  return (
    <div className="hit-counter" aria-hidden>
      {digits.split("").map((digit, index) => (
        <span key={`${digit}-${index}`} className="hit-digit">
          {digit}
        </span>
      ))}
    </div>
  );
}
