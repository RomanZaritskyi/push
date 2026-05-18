import heroImg from "../assets/pushup-figure.png";

export function AppBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <div
        className="auth-photo absolute inset-0"
        style={{
          backgroundImage: `url(${heroImg})`,
          backgroundSize: "135% auto",
          backgroundPosition: "center 56%",
          backgroundRepeat: "no-repeat",
        }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, var(--bg) 0%, color-mix(in oklab, var(--bg) 50%, transparent) 18%, transparent 32%, transparent 52%, color-mix(in oklab, var(--bg) 80%, transparent) 72%, var(--bg) 92%)",
        }}
      />
    </div>
  );
}
