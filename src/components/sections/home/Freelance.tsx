import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Code2,
  Briefcase,
  MessageCircle,
} from "lucide-react";
import { Link } from "react-router-dom";

const SERVICES = [
  "Web Development",
  "Backend Systems",
  "Discord Bots",
  "Automation",
  "Software Development",
];

export default function Freelance() {
  const sectionRef = useRef<HTMLElement>(null);
  const [motionReady, setMotionReady] = useState(false);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }

    const section = sectionRef.current;
    if (!section || !("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMotionReady(true);
          observer.disconnect();
        }
      },
      { threshold: 0.01 },
    );

    observer.observe(section);

    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="freelance"
      ref={sectionRef}
      className={`relative overflow-hidden px-4 py-16 sm:px-6 sm:py-20 md:px-8 md:py-24 lg:px-0 lg:py-28 home-freelance ${
        motionReady ? "home-freelance-animated" : ""
      }`}
    >
      <style>{`
        .home-freelance .home-freelance-reveal {
          opacity: 1;
          transform: none;
        }

        .home-freelance.home-freelance-animated .home-freelance-reveal {
          animation: home-freelance-entrance .65s cubic-bezier(.2,.7,.2,1) both;
        }

        @keyframes home-freelance-entrance {
          from { opacity: 0; transform: translateY(18px); }
          to { opacity: 1; transform: translateY(0); }
        }

        .home-freelance .home-freelance-rule {
          transform: scaleX(1);
          transform-origin: left;
        }

        .home-freelance.home-freelance-animated .home-freelance-rule {
          animation: home-freelance-rule-anim .7s ease both;
        }

        @keyframes home-freelance-rule-anim {
          from { transform: scaleX(0); }
          to { transform: scaleX(1); }
        }

        .home-freelance .home-freelance-card {
          transition: border-color .35s ease, box-shadow .35s ease;
        }

        .home-freelance .home-freelance-card:hover {
          border-color: rgba(96, 165, 250, .45);
          box-shadow: 0 25px 60px -30px rgba(59, 130, 246, .3);
        }

        .home-freelance .home-freelance-link {
          transition: transform .25s cubic-bezier(.2,.7,.2,1), border-color .25s ease, box-shadow .25s ease, background-color .25s ease;
        }

        .home-freelance .home-freelance-link:hover {
          transform: translateY(-3px);
          border-color: rgba(96, 165, 250, .5);
          box-shadow: 0 16px 36px -20px rgba(59, 130, 246, .45);
        }

        .home-freelance .home-freelance-arrow {
          transition: transform .25s ease;
        }

        .home-freelance a:hover .home-freelance-arrow {
          transform: translate(2px, -2px);
        }

        @media (prefers-reduced-motion: reduce) {
          .home-freelance *,
          .home-freelance *::before,
          .home-freelance *::after {
            animation: none !important;
            transition: none !important;
          }
        }
      `}</style>

      <div className="mx-auto max-w-7xl">
        <div className="home-freelance-card relative overflow-hidden rounded-3xl border border-slate-200/80 bg-white/70 p-5 shadow-2xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/70 home-freelance-reveal sm:p-8 md:p-10 lg:p-14">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-brand-accent/10 blur-[90px]" />

          <div className="relative z-10 grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="mb-5 flex flex-wrap items-center gap-2.5 text-[10px] font-bold uppercase tracking-[0.2em] text-brand-accent sm:text-[11px]">
                <span className="h-px w-7 bg-brand-accent" />
                <Briefcase size={14} />
                Freelance & Collaboration
              </div>

              <h2 className="text-3xl font-extrabold leading-[1.08] tracking-[-0.05em] text-slate-900 dark:text-white sm:text-4xl lg:text-5xl">
                Have a project in mind?
                <span className="mt-1 block text-brand-accent">
                  Let's build something.
                </span>
              </h2>

              <div className="home-freelance-rule mt-5 h-0.5 w-16 bg-brand-accent" />

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
                Beyond personal projects, I also take on freelance work.
                Whether you need a website, a custom application, backend
                functionality, or automation, I'm open to discussing your
                ideas and turning them into working solutions.
              </p>

              <div className="mt-7 flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap">
                <Link
                  to="/services"
                  className="home-freelance-link inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-brand-accent bg-brand-accent px-5 py-3 text-center text-sm font-semibold text-white shadow-sm sm:w-auto sm:px-6"
                >
                  <Code2 size={18} className="shrink-0" />
                  <span>Explore My Services</span>
                  <ArrowUpRight
                    size={16}
                    className="home-freelance-arrow shrink-0"
                  />
                </Link>

                <Link
                  to="/#contact"
                  className="home-freelance-link inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3 text-center text-sm font-semibold text-slate-800 dark:border-white/10 dark:bg-slate-900 dark:text-slate-100 sm:w-auto sm:px-6"
                >
                  <MessageCircle size={17} className="shrink-0" />
                  Get in Touch
                </Link>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="rounded-2xl border border-slate-200/80 bg-white/80 p-4 shadow-sm dark:border-white/10 dark:bg-slate-950/40 sm:p-5 md:p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 sm:text-xs">
                    What I Work With
                  </span>

                  <Code2
                    size={19}
                    className="shrink-0 text-brand-accent"
                  />
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {SERVICES.map((service) => (
                    <span
                      key={service}
                      className="max-w-full break-words rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-2 text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300 sm:px-3 sm:text-xs"
                    >
                      {service}
                    </span>
                  ))}
                </div>

                <hr className="mt-6 border-t border-slate-200/80 dark:border-white/10" />

                <p className="mt-4 text-xs leading-relaxed text-slate-500 dark:text-slate-400 sm:text-sm">
                  Every project is different. Let's discuss your requirements,
                  scope, and estimated budget.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
