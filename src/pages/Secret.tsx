import { useEffect as _a, useMemo as _b, useState as _c } from "react";

const _0x1 = (s: string) => atob(s);
const _0x2 = (n: number, s: number) =>
  Array.from({ length: n }, (_, k) => ({
    i: k,
    l: ((k * 41 + s * 17) % 97) + 1.5,
    d: ((k * 23 + s * 9) % 80) / 10,
    t: 6 + ((k * 31 + s * 13) % 90) / 10,
    w: 1.5 + ((k * 11 + s * 7) % 25) / 10,
  }));

export default function Secret() {
  const [_e, _f] = _c(false);
  const _g = _b(() => _0x2(36, 7), []);

  _a(() => {
    const _h = setTimeout(() => _f(true), 90);
    return () => clearTimeout(_h);
  }, []);

  const _u1 = _0x1("aHR0cHM6Ly9zb3V5YW5kZXYudmVyY2VsLmFwcA==");
  const _u2 = _0x1("aHR0cHM6Ly9naXRodWIuY29tL1Nhbml0eUd1eQ==");

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-100 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8 sm:py-16 lg:px-20">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,.05)_1px,transparent_1px)] bg-[size:44px_44px] dark:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] sm:bg-[size:60px_60px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {_g.map((_i) => (
          <span
            key={_i.i}
            className="absolute rounded-full bg-cyan-500/20 dark:bg-cyan-400/25 _sc_f"
            style={{
              left: `${_i.l}%`,
              width: `${_i.w}px`,
              height: `${_i.w}px`,
              animationDelay: `${_i.d}s`,
              animationDuration: `${_i.t}s`,
            }}
          />
        ))}
      </div>

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-cyan-500/10 blur-[80px] dark:bg-cyan-500/[0.07] sm:h-[420px] sm:w-[420px] sm:blur-[110px]" />

      <div className="relative z-10 w-full max-w-xl text-center sm:max-w-2xl">
        <h1
          className={`text-2xl font-extrabold tracking-tight text-slate-900 transition-all duration-700 delay-150 dark:text-white sm:text-4xl md:text-5xl lg:text-6xl leading-[1.15] ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="inline-flex flex-wrap items-center justify-center gap-2 _sc_g">
            <span>{_0x1("U291eWFuIHdhcyBoZXJl")}</span>
            <span className="inline-block _sc_w">{_0x1("8J+Riw==")}</span>
          </span>
        </h1>

        <div
          className={`mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-cyan-500/60 to-transparent transition-all duration-700 delay-200 dark:via-cyan-400/50 sm:mt-6 sm:w-28 ${
            _e ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}
        />

        <p
          className={`mx-auto mt-5 max-w-xl text-sm leading-relaxed text-slate-700 transition-all duration-700 delay-300 dark:text-slate-300 sm:mt-6 sm:text-base sm:leading-relaxed md:text-lg ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {_0x1("SWYgeW91IHNlZSB0aGlzIHZpYSB3ZWJzaXRlLCBoZWxsbyE=")}
          <br className="hidden sm:inline" />{" "}
          {_0x1("QW5kIGlmIHlvdSdyZSBzZWVpbmcgdGhpcyBmcm9tIGEgR29vZ2xlIE1hcHMgcmV2aWV3LCBoZWxsbyB0byB5b3UgYXMgd2VsbCE=")}
          <br />
          {_0x1("SSBDUmVhdGUgc29mdHdhcmUgZm9yIGZ1biBhbmQgZm9yIHByb2ZpdCwgYW5kIEknbSBhbHdheXMgbG9va2luZyBmb3IgbmV3IGNoYWxsZW5nZXMgdG8gcHVzaCBteXNlbGYgdG8gbGVhcm4gbmV3IHRoaW5ncy4=".replace("CR", "cr"))}
          <br className="mt-2 block" />
          {_0x1("Rm9yIG1vcmUgYWJvdXQgbWUsIGNoZWNrIG91dCBteSBwb3J0Zm9saW8gYXQ=")}{" "}
          <a
            href={_u1}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-semibold text-cyan-700 underline-offset-4 transition-colors hover:text-cyan-600 hover:underline dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            {_0x1("c291eWFuZGV2LnZlcmNlbC5hcHA=")}
          </a>{" "}
          {_0x1("b3IgbXkgR2l0SHViIGF0")}{" "}
          <a
            href={_u2}
            target="_blank"
            rel="noopener noreferrer"
            className="break-all font-semibold text-cyan-700 underline-offset-4 transition-colors hover:text-cyan-600 hover:underline dark:text-cyan-400 dark:hover:text-cyan-300"
          >
            {_0x1("Z2l0aHViLmNvbS9TYW5pdHlHdXk=")}
          </a>
        </p>

        <p
          className={`mt-8 font-mono text-[11px] text-slate-500 transition-opacity duration-700 delay-500 dark:text-slate-500 sm:mt-10 sm:text-xs ${
            _e ? "opacity-100" : "opacity-0"
          }`}
        >
          {_0x1("eW91IGZvdW5kIHRoZSBzZWNyZXQgcGFnZSENCg==").trim()}
        </p>
      </div>

      <style>{`
        @keyframes _sc_float {
          0% { transform: translateY(105vh) scale(0); opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { transform: translateY(-12vh) scale(1); opacity: 0; }
        }
        @keyframes _sc_glow {
          0%, 100% { text-shadow: 0 0 18px rgba(6,182,212,0.14), 0 0 56px rgba(6,182,212,0.06); }
          50% { text-shadow: 0 0 32px rgba(6,182,212,0.28), 0 0 80px rgba(6,182,212,0.12); }
        }
        @keyframes _sc_wave {
          0%, 100% { transform: rotate(0deg); }
          10% { transform: rotate(14deg); }
          20% { transform: rotate(-8deg); }
          30% { transform: rotate(14deg); }
          40% { transform: rotate(-4deg); }
          50% { transform: rotate(10deg); }
          60% { transform: rotate(0deg); }
        }
        ._sc_f { animation: _sc_float linear infinite; }
        ._sc_g { animation: _sc_glow 3s ease-in-out infinite; }
        ._sc_w { animation: _sc_wave 2s ease-in-out infinite; transform-origin: 70% 70%; }
      `}</style>
    </div>
  );
}