export default function LogoMark() {
  return (
    <span
      className="relative inline-block w-6 h-6 rounded-full"
      style={{ border: "1.5px solid var(--gold)" }}
    >
      {/* Horizontal crosshair arm */}
      <span
        className="absolute"
        style={{
          top: "50%",
          left: "-3px",
          right: "-3px",
          height: "1.5px",
          background: "var(--gold)",
          transform: "translateY(-50%)",
        }}
      />
      {/* Vertical crosshair arm */}
      <span
        className="absolute"
        style={{
          left: "50%",
          top: "-3px",
          bottom: "-3px",
          width: "1.5px",
          background: "var(--gold)",
          transform: "translateX(-50%)",
        }}
      />
    </span>
  );
}
