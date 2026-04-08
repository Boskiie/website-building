import LogoMark from "./LogoMark";

export default function Footer() {
  return (
    <footer className="bg-sp-navy pt-16 pb-8 px-6">
      {/* Gold divider */}
      <div className="max-w-7xl mx-auto mb-12">
        <div
          className="h-px"
          style={{ background: "linear-gradient(to right, transparent, rgba(201,168,76,0.3), transparent)" }}
        />
      </div>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
        {/* Brand statement */}
        <div className="max-w-sm">
          <a href="#" className="inline-flex items-center gap-2.5 group mb-6">
            <LogoMark />
            <span className="font-serif font-semibold text-sm tracking-[0.08em] text-white leading-tight">
              THE PERFECT
              <br />
              SWING PATH BOARD
            </span>
          </a>
          <p className="text-white/40 text-sm leading-relaxed mb-6 font-body">
            See the path. Shape the shot. The premier training board for better
            golf, built on the science of ball flight.
          </p>
          <div className="flex gap-4">
            <span className="text-sp-blue font-medium text-xs font-body">#PerfectSwingPath</span>
            <span className="text-sp-green font-medium text-xs font-body">#TheSwingPathBoard</span>
            <span className="text-sp-red font-medium text-xs font-body">#9Flights</span>
          </div>
        </div>

        {/* Nav grid */}
        <div className="grid grid-cols-2 gap-12">
          <div>
            <h5 className="text-white font-body font-bold mb-4 uppercase text-xs tracking-wider">
              Navigate
            </h5>
            <ul className="space-y-3 font-body">
              {[
                { href: "#board", label: "The Board" },
                { href: "#how-it-works", label: "How It Works" },
                { href: "#science", label: "The Science" },
                { href: "#pros", label: "The Pros" },
                { href: "#", label: "Shop" },
              ].map(({ href, label }) => (
                <li key={label}>
                  <a href={href} className="text-white/40 hover:text-white transition-colors text-sm">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h5 className="text-white font-body font-bold mb-4 uppercase text-xs tracking-wider">
              Connect
            </h5>
            <ul className="space-y-3 font-body">
              {["Contact", "Instagram", "YouTube"].map((label) => (
                <li key={label}>
                  <a href="#" className="text-white/40 hover:text-white transition-colors text-sm">
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Copyright */}
      <div className="max-w-7xl mx-auto border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-white/25 text-xs font-body">
          &copy; 2026 The Perfect Swing Path Board. All rights reserved.
        </p>
        <div className="flex items-center gap-6 font-body">
          <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
            Privacy
          </a>
          <a href="#" className="text-white/25 hover:text-white/50 text-xs transition-colors">
            Terms
          </a>
        </div>
      </div>
    </footer>
  );
}
