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
      en: "Website",
      id: "Website",
    },
    description: {
      en: "Landing pages, business sites, MSMEs, company profiles, product catalogs, and more.",
      id: "Landing page, bisnis, UMKM, company profile, katalog produk, dan lainnya.",
    },
    priceRange: {
      IDR: "Rp 350rb - Rp 2.5jt",
      USD: "$35 - $220",
    },
    features: {
      en: ["Responsive Design", "Fast Loading", "SEO Ready"],
      id: ["Desain Responsif", "Loading Cepat", "Siap SEO"],
    },
  },
  {
    id: "web-app",
    index: "02",
    title: {
      en: "Web & App",
      id: "Web & App",
    },
    description: {
      en: "CRUD systems, dashboards, APIs, full-stack platforms, and custom web applications.",
      id: "CRUD system, dashboard, API, full-stack, dan custom app.",
    },
    priceRange: {
      IDR: "Rp 1jt - Rp 7.5jt",
      USD: "$95 - $650",
    },
    features: {
      en: ["Auth & Database", "REST API", "Admin Dashboard"],
      id: ["Auth & Database", "REST API", "Dashboard Admin"],
    },
  },
  {
    id: "bot-automation",
    index: "03",
    title: {
      en: "Bot & Automation",
      id: "Bot & Automation",
    },
    description: {
      en: "Discord bots, moderation tools, interactive commands, database integration, and more.",
      id: "Discord bot, moderasi, interaktif, database, dan lainnya.",
    },
    priceRange: {
      IDR: "Rp 200rb - Rp 1.5jt",
      USD: "$20 - $140",
    },
    features: {
      en: ["Custom Commands", "Database Support", "24/7 Host Ready"],
      id: ["Command Custom", "Dukungan Database", "Siap Hosting 24/7"],
    },
  },
  {
    id: "minecraft",
    index: "04",
    title: {
      en: "Minecraft",
      id: "Minecraft",
    },
    description: {
      en: "Custom plugins, server setup, configuration, optimization, bug fixes, and more.",
      id: "Plugin custom, server setup, konfigurasi, perbaikan, dan lainnya.",
    },
    priceRange: {
      IDR: "Rp 150rb - Rp 1.2jt",
      USD: "$15 - $110",
    },
    features: {
      en: ["Paper / Spigot", "Full Config", "Lag Optimization"],
      id: ["Paper / Spigot", "Konfigurasi Penuh", "Optimasi Server"],
    },
  },
  {
    id: "desktop-mobile",
    index: "05",
    title: {
      en: "Desktop & Mobile App",
      id: "Desktop & Mobile App",
    },
    description: {
      en: "Cross-platform desktop applications, mobile app prototypes, and custom utilities.",
      id: "Aplikasi desktop, mobile (prototype), dan lainnya.",
    },
    priceRange: {
      IDR: "Rp 1.5jt - Rp 8jt",
      USD: "$140 - $700",
    },
    features: {
      en: ["Modern UI", "Prototype / MVP", "Clean Codebase"],
      id: ["UI Modern", "Prototype / MVP", "Kode Rapi"],
    },
  },
  {
    id: "maintenance",
    index: "06",
    title: {
      en: "Maintenance",
      id: "Maintenance",
    },
    description: {
      en: "Bug fixes, feature updates, deployment setup, and technical troubleshooting.",
      id: "Bug fix, update fitur, deploy, dan troubleshooting.",
    },
    priceRange: {
      IDR: "Rp 100rb - Rp 1jt",
      USD: "$15 - $95",
    },
    features: {
      en: ["Quick Fixes", "Deployment", "Performance Check"],
      id: ["Perbaikan Cepat", "Deployment", "Cek Performa"],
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
    heroSub: "From business websites to custom Minecraft plugins, built cleanly and reliably. Your idea, our digital solution.",
    estimateLabel: "Estimated range",
    estimateNote: "Prices are estimates and depend on project scope.",
    inquireBtn: "Discuss",
    promoLabel: "LIMITED OFFER",
    promoMain: "30% OFF",
    promoMainSub: "for the first 3 clients",
    promoFriends: "10% OFF",
    promoFriendsSub: "for friends & family",
    promoReferral: "10% OFF",
    promoReferralSub: "for referral clients",
    paymentsTitle: "Supported Payment Methods",
    paymentsSub: "Flexible local and regional payment options for smooth transactions.",
    soonBadge: "Not Yet",
    ossLabel: "OPEN SOURCE",
    ossTitle: "Interested in my open source?",
    ossDesc: "Explore my public repositories, tools, web apps, and experiments on GitHub.",
    ossBtn: "View GitHub",
    contactTitle: "Quick Contacts",
    contactSub: "Reach out directly on your preferred platform for a fast response.",
    waDesc: "Fastest reply for project inquiries",
    dcDesc: "Direct message or server discussions",
    tgDesc: "Quick chat & file sharing",
    footerTagline: "Build. Break. Learn. Repeat",
    footerRights: "All rights reserved.",
    trust: [
      { value: "01", label: "Structured Workflow" },
      { value: "02", label: "Modern & Responsive" },
      { value: "03", label: "Clear & Fast Comms" },
      { value: "04", label: "Fair & Transparent" },
    ],
  },
  id: {
    navServices: "Layanan",
    navPromo: "Promo",
    navPayments: "Pembayaran",
    navOpenSource: "Open Source",
    navContact: "Kontak",
    heroTitle: "Pembuatan Website, Aplikasi, Bot &",
    heroAccent: "Solusi Digital Lainnya",
    heroSub: "Dari website bisnis sampai plugin Minecraft, semua bisa. Ide kamu, solusi digital kami.",
    estimateLabel: "Estimasi harga",
    estimateNote: "Harga masih estimasi dan menyesuaikan tingkat kesulitan proyek.",
    inquireBtn: "Konsultasi",
    promoLabel: "PROMO SPESIAL",
    promoMain: "30% OFF",
    promoMainSub: "untuk 3 klien pertama",
    promoFriends: "10% OFF",
    promoFriendsSub: "untuk teman & keluarga",
    promoReferral: "10% OFF",
    promoReferralSub: "untuk klien referral",
    paymentsTitle: "Metode Pembayaran",
    paymentsSub: "Pilihan pembayaran lokal dan regional yang fleksibel dan mudah.",
    soonBadge: "Belum Ada",
    ossLabel: "OPEN SOURCE",
    ossTitle: "Tertarik dengan proyek open source saya?",
    ossDesc: "Lihat repositori publik, tools, aplikasi web, dan eksperimen kode saya di GitHub.",
    ossBtn: "Buka GitHub",
    contactTitle: "Kontak Cepat",
    contactSub: "Hubungi langsung lewat platform pilihanmu untuk respon lebih cepat.",
    waDesc: "Respon paling cepat untuk tanya proyek",
    dcDesc: "Direct message atau diskusi server",
    tgDesc: "Chat cepat & kirim file",
    footerTagline: "Build. Break. Learn. Repeat",
    footerRights: "Hak cipta dilindungi.",
    trust: [
      { value: "01", label: "Pengerjaan Terstruktur" },
      { value: "02", label: "Desain Modern & Responsif" },
      { value: "03", label: "Komunikasi Jelas & Cepat" },
      { value: "04", label: "Harga Ramah & Transparan" },
    ],
  },
};

export default function ServicesPage() {
  const [lang, setLang] = useState<Lang>("en");
  const [currency, setCurrency] = useState<Currency>("IDR");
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

  const t = COPY[lang];
  const whatsappUrl =
    lang === "en" ? "https://wa.link/3oa828" : "https://wa.link/1d7mwg";

  return (
    <div className="min-h-screen bg-brand-lightBg font-sans text-slate-900 antialiased transition-colors duration-300 dark:bg-brand-darkBg dark:text-slate-100">
      <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-brand-lightBg/90 shadow-sm backdrop-blur-md transition-colors duration-300 dark:border-slate-800/80 dark:bg-brand-darkBg/90">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <a
            href="#top"
            className="shrink-0 text-base font-extrabold tracking-tight text-slate-900 transition-opacity hover:opacity-80 dark:text-white sm:text-lg"
          >
            SOUYAN<span className="ml-[2px] text-brand-accent">DEV</span>
          </a>

          <nav className="hidden items-center gap-6 md:flex">
            <a
              href="#services"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent dark:text-slate-300 dark:hover:text-brand-accent"
            >
              {t.navServices}
            </a>
            <a
              href="#promo"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent dark:text-slate-300 dark:hover:text-brand-accent"
            >
              {t.navPromo}
            </a>
            <a
              href="#payments"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent dark:text-slate-300 dark:hover:text-brand-accent"
            >
              {t.navPayments}
            </a>
            <a
              href="#open-source"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent dark:text-slate-300 dark:hover:text-brand-accent"
            >
              {t.navOpenSource}
            </a>
            <a
              href="#contact"
              className="text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent dark:text-slate-300 dark:hover:text-brand-accent"
            >
              {t.navContact}
            </a>
          </nav>

          <div className="flex items-center gap-1.5 sm:gap-2">
            <div
              role="group"
              aria-label="Language"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {(["en", "id"] as Lang[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setLang(option)}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold uppercase tracking-wide transition-all duration-200 sm:px-2.5 ${
                    lang === option
                      ? "bg-brand-accent text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <div
              role="group"
              aria-label="Currency"
              className="inline-flex items-center rounded-lg border border-slate-200 bg-white p-0.5 shadow-sm dark:border-slate-800 dark:bg-slate-900"
            >
              {(["IDR", "USD"] as Currency[]).map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => setCurrency(option)}
                  className={`rounded-md px-2 py-1 text-[11px] font-bold tracking-wide transition-all duration-200 sm:px-2.5 ${
                    currency === option
                      ? "bg-brand-accent text-white shadow-sm"
                      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setDark((prev) => !prev)}
              aria-label="Toggle theme"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors duration-200 hover:border-brand-accent hover:text-brand-accent dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            >
              {dark ? <FiSun size={15} /> : <FiMoon size={15} />}
            </button>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-label="Toggle menu"
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-slate-700 shadow-sm transition-colors duration-200 hover:border-brand-accent hover:text-brand-accent dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 md:hidden"
            >
              {menuOpen ? <FiX size={16} /> : <FiMenu size={16} />}
            </button>
          </div>
        </div>

        {menuOpen && (
          <nav className="border-t border-slate-200 bg-brand-lightBg px-4 py-3 dark:border-slate-800 dark:bg-brand-darkBg md:hidden">
            <div className="flex flex-col gap-1.5">
              <a
                href="#services"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {t.navServices}
              </a>
              <a
                href="#promo"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {t.navPromo}
              </a>
              <a
                href="#payments"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {t.navPayments}
              </a>
              <a
                href="#open-source"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {t.navOpenSource}
              </a>
              <a
                href="#contact"
                onClick={() => setMenuOpen(false)}
                className="rounded-lg px-2.5 py-2 text-sm font-medium text-slate-700 hover:bg-slate-200/60 dark:text-slate-200 dark:hover:bg-slate-800/60"
              >
                {t.navContact}
              </a>
            </div>
          </nav>
        )}
      </header>

      <main
        id="top"
        className="mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pt-20 lg:px-8"
      >
        <section className="max-w-3xl">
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
              <span className="inline-block rounded-md bg-brand-accent2/10 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-widest text-brand-accent2">
                {t.promoLabel}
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
                    <span className="rounded-full border border-rose-200 bg-rose-100/70 px-2.5 py-0.5 text-[11px] font-semibold text-red-600 dark:border-rose-700 dark:bg-rose-800/30 dark:text-red-300">
                      {t.soonBadge}
                    </span>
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