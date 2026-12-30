import { useState, useEffect } from "react";
import {
  FiArrowRight,
  FiSun,
  FiMoon,
  FiExternalLink,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  FaWhatsapp,
  FaDiscord,
  FaTelegramPlane,
  FaGithub,
  FaUniversity,
  FaWallet,
  FaPaypal,
  FaHeart,
} from "react-icons/fa";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

import logoUrl from "/android-chrome-192x192.png";

type Lang = "en" | "id";
type Currency = "IDR" | "USD";

interface ServiceItem {
  id: string;
  index: string;
  title: Record<Lang, string>;
  description: Record<Lang, string>;
  priceRange: {
    IDR: string;
    USD: string;
  };
  features: Record<Lang, string[]>;
}


const SERVICES: ServiceItem[] = [
  {
    id: "website",
    index: "01",
    title: {
      en: "Website Development",
      id: "Pengembangan Website",
    },
    description: {
      en: "Modern websites for businesses, personal portfolios, landing pages, company profiles, and product showcases. Built with responsive layouts and performance in mind.",
      id: "Website modern untuk bisnis, portofolio pribadi, landing page, company profile, dan katalog produk. Dibangun dengan desain responsif dan memperhatikan performa.",
    },
    priceRange: {
      IDR: "Rp 400rb – Rp 3.5jt",
      USD: "$25 – $220",
    },
    features: {
      en: ["Responsive Layout", "Modern UI/UX", "SEO Fundamentals"],
      id: ["Layout Responsif", "UI/UX Modern", "Dasar SEO"],
    },
  },
  {
    id: "web-app",
    index: "02",
    title: {
      en: "Web Applications & Systems",
      id: "Aplikasi & Sistem Web",
    },
    description: {
      en: "Custom web applications, database-driven systems, management platforms, CRUD operations, authentication, admin dashboards, and REST APIs.",
      id: "Aplikasi web custom, sistem berbasis database, platform manajemen, CRUD, autentikasi, dashboard admin, dan REST API.",
    },
    priceRange: {
      IDR: "Rp 1jt – Rp 10jt",
      USD: "$60 – $650",
    },
    features: {
      en: ["Database Integration", "Authentication", "Backend & API"],
      id: ["Integrasi Database", "Autentikasi", "Backend & API"],
    },
  },
  {
    id: "bot-automation",
    index: "03",
    title: {
      en: "Bots & Automation",
      id: "Bot & Otomatisasi",
    },
    description: {
      en: "Custom Discord bots, interactive commands, moderation features, server utilities, database integration, and automated workflows.",
      id: "Discord bot custom, command interaktif, fitur moderasi, utilitas server, integrasi database, dan alur kerja otomatis.",
    },
    priceRange: {
      IDR: "Rp 200rb – Rp 2.5jt",
      USD: "$15 – $160",
    },
    features: {
      en: ["Custom Commands", "Database Integration", "Automation"],
      id: ["Command Custom", "Integrasi Database", "Otomatisasi"],
    },
  },
  {
    id: "minecraft",
    index: "04",
    title: {
      en: "Minecraft Development",
      id: "Pengembangan Minecraft",
    },
    description: {
      en: "Custom Minecraft plugins, server configuration, gameplay features, plugin troubleshooting, and server optimization for Paper and Spigot.",
      id: "Plugin Minecraft custom, konfigurasi server, fitur gameplay, troubleshooting plugin, dan optimasi server Paper dan Spigot.",
    },
    priceRange: {
      IDR: "Rp 150rb – Rp 1jt",
      USD: "$10 – $65",
    },
    features: {
      en: ["Paper / Spigot", "Custom Features", "Server Configuration"],
      id: ["Paper / Spigot", "Fitur Custom", "Konfigurasi Server"],
    },
  },
  {
    id: "desktop-mobile",
    index: "05",
    title: {
      en: "Desktop & Mobile Applications",
      id: "Aplikasi Desktop & Mobile",
    },
    description: {
      en: "Custom desktop utilities, application prototypes, cross-platform concepts, and mobile MVPs designed around specific project requirements.",
      id: "Utilitas desktop custom, prototipe aplikasi, konsep cross-platform, dan MVP mobile yang dirancang sesuai kebutuhan proyek.",
    },
    priceRange: {
      IDR: "Rp 1jt – Rp 5jt",
      USD: "$60 – $320",
    },
    features: {
      en: ["Custom Functionality", "Modern Interfaces", "Prototype / MVP"],
      id: ["Fungsionalitas Custom", "Antarmuka Modern", "Prototype / MVP"],
    },
  },
  {
    id: "maintenance",
    index: "06",
    title: {
      en: "Maintenance & Technical Support",
      id: "Maintenance & Dukungan Teknis",
    },
    description: {
      en: "Existing project maintenance, bug fixing, feature improvements, deployment assistance, performance checks, and technical troubleshooting.",
      id: "Maintenance proyek, perbaikan bug, peningkatan fitur, bantuan deployment, pengecekan performa, dan troubleshooting teknis.",
    },
    priceRange: {
      IDR: "Rp 100rb – Rp 1jt",
      USD: "$10 – $65",
    },
    features: {
      en: ["Bug Fixes", "Feature Improvements", "Deployment Support"],
      id: ["Perbaikan Bug", "Peningkatan Fitur", "Bantuan Deployment"],
    },
  },
];
   

const PAYMENT_METHODS = [
  {
    name: "GoPay",
    detail: { en: "E-Wallet (Indonesia)", id: "E-Wallet (Indonesia)" },
    icon: FaWallet,
    soon: false,
  },
  {
    name: "DANA",
    detail: { en: "E-Wallet (Indonesia)", id: "E-Wallet (Indonesia)" },
    icon: FaWallet,
    soon: false,
  },
  {
    name: "saweria.co",
    detail: { en: "QRIS & Support Link", id: "QRIS & Link Dukungan" },
    icon: FaHeart,
    soon: false,
  },
  {
    name: "Bank Transfer",
    detail: { en: "BNI / BCA / CIMB", id: "BNI / BCA / CIMB" },
    icon: FaUniversity,
    soon: false,
  },
  {
    name: "TNG",
    detail: { en: "Touch 'n Go eWallet", id: "Touch 'n Go eWallet" },
    icon: FaWallet,
    soon: false,
  },
  {
    name: "PayPal",
    detail: { en: "International Payments", id: "Pembayaran Internasional" },
    icon: FaPaypal,
    soon: true,
  },
];


const COPY = {
  en: {
    navServices: "Services",
    navPromo: "Promo",
    navPayments: "Payments",
    navOpenSource: "Open Source",
    navContact: "Contact",
    heroTitle: "Websites, Apps, Bots &",
    heroAccent: "Digital Solutions",
    heroSub: "Custom websites, web applications, automation tools, and software solutions built around your needs. From concept to deployment, focused on functionality and quality.",
    estimateLabel: "Starting estimate",
    estimateNote: "Final pricing depends on project requirements, complexity, and development scope.",
    inquireBtn: "Discuss Project",
    promoLabel: "LIMITED OFFER",
    promoMain: "30% OFF",
    promoMainSub: "for the first 3 clients",
    promoFriends: "10% OFF",
    promoFriendsSub: "for friends & family",
    promoReferral: "10% OFF",
    promoReferralSub: "for referral clients",
    paymentsTitle: "Supported Payment Methods",
    paymentsSub: "Convenient local and regional payment options for your projects.",
    soonBadge: "Coming Soon",
    ossLabel: "OPEN SOURCE",
    ossTitle: "Explore My Open Source Projects",
    ossDesc: "Discover my public repositories, development tools, web applications, and experiments on GitHub.",
    ossBtn: "Explore GitHub",
    contactTitle: "Get in Touch",
    contactSub: "Have a project in mind? Reach out through your preferred platform.",
    waDesc: "For project inquiries and consultations",
    dcDesc: "Direct messages and community discussions",
    tgDesc: "Quick messaging and file sharing",
    footerTagline: "Build. Break. Learn. Repeat.",
    footerRights: "All rights reserved.",
    trust: [
      { value: "01", label: "Structured Development" },
      { value: "02", label: "Modern & Responsive" },
      { value: "03", label: "Clear Communication" },
      { value: "04", label: "Transparent Pricing" },
    ],

    promoTerms: "PROMOTION TERMS",
    promoTermsList: [
    "Promotions cannot be combined or stacked with other discounts.",
    "Referral discounts require valid referral proof from a previous client.",
    "Friends & family discounts are granted at the developer's discretion.",
    ],

  },
  id: {
    navServices: "Layanan",
    navPromo: "Promo",
    navPayments: "Pembayaran",
    navOpenSource: "Open Source",
    navContact: "Kontak",
    heroTitle: "Website, Aplikasi, Bot &",
    heroAccent: "Solusi Digital",
    heroSub: "Pembuatan website, aplikasi web, tools otomatisasi, dan solusi software sesuai kebutuhanmu. Dari perencanaan hingga deployment, dengan fokus pada fungsionalitas dan kualitas.",
    estimateLabel: "Estimasi mulai dari",
    estimateNote: "Harga akhir menyesuaikan kebutuhan, kompleksitas, dan ruang lingkup proyek.",
    inquireBtn: "Diskusikan Proyek",
    promoLabel: "PROMO TERBATAS",
    promoMain: "DISKON 30%",
    promoMainSub: "untuk 3 klien pertama",
    promoFriends: "DISKON 10%",
    promoFriendsSub: "untuk teman & keluarga",
    promoReferral: "DISKON 10%",
    promoReferralSub: "untuk klien referral",
    paymentsTitle: "Metode Pembayaran",
    paymentsSub: "Pilihan pembayaran lokal dan regional yang praktis untuk proyekmu.",
    soonBadge: "Segera Hadir",
    ossLabel: "OPEN SOURCE",
    ossTitle: "Jelajahi Proyek Open Source Saya",
    ossDesc: "Temukan repositori publik, tools pengembangan, aplikasi web, dan eksperimen kode saya di GitHub.",
    ossBtn: "Jelajahi GitHub",
    contactTitle: "Hubungi Saya",
    contactSub: "Punya ide proyek? Hubungi saya melalui platform pilihanmu.",
    waDesc: "Untuk konsultasi dan pertanyaan proyek",
    dcDesc: "Pesan langsung dan diskusi komunitas",
    tgDesc: "Pesan cepat dan berbagi file",
    footerTagline: "Build. Break. Learn. Repeat.",
    footerRights: "Hak cipta dilindungi.",
    trust: [
      { value: "01", label: "Pengembangan Terstruktur" },
      { value: "02", label: "Modern & Responsif" },
      { value: "03", label: "Komunikasi Jelas" },
      { value: "04", label: "Harga Transparan" },
    ],


    promoTerms: "KETENTUAN PROMO",
    promoTermsList: [
    "Promo tidak dapat digabungkan dengan diskon lainnya.",
    "Diskon referral memerlukan bukti referral yang valid dari klien sebelumnya.",
    "Diskon teman & keluarga diberikan berdasarkan pertimbangan developer.",
    ],

  },
};


function detectLanguage(): Lang {
  if (typeof navigator === "undefined") return "en";
  const candidates = [
    ...(navigator.languages ?? []),
    navigator.language ?? "",
  ].filter(Boolean);

  const isIndonesian = candidates.some((locale) =>
    locale.toLowerCase().startsWith("id")
  );

  return isIndonesian ? "id" : "en";
}

function detectCurrency(): Currency {
  if (typeof Intl === "undefined" || typeof navigator === "undefined") {
    return "USD";
  }

  try {
    const timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone ?? "";
    const idTimeZones = [
      "Asia/Jakarta",
      "Asia/Pontianak",
      "Asia/Makassar",
      "Asia/Jayapura",
    ];
    if (idTimeZones.includes(timeZone)) {
      return "IDR";
    }
  } catch {
    // Ignore timezone detection failure
  }

  const locales = [
    ...(navigator.languages ?? []),
    navigator.language ?? "",
  ].filter(Boolean);

  const isIndonesiaLocale = locales.some((locale) => {
    const normalized = locale.replace("_", "-").toLowerCase();
    return normalized === "id" || normalized.endsWith("-id");
  });

  return isIndonesiaLocale ? "IDR" : "USD";
}

export default function ServicesPage() {
  const [lang, setLang] = useState<Lang>(() => detectLanguage());
  const [currency, setCurrency] = useState<Currency>(() => detectCurrency());
  const [dark, setDark] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    if (dark) {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [dark]);

  useEffect(() => {
    window.scrollTo(0, 0);
    }, []);

  const toggleTheme = () => {
    const nextTheme = !dark;
    setDark(nextTheme);
    document.documentElement.classList.toggle("dark", nextTheme);
    localStorage.setItem("theme", nextTheme ? "dark" : "light");
  };

  const t = COPY[lang];
  const whatsappUrl =
    lang === "en" ? "https://wa.link/3oa828" : "https://wa.link/1d7mwg";

  return (
    <div className="min-h-screen bg-brand-lightBg font-sans text-slate-900 antialiased transition-colors duration-300 dark:bg-brand-darkBg dark:text-slate-100">
      <header className="fixed left-0 right-0 top-0 z-50 px-3 py-3 sm:px-5 sm:py-3.5">
        <nav className="mx-auto flex min-h-[58px] max-w-6xl items-center justify-between gap-2.5 rounded-2xl border border-slate-200/80 bg-white/80 px-3.5 py-2 shadow-xl backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/80 sm:min-h-[60px] sm:gap-4 sm:px-4">
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">
        <Link
            to="/"
            className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-xl border border-brand-accent/30 bg-brand-accent/10 px-2.5 text-xs font-semibold text-brand-accent transition hover:bg-brand-accent hover:text-white sm:h-10 sm:gap-2 sm:px-3 sm:text-sm"
        >
            <ArrowLeft size={16} />
            <span className="max-sm:hidden">Home</span>
        </Link>

        <a
            href="#top"
            className="flex min-w-0 shrink-0 items-center gap-2.5 text-base font-bold tracking-tight transition hover:opacity-90 sm:text-lg"
        >
            <span className="max-sm:hidden flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-brand-accent/40 bg-brand-accent/10 shadow-sm">
            <img
                src={logoUrl}
                alt="Souyan"
                className="h-full w-full object-cover"
            />
            </span>

            <span className="max-sm:hidden truncate font-semibold text-slate-900 dark:text-white sm:inline">
            Souyan<span className="font-extrabold text-brand-accent">Dev</span>
            </span>
        </a>
        </div>

          <div className="ml-auto hidden items-center gap-1 lg:flex">
            {[
              { href: "#services", label: t.navServices },
              { href: "#promo", label: t.navPromo },
              { href: "#payments", label: t.navPayments },
              { href: "#open-source", label: t.navOpenSource },
              { href: "#contact", label: t.navContact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-xs font-semibold text-slate-600 transition hover:bg-brand-accent/10 hover:text-brand-accent dark:text-slate-300 dark:hover:text-white"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex h-9 items-center rounded-xl border border-slate-200/80 bg-slate-50/50 p-0.5 dark:border-white/10 dark:bg-slate-800/50 sm:h-10"
            >
              {(["en", "id"] as Lang[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={lang === option}
                  onClick={() => setLang(option)}
                  className={`h-full rounded-lg px-2 text-[11px] font-bold uppercase tracking-wide transition sm:px-2.5 ${
                    lang === option
                      ? "bg-brand-accent text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Currency"
              className="inline-flex h-9 items-center rounded-xl border border-slate-200/80 bg-slate-50/50 p-0.5 dark:border-white/10 dark:bg-slate-800/50 sm:h-10"
            >
              {(["IDR", "USD"] as Currency[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  aria-pressed={currency === option}
                  onClick={() => setCurrency(option)}
                  className={`h-full rounded-lg px-2 text-[11px] font-bold tracking-wide transition sm:px-2.5 ${
                    currency === option
                      ? "bg-brand-accent text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={
                dark ? "Switch to light theme" : "Switch to dark theme"
              }
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/50 text-slate-700 transition duration-200 hover:scale-105 hover:bg-brand-accent/10 dark:border-white/10 dark:bg-slate-800/50 dark:text-slate-200 sm:h-10 sm:w-10"
            >
              {dark ? (
                <FiSun size={17} className="text-amber-400" />
              ) : (
                <FiMoon size={17} className="text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle Navigation Menu"
              aria-expanded={menuOpen}
              className="flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200/80 bg-slate-50/50 text-slate-700 transition dark:border-white/10 dark:bg-slate-800/50 dark:text-slate-200 lg:hidden"
            >
              {menuOpen ? <FiX size={18} /> : <FiMenu size={18} />}
            </button>
          </div>
        </nav>

        {menuOpen && (
          <div className="mx-auto mt-2 max-w-6xl rounded-2xl border border-slate-200/80 bg-white/95 p-3 shadow-2xl backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95 lg:hidden">
            <div className="flex flex-col gap-1">
              {[
                { href: "#services", label: t.navServices },
                { href: "#promo", label: t.navPromo },
                { href: "#payments", label: t.navPayments },
                { href: "#open-source", label: t.navOpenSource },
                { href: "#contact", label: t.navContact },
              ].map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm font-semibold text-slate-700 transition hover:bg-brand-accent/10 hover:text-brand-accent dark:text-slate-200 dark:hover:text-white"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </div>
        )}
      </header>

      <main
        id="top"
        className="mx-auto max-w-6xl scroll-mt-28 px-4 pb-20 pt-28 sm:px-6 sm:pt-32 lg:px-8"
        >
        <section className="max-w-5xl">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {t.heroTitle}{" "}
            <span className="text-brand-accent">{t.heroAccent}</span>
          </h1>

          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600 dark:text-slate-400 sm:text-base">
            {t.heroSub}
          </p>
        </section>

        <section
          id="services"
          className="mt-12 grid scroll-mt-24 grid-cols-1 gap-5 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3"
        >
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-brand-accent/60 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/20"
            >
              <div>
                <span className="text-xs font-bold tracking-wider text-brand-accent">
                  {service.index}
                </span>

                <h2 className="mt-2 text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {service.title[lang]}
                </h2>

                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
                  {service.description[lang]}
                </p>

                <ul className="mt-4 flex flex-wrap gap-1.5">
                  {service.features[lang].map((feature) => (
                    <li
                      key={feature}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 text-[11px] font-medium text-slate-700 dark:border-slate-700/80 dark:bg-slate-800/70 dark:text-slate-300"
                    >
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex items-end justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <div>
                  <span className="block text-[11px] font-medium uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    {t.estimateLabel}
                  </span>
                  <span className="text-sm font-bold tracking-tight text-slate-900 dark:text-white sm:text-base">
                    {service.priceRange[currency]}
                  </span>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-brand-accent transition-transform duration-200 group-hover:translate-x-1"
                >
                  <span>{t.inquireBtn}</span>
                  <FiArrowRight size={14} />
                </a>
              </div>
            </article>
          ))}
        </section>

        <p className="mt-3 text-right text-xs font-medium text-slate-500 dark:text-slate-400">
          * {t.estimateNote}
        </p>

        <section
          id="promo"
          className="mt-14 scroll-mt-24 rounded-xl border border-brand-accent/30 bg-white p-6 shadow-md transition-colors duration-200 dark:border-brand-accent/30 dark:bg-slate-900/80 dark:shadow-black/25 sm:p-8"
        >
          <div className="grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <span className="relative inline-block overflow-hidden rounded-md px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest bg-gradient-to-br from-rose-600 to-rose-500 text-white [animation:redPromoGlow_2.5s_ease-in-out_infinite]">
                <span className="absolute inset-x-0 top-0 h-px bg-white/40" />
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent [animation:shimmer_3s_ease-in-out_infinite]" />
                <span className="relative">{t.promoLabel}</span>
              </span>
              <div className="mt-2 text-4xl font-extrabold tracking-tight text-brand-accent sm:text-5xl">
                {t.promoMain}
              </div>
              <p className="mt-1 text-sm font-medium text-slate-600 dark:text-slate-300">
                {t.promoMainSub}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 border-t border-slate-200 pt-5 dark:border-slate-800 sm:grid-cols-2 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {t.promoFriends}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {t.promoFriendsSub}
                </div>
              </div>

              <div className="rounded-lg border border-slate-200 bg-slate-50 p-4 shadow-sm dark:border-slate-800 dark:bg-slate-950/60">
                <div className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                  {t.promoReferral}
                </div>
                <div className="mt-0.5 text-xs text-slate-600 dark:text-slate-400">
                  {t.promoReferralSub}
                </div>
              </div>
            </div>
          </div>
        </section>


        <div className="mt-4 rounded-lg border border-slate-200 bg-slate-50/80 p-4 dark:border-slate-800 dark:bg-slate-900/50">
        <h3 className="text-xs font-bold tracking-wider text-slate-700 dark:text-slate-300">
            {t.promoTerms}
        </h3>

        <ul className="mt-2 space-y-1.5">
            {t.promoTermsList.map((term, index) => (
            <li
                key={index}
                className="flex gap-2 text-xs leading-relaxed text-slate-500 dark:text-slate-400"
            >
                <span className="shrink-0 text-brand-accent">•</span>
                {term}
            </li>
            ))}
        </ul>
        </div>


        <section className="mt-6 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {t.trust.map((item) => (
            <div
              key={item.label}
              className="rounded-xl border border-slate-200 bg-white px-4 py-4 shadow-sm dark:border-slate-800 dark:bg-slate-900/65 dark:shadow-black/20"
            >
              <span className="text-xs font-bold tracking-wider text-brand-accent">
                {item.value}
              </span>
              <div className="mt-1 text-xs font-semibold text-slate-800 dark:text-slate-200 sm:text-sm">
                {item.label}
              </div>
            </div>
          ))}
        </section>

        <section id="payments" className="mt-14 scroll-mt-24">
          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.paymentsTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.paymentsSub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {PAYMENT_METHODS.map((method) => {
              const Icon = method.icon;
              return (
                <div
                  key={method.name}
                  className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent/50 hover:shadow-md dark:border-slate-800 dark:bg-slate-900/70 dark:shadow-black/20"
                >
                  <div className="flex items-center gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-brand-accent dark:border-slate-700/80 dark:bg-slate-800/80">
                      <Icon size={18} />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-900 dark:text-white">
                        {method.name}
                      </div>
                      <div className="text-xs text-slate-500 dark:text-slate-400">
                        {method.detail[lang]}
                      </div>
                    </div>
                  </div>

                  {method.soon && (
                    <span className="relative inline-block overflow-hidden rounded-full border border-rose-200/60 bg-gradient-to-br from-rose-100/80 to-rose-50/60 px-2.5 py-0.5 text-[11px] font-semibold text-rose-600 shadow-[0_0_12px_rgba(244,63,94,0.15),0_0_24px_rgba(244,63,94,0.08)] dark:border-rose-700/50 dark:from-rose-900/40 dark:to-rose-800/20 dark:text-rose-300 dark:shadow-[0_0_12px_rgba(244,63,94,0.2),0_0_24px_rgba(244,63,94,0.1)] [animation:soonPulse_4s_ease-in-out_infinite]"><span className="relative">{t.soonBadge}</span></span>   
                  )}
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="open-source"
          className="mt-14 flex scroll-mt-24 flex-col items-start justify-between gap-6 rounded-xl border border-slate-200 bg-white p-6 shadow-md dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/20 sm:flex-row sm:items-center sm:p-8"
        >
          <div className="max-w-xl">
            <span className="text-[11px] font-bold uppercase tracking-widest text-brand-accent">
              {t.ossLabel}
            </span>
            <h2 className="mt-1.5 text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
              {t.ossTitle}
            </h2>
            <p className="mt-1.5 text-sm leading-relaxed text-slate-600 dark:text-slate-400">
              {t.ossDesc}
            </p>
          </div>

          <a
            href="https://github.com/SanityGuy"
            target="_blank"
            rel="noreferrer"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg border border-brand-accent/40 bg-brand-accent/10 px-5 py-2.5 text-sm font-semibold text-brand-accent shadow-sm transition-all duration-200 hover:border-brand-accent hover:bg-brand-accent hover:text-white hover:shadow-md"
          >
            <FaGithub size={16} />
            <span>{t.ossBtn}</span>
            <FiExternalLink
              size={14}
              className="transition-transform duration-200 group-hover:translate-x-0.5"
            />
          </a>
        </section>

        <section id="contact" className="mt-14 scroll-mt-24">
          <div className="mb-5">
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-3xl">
              {t.contactTitle}
            </h2>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400">
              {t.contactSub}
            </p>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/20"
            >
              <div className="flex items-center gap-3.5">
                <FaWhatsapp
                  size={21}
                  className="shrink-0 text-brand-accent"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    WhatsApp ({lang.toUpperCase()})
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.waDesc}
                  </div>
                </div>
              </div>
              <FiArrowRight
                size={16}
                className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand-accent"
              />
            </a>

            <a
              href="https://discord.com/users/1436726212301947010/"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/20"
            >
              <div className="flex items-center gap-3.5">
                <FaDiscord
                  size={21}
                  className="shrink-0 text-brand-accent"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    Discord
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.dcDesc}
                  </div>
                </div>
              </div>
              <FiArrowRight
                size={16}
                className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand-accent"
              />
            </a>

            <a
              href="https://t.me/souyanka404"
              target="_blank"
              rel="noreferrer"
              className="group flex items-center justify-between rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-accent hover:shadow-lg dark:border-slate-800 dark:bg-slate-900/75 dark:shadow-black/20"
            >
              <div className="flex items-center gap-3.5">
                <FaTelegramPlane
                  size={21}
                  className="shrink-0 text-brand-accent"
                />
                <div>
                  <div className="text-sm font-bold text-slate-900 dark:text-white sm:text-base">
                    Telegram
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    {t.tgDesc}
                  </div>
                </div>
              </div>
              <FiArrowRight
                size={16}
                className="shrink-0 text-slate-400 transition-all duration-200 group-hover:translate-x-1 group-hover:text-brand-accent"
              />
            </a>
          </div>
        </section>
      </main>

      <footer className="border-t border-slate-200 bg-white/80 dark:border-slate-800/80 dark:bg-slate-950/70">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <div className="text-sm font-extrabold tracking-tight text-slate-900 dark:text-white">
              SOUYAN<span className="ml-[2px] text-brand-accent">DEV</span>
            </div>
            <div className="mt-1 text-xs font-medium text-slate-500 dark:text-slate-400">
              {t.footerTagline}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-3 text-xs text-slate-500 dark:text-slate-400">
            <a
              href="https://github.com/SanityGuy"
              target="_blank"
              rel="noreferrer"
              className="transition-colors hover:text-brand-accent"
            >
              github.com/SanityGuy
            </a>
            <span>•</span>
            <span>
              © {new Date().getFullYear()} Souyan Dev. {t.footerRights}
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}