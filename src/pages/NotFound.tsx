import { useEffect as _a, useMemo as _b, useState as _c } from "react";
import { Link as _d } from "react-router-dom";

const _0x1 = (s: string) => atob(s);
const _0x2 = (n: number, s: number) =>
  Array.from({ length: n }, (_, k) => ({
    i: k,
    l: ((k * 37 + s * 13) % 97) + 1.5,
    d: ((k * 19 + s * 7) % 80) / 10,
    t: 6 + ((k * 29 + s * 11) % 90) / 10,
    w: 1.5 + ((k * 13 + s * 5) % 25) / 10,
  }));

export default function NotFound() {
  const [_e, _f] = _c(false);
  const _g = _b(() => _0x2(28, 3), []);

  _a(() => {
    const _h = setTimeout(() => _f(true), 90);
    return () => clearTimeout(_h);
  }, []);

  return (
    <div className="relative flex min-h-dvh w-full items-center justify-center overflow-hidden bg-slate-100 px-4 py-12 text-slate-900 dark:bg-slate-950 dark:text-slate-100 sm:px-8 sm:py-16 lg:px-20">
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(15,23,42,.05)_1px,transparent_1px),linear-gradient(90deg,rgba(15,23,42,.05)_1px,transparent_1px)] bg-[size:44px_44px] dark:bg-[linear-gradient(rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,.04)_1px,transparent_1px)] sm:bg-[size:60px_60px]" />

      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {_g.map((_i) => (
          <span
            key={_i.i}
            className="absolute rounded-full bg-red-500/20 dark:bg-red-500/25 _nf_f"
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

      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[260px] w-[260px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-red-500/10 blur-[80px] dark:bg-red-500/[0.06] sm:h-[420px] sm:w-[420px] sm:blur-[110px]" />

      <div className="relative z-10 w-full max-w-xl text-center sm:max-w-2xl">
        <h1
          className={`select-none text-6xl font-extrabold tracking-tight text-slate-900 transition-all duration-700 dark:text-white sm:text-8xl md:text-9xl lg:text-[10rem] leading-none ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          <span className="block _nf_g">{_0x1("NDA0")}</span>
        </h1>

        <p
          className={`mt-4 text-base font-medium text-slate-600 transition-all duration-700 delay-150 dark:text-slate-400 sm:mt-5 sm:text-xl ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {_0x1("dGhpcyBwYWdlIGRvZXNuJ3QgZXhpc3Q=")}
        </p>

        <div
          className={`mx-auto mt-5 h-px w-20 bg-gradient-to-r from-transparent via-red-500/60 to-transparent transition-all duration-700 delay-200 dark:via-red-500/45 sm:mt-6 sm:w-28 ${
            _e ? "scale-x-100 opacity-100" : "scale-x-0 opacity-0"
          }`}
        />

        <p
          className={`mx-auto mt-5 max-w-md text-xs leading-relaxed text-slate-600 transition-all duration-700 delay-300 dark:text-slate-400 sm:mt-6 sm:text-sm sm:leading-relaxed ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
        >
          {_0x1("WW91J3ZlIHdhbmRlcmVkIGludG8gdGhlIHZvaWQu")}
          <br />
          {_0x1("VGhlIHBhZ2UgeW91J3JlIGxvb2tpbmcgZm9yIGhhcyBiZWVuIGxvc3QgdG8gdGhlIGRpZ2l0YWwgYWJ5c3Mu")}
        </p>

        <_d
          to="/"
          className={`mt-8 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white/85 px-5 py-2.5 text-xs font-medium text-slate-800 shadow-sm backdrop-blur-sm transition-all duration-300 hover:border-red-400/60 hover:bg-white hover:text-slate-950 dark:border-slate-700/80 dark:bg-slate-900/75 dark:text-slate-200 dark:hover:border-slate-500 dark:hover:bg-slate-800 dark:hover:text-white sm:mt-10 sm:px-6 sm:py-3 sm:text-sm ${
            _e ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
          }`}
          style={{ transitionDelay: _e ? "350ms" : "0ms" }}
        >
          {_0x1("4oaQIGJhY2sgdG8gc2FmZXR5")}
        </_d>

        <p
          className={`mt-8 font-mono text-[11px] text-slate-400 transition-opacity duration-700 delay-500 dark:text-slate-600 sm:mt-10 sm:text-xs ${
            _e ? "opacity-100" : "opacity-0"
          }`}
        >
          {_0x1("ZXJyb3IgY29kZTogNDA0IHwgbm90IGZvdW5k")}
        </p>
      </div>

      <style>{`
        @keyframes _nf_float {
          0% { transform: translateY(105vh) scale(0); opacity: 0; }
          12% { opacity: 1; }
          88% { opacity: 1; }
          100% { transform: translateY(-12vh) scale(1); opacity: 0; }
        }
        @keyframes _nf_glow {
          0%, 100% { text-shadow: 0 0 24px rgba(239,68,68,0.14), 0 0 64px rgba(239,68,68,0.06); }
          50% { text-shadow: 0 0 42px rgba(239,68,68,0.28), 0 0 96px rgba(239,68,68,0.12); }
        }
        ._nf_f { animation: _nf_float linear infinite; }
        ._nf_g { animation: _nf_glow 3s ease-in-out infinite; }
      `}</style>
    </div>
  );
}