export function GeometricBackground() {
  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none -z-10"
      aria-hidden="true"
    >
      <div className="absolute inset-0 bg-background" />
      <div
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full opacity-30"
        style={{ background: "oklch(0.64 0.12 192)" }}
      />
      <div
        className="absolute -top-16 right-0 w-80 h-80 opacity-15"
        style={{
          background: "oklch(0.26 0.07 235)",
          clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
        }}
      />
      <div
        className="absolute bottom-0 right-0 w-64 h-64 rounded-full opacity-20"
        style={{ background: "oklch(0.75 0.17 65)" }}
      />
      <div
        className="absolute bottom-20 -left-10 w-48 h-32 rounded-2xl opacity-20 rotate-12"
        style={{ background: "oklch(0.64 0.12 192)" }}
      />
      {/* Dot grid using CSS background */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "radial-gradient(circle, oklch(0.26 0.07 235) 2px, transparent 2px)",
          backgroundSize: "32px 32px",
        }}
      />
      <div
        className="absolute top-1/2 left-8 w-16 h-16 opacity-25"
        style={{
          background: "oklch(0.75 0.17 65)",
          clipPath: "polygon(50% 0%, 0% 100%, 100% 100%)",
        }}
      />
      <div
        className="absolute top-1/3 right-12 w-20 h-20 rounded-full opacity-20"
        style={{ background: "oklch(0.64 0.12 192)" }}
      />
    </div>
  );
}
