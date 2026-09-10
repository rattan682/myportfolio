const ITEMS = [
  "PLAYER 1 START",
  "INSERT COIN",
  "NOW ENTERING WORLD 1-1",
  "FULL STACK DEVELOPER",
  "MERN PARTY",
  "HP RESTORED",
  "SAVE COMPLETE",
];

export function MarqueeBanner() {
  const text = ITEMS.map((item) => `▶ ${item}`).join("    ");

  return (
    <div className="pixel-marquee" role="presentation">
      <div className="pixel-marquee-track">
        <span>{text}    </span>
        <span>{text}    </span>
      </div>
    </div>
  );
}
