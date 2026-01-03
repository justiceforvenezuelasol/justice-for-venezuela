"use client";

import React from "react";

export default function Page() {
  const TOKEN_NAME = "Justice for Venezuela";
  const TICKER = "$JFV"; // optional branding only

  const DONATE_URL =
    "https://www.savethechildren.org/us/where-we-work/venezuela";

  const X_URL = "https://x.com/JusticeForVenezuelaSOL";

  return (
    <main className="flag-backdrop">
      {/* Animated background layers */}
      <div className="sheen" />
      <div className="grid-tech" />

      {/* Top flag accent */}
      <div className="flagline h-1 w-full" />

      {/* NAV */}
      <header className="sticky top-0 z-30 border-b border-white/10 bg-black/40 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          {/* Left: Brand */}
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl border border-white/10 bg-white/5 p-2">
              <div className="h-full w-full rounded-lg flagline" />
            </div>
            <div>
              <div className="text-sm font-semibold">{TOKEN_NAME}</div>
              <div className="text-xs text-white/60">
                Awareness • Aid • Action
              </div>
            </div>
          </div>

          {/* Right: Actions */}
          <div className="flex items-center gap-3">
            <a
              href={X_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-ghost"
            >
              Follow on X
            </a>

            <a
              href={DONATE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-donate"
            >
              DONATE TO VENEZUELA
            </a>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-14 md:grid-cols-2 items-center">
          <div>
            <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight">
              Justice for <span className="text-white/90">Venezuela</span>
            </h1>

            <p className="mt-5 max-w-xl text-white/70 leading-relaxed">
              This project exists for one reason:
              <br />
              <strong className="text-white">
                make donating to verified aid for Venezuela obvious and easy.
              </strong>
              <br />
              <br />
              The community spreads awareness. The real impact happens when you
              donate.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <a
                href={DONATE_URL}
                target="_blank"
                rel="noreferrer"
                className="btn btn-donate text-base px-6 py-3"
              >
                DONATE TO VENEZUELA
              </a>
            </div>

            <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5 text-sm text-white/60">
              Donations are processed directly by{" "}
              <strong className="text-white">Save the Children</strong>.
              <br />
              This project does not collect, custody, or route donation funds.
            </div>
          </div>

          {/* Mission Card */}
          <div className="glass rounded-3xl p-8">
            <h2 className="text-lg font-semibold mb-4">
              What this project is (and isn’t)
            </h2>

            <ul className="space-y-4 text-sm text-white/70">
              <li>✅ A community-driven awareness movement</li>
              <li>✅ A direct link to a reputable humanitarian organization</li>
              <li>❌ Not a fundraising wallet</li>
              <li>❌ Not a political organization</li>
              <li>❌ Not a place to send funds to anonymous addresses</li>
            </ul>

            <a
              href={DONATE_URL}
              target="_blank"
              rel="noreferrer"
              className="btn btn-donate w-full mt-6"
            >
              DONATE TO VENEZUELA
            </a>
          </div>
        </div>
      </section>

      {/* WHY DONATE */}
      <section className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-2xl font-bold mb-8">
          Why donate through a verified organization?
        </h2>

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              t: "Credibility",
              d: "Your donation goes to a well-established humanitarian organization with existing infrastructure on the ground.",
            },
            {
              t: "Transparency",
              d: "Funds are handled externally with public accountability, not through anonymous wallets.",
            },
            {
              t: "Immediate Impact",
              d: "Aid reaches children and families faster through organizations already operating in Venezuela.",
            },
          ].map((item) => (
            <div key={item.t} className="glass rounded-3xl p-6">
              <div className="font-semibold">{item.t}</div>
              <p className="mt-2 text-sm text-white/70">{item.d}</p>
            </div>
          ))}
        </div>

        <div className="mt-10">
          <a
            href={DONATE_URL}
            target="_blank"
            rel="noreferrer"
            className="btn btn-donate text-base px-6 py-3"
          >
            DONATE TO VENEZUELA
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-white/10 bg-black/40">
        <div className="mx-auto max-w-6xl px-5 py-10 text-xs text-white/50">
          © {new Date().getFullYear()} {TOKEN_NAME}.
          <br />
          Community awareness project.
          <br />
          No financial advice. Donate responsibly.
        </div>
      </footer>
    </main>
  );
}
