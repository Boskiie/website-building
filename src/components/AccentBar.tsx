export default function AccentBar() {
  return (
    <div
      className="h-[3px] w-full relative z-20"
      style={{
        background:
          "linear-gradient(90deg, var(--red), var(--blue), var(--green), var(--red))",
        backgroundSize: "300% 100%",
        animation: "accent-shift 8s linear infinite",
      }}
    />
  );
}
