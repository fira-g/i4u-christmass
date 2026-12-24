import { useEffect, useRef, useState } from "react";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Gift,
  Send,
  MessageCircle,
  Share2,
  User,
} from "lucide-react";
import { campaign as c, children, familyItems } from "./data/campaign";
import { translations } from "./data/translations";

const saved = () => {
  try {
    return localStorage.getItem("lang") === "am" ? "am" : "en";
  } catch {
    return "en";
  }
};

export default function App() {
  const [lang, setLang] = useState<"en" | "am">(saved);
  const [status, setStatus] = useState("");
  const t = translations[lang];
  const track = useRef<HTMLDivElement>(null);
  const slide = (dir: number) =>
    track.current?.scrollBy({
      left: dir * (track.current.firstElementChild!.clientWidth + 20),
      behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  const total = familyItems
    .reduce((sum, f) => sum + f.amount, 0)
    .toLocaleString();
  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      localStorage.setItem("lang", lang);
    } catch {}
  }, [lang]);
  const url = c.siteUrl || window.location.href.split("#")[0];
  const e = encodeURIComponent;
  const copy = async (value: string, key: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setStatus(key);
    } catch {
      setStatus("fail");
    }
    setTimeout(() => setStatus(""), 3000);
  };
  const stats = (
    [
      [t.raised, c.raisedETB],
      [t.target, c.targetETB],
      [t.fams, c.familiesSupported],
      [t.wishes, c.wishesFulfilled],
    ] as const
  ).filter((s) => s[1] !== null);
  const pct =
    c.targetETB && c.raisedETB !== null
      ? Math.min(100, Math.round((c.raisedETB / c.targetETB) * 100))
      : null;

  return (
    <>
      <nav className="sticky top-0 z-10 bg-forest text-cream flex justify-between items-center px-5 py-3">
        <strong>
          I4U <span className="font-normal text-sm">AASTU ECSF</span>
        </strong>
        <button
          className="min-h-11 px-3 underline"
          onClick={() => setLang(lang === "en" ? "am" : "en")}
        >
          {lang === "en" ? "አማርኛ" : "English"}
        </button>
      </nav>
      <main>
        <header
          className="bg-forest text-cream bg-cover bg-center"
          style={
            c.heroImage
              ? {
                  backgroundImage: `linear-gradient(#174B35cc,#174B35cc),url(${c.heroImage})`,
                }
              : undefined
          }
        >
          <div className="wrap">
            <h1 className="text-[clamp(2.4rem,8vw,4.75rem)] max-w-3xl">
              {t.title}
            </h1>
            <p className="max-w-xl my-7 text-lg">{t.lead}</p>
            <div className="flex flex-wrap gap-3">
              <a className="btn solid" href="#give">
                <Gift size={20} />
                {t.give}
              </a>
              <a className="btn" href="#children">
                {t.explore}
              </a>
            </div>
          </div>
        </header>

        <section className="wrap max-w-3xl!">
          <h2>{t.whyT}</h2>
          <p className="text-xl">{t.why}</p>
        </section>

        <section id="children" className="wrap">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
            <h2 className="mb-0!">{t.kidsT}</h2>
            <div className="flex gap-2 text-forest">
              <button
                className="btn"
                aria-label={t.prev}
                onClick={() => slide(-1)}
              >
                <ChevronLeft />
              </button>
              <button
                className="btn"
                aria-label={t.next}
                onClick={() => slide(1)}
              >
                <ChevronRight />
              </button>
            </div>
          </div>
          <div
            ref={track}
            tabIndex={0}
            aria-label={t.kidsT}
            className="flex gap-5 overflow-x-auto snap-x snap-mandatory pb-4"
          >
            {children.map((k) => (
              <article
                key={k.id}
                className="tag flex flex-col shrink-0 snap-start w-[78%] sm:w-[44%] lg:w-[30%]"
              >
                {k.photo ? (
                  <img
                    src={k.photo}
                    alt={k.name}
                    loading="lazy"
                    className="aspect-[4/5] object-cover w-full"
                  />
                ) : (
                  <div className="aspect-[4/5] bg-cream grid place-content-center justify-items-center text-forest">
                    <User size={44} />
                    {t.photo}
                  </div>
                )}
                <h3 className="text-2xl mt-3">{k.name}</h3>
                <p className="text-sm">
                  {t.age} {k.age}
                </p>
                <p className="my-3 text-forest grow">
                  <span className="block text-sm text-ink">
                    {t.wishL}
                    {k.byMother && `. ${t.mother}`}
                  </span>
                  <p className="text-black">
                    My name is {k.name}. My wish for this Christmas is{" "}
                    <span
                      className="text-xl text-forest"
                      lang={k.am ? "am" : undefined}
                    >
                      {k.wish ? t[k.wish] : k.am || t.pending}
                    </span>
                  </p>
                </p>
                <a className="btn text-berry" href="#give">
                  {t.help}
                </a>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-white">
          <div className="wrap">
            <h2>{t.famT}</h2>
            <p className="max-w-2xl mb-8">{t.fam.replace("{total}", total)}</p>
            <ul className="border-t-2 border-gold">
              {familyItems.map((f) => (
                <li
                  key={f.en}
                  className="flex flex-wrap items-center gap-3 py-5 border-b-2 border-gold"
                >
                  <div className="grow">
                    <p className="text-2xl">{f[lang]}</p>
                    {lang === "en" && (
                      <p className="text-sm" lang="am">
                        {f.am}
                      </p>
                    )}
                  </div>
                  <strong className="text-2xl text-forest">
                    {f.amount.toLocaleString()} {t.etb}
                  </strong>
                  <a className="btn text-berry" href="#give">
                    {t.contribute}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {stats.length > 0 && (
          <section className="wrap">
            <h2>{t.progT}</h2>
            <dl className="flex flex-wrap gap-10">
              {stats.map(([label, v]) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd className="text-4xl text-forest">
                    {v!.toLocaleString()}
                  </dd>
                </div>
              ))}
            </dl>
            {pct !== null && (
              <div className="mt-6 flex items-center gap-3">
                <progress
                  className="w-full accent-forest"
                  max={100}
                  value={pct}
                />
                {pct}%
              </div>
            )}
          </section>
        )}

        <section id="give" className="bg-forest text-cream scroll-mt-14">
          <div className="wrap">
            <h2>{t.bankT}</h2>
            <p>{c.bankName}</p>
            <p className="text-[clamp(1.8rem,9vw,4rem)] text-gold select-all tabular-nums">
              {c.accountNumber}
            </p>
            <p className="mb-6">
              {t.holder}: {c.accountHolder}
            </p>
            <button
              className="btn solid"
              onClick={() => copy(c.accountNumber, "acc")}
            >
              {status === "acc" ? <Check /> : <Copy />}
              {status === "acc" ? t.copied : t.copy}
            </button>
            <p role="status" className="mt-2">
              {status === "fail" && t.fail}
            </p>
            <ol className="list-decimal pl-5 mt-6">
              {[t.s1, t.s2, t.s3, t.s4].map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
          </div>
        </section>

        <section className="wrap">
          <h2>{t.shareT}</h2>
          <p className="max-w-xl mb-6">{t.msg}</p>
          <div className="flex flex-wrap gap-3 text-forest">
            <a
              className="btn"
              target="_blank"
              rel="noreferrer"
              href={`https://wa.me/?text=${e(`${t.msg} ${url}`)}`}
            >
              <MessageCircle />
              WhatsApp
            </a>
            <a
              className="btn"
              target="_blank"
              rel="noreferrer"
              href={`https://t.me/share/url?url=${e(url)}&text=${e(t.msg)}`}
            >
              <Send />
              Telegram
            </a>
            <a
              className="btn"
              target="_blank"
              rel="noreferrer"
              href={`https://www.facebook.com/sharer/sharer.php?u=${e(url)}`}
            >
              <Share2 />
              Facebook
            </a>
            <button className="btn" onClick={() => copy(url, "link")}>
              {status === "link" ? <Check /> : <Copy />}
              {status === "link" ? t.copied : t.copyLink}
            </button>
          </div>
        </section>
      </main>
      <footer className="bg-ink text-cream px-5 py-10 text-center">
        <p>I4U, AASTU ECSF</p>
        <p>{t.foot}</p>
        {c.contacts.map((x) => (
          <a key={x.url} className="underline mx-2" href={x.url}>
            {x.label}
          </a>
        ))}
      </footer>
    </>
  );
}
