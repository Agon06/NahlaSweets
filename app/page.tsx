import Image from "next/image";
import CakeGallery from "@/components/CakeGallery";
import ContactForm from "@/components/ContactForm";
import PinterestGrid from "@/components/PinterestGrid";

const categories = [
  {
    title: "Torta Klasike",
    description: "Shije tradicionale me dekor minimal dhe elegante.",
  },
  {
    title: "Torta Frutore",
    description: "Kombinime të freskëta me fruta sezonale.",
  },
  {
    title: "Torta për Fëmijë",
    description: "Ngjyra, personazhe dhe detaje të ëmbla.",
  },
  {
    title: "Torta për Dasma",
    description: "Shtresa të rafinuara dhe dizajn luksoz.",
  },
  {
    title: "Torta për Evente",
    description: "Brandim, logo dhe dizajn sipas kërkesës.",
  },
  {
    title: "Torta Minimaliste",
    description: "Tekstura fine dhe stil modern.",
  },
];

const events = [
  "Dasma",
  "Syneti",
  "Ditelindje",
  "Baby shower",
  "Evente biznesi",
  "Pervjetore",
];


export default function Home() {
  return (
    <div className="min-h-screen text-[color:var(--foreground)]">
      <header className="sticky top-0 z-30 border-b border-white/60 bg-white/70 backdrop-blur">
        <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[#7a4b39]">
              Pasticeri
            </p>
            <h1 className="text-2xl font-semibold">NahlaSweets</h1>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-[#4c3b34] md:flex">
            <a className="hover:text-[#cc5a2b]" href="#ballina">
              Ballina
            </a>
            <a className="hover:text-[#cc5a2b]" href="#llojet">
              Llojet
            </a>
            <a className="hover:text-[#cc5a2b]" href="#galeri">
              Galeri
            </a>
            <a className="hover:text-[#cc5a2b]" href="#tortet">
              Tortat
            </a>
            <a className="hover:text-[#cc5a2b]" href="#kontakt">
              Kontakt
            </a>
          </nav>
          <a
            className="rounded-full bg-[#cc5a2b] px-4 py-2 text-sm font-semibold text-white"
            href="#kontakt"
          >
            Porosit
          </a>
        </div>
      </header>

      <main>
        <section id="ballina" className="relative overflow-hidden">
          <div className="mx-auto grid w-full max-w-7xl items-start gap-10 px-6 py-16 lg:grid-cols-[1fr_1fr]">
            <div className="space-y-6 lg:-mt-24">
              <p className="text-xs uppercase tracking-[0.4em] text-[#7a4b39]">
                Torta artizanale
              </p>
              <h2 className="text-5xl font-semibold leading-[1.05] md:text-6xl">
                Shija e ëmbël e momentit tuaj të rëndësishëm.
              </h2>
              <p className="text-lg text-[color:var(--muted)]">
                Për çdo festë, për çdo kujtim. Ne krijojmë torta me dizajn unik,
                shije të pasura dhe prezentim që mbetet në mendje.
              </p>
              <p className="text-base text-[color:var(--muted)]">
                Punojmë me porosi të personalizuara për dasma, syneti, ditëlindje
                dhe evente biznesi. Na dërgo idenë ose një foto reference dhe ne
                e kthejmë në një tortë të veçantë.
              </p>
              <div className="flex flex-wrap gap-4">
                <a
                  className="rounded-full bg-[#cc5a2b] px-6 py-3 text-sm font-semibold text-white"
                  href="#tortet"
                >
                  Shiko tortat
                </a>
                <a
                  className="rounded-full border border-[#cc5a2b] px-6 py-3 text-sm font-semibold text-[#cc5a2b]"
                  href="#kontakt"
                >
                  Kontakto tani
                </a>
              </div>
              <div className="flex flex-wrap gap-6 text-sm text-[color:var(--muted)]">
                <span>Porosi të personalizuara</span>
                <span>Evente & dasma</span>
                <span>Dizajn unik</span>
              </div>
            </div>
            <div className="relative space-y-6">
              <div className="glass overflow-hidden rounded-[32px] p-0">
                <div className="aspect-[4/2.2] w-full">
                  <Image
                    src="/Logo.jpg"
                    alt="NahlaSweets logo"
                    width={640}
                    height={420}
                    className="h-full w-full object-cover"
                    priority
                  />
                </div>
                <div className="rounded-2xl bg-white/80 p-4">
                  <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
                    Reklame
                  </p>
                  <p className="mt-2 text-base font-semibold">
                    Logo jone ne forme reklame per promocionet ditore.
                  </p>
                </div>
              </div>
              <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-[#f4d4c5] blur-3xl" />
              <div className="absolute -bottom-16 left-10 h-32 w-32 rounded-full bg-[#d3efe6] blur-3xl" />
            </div>
          </div>
        </section>

        <div className="section-divider mx-auto w-full max-w-6xl" />

        <section id="llojet" className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
                Llojet e tortave
              </p>
              <h2 className="mt-2 text-4xl font-semibold">
                Zgjidh dizajnin tuaj te preferuar
              </h2>
            </div>
            <span className="hidden rounded-full bg-[#f8ebe3] px-4 py-2 text-xs uppercase tracking-[0.2em] text-[#7a4b39] md:inline-flex">
              Handmade
            </span>
          </div>
          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {categories.map((item) => (
              <article
                key={item.title}
                className="rounded-3xl border border-white/70 bg-white/70 p-6 shadow-[0_18px_40px_rgba(35,18,9,0.08)]"
              >
                <h3 className="text-2xl font-semibold">{item.title}</h3>
                <p className="mt-3 text-sm text-[color:var(--muted)]">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        <section id="galeri" className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
                Inspirim
              </p>
              <h2 className="mt-2 text-4xl font-semibold">
                6 ide për dizajn
              </h2>
              <p className="mt-3 text-sm text-[color:var(--muted)]">
                Zgjidh njërën dhe na dërgo ide-në për ofertë të personalizuar.
              </p>
            </div>
            <a
              className="rounded-full border border-[#cc5a2b] px-4 py-2 text-sm font-semibold text-[#cc5a2b]"
              href="#kontakt"
            >
              Dergo ide
            </a>
          </div>
          <div className="mt-8">
            <PinterestGrid />
          </div>
        </section>

        <section
          id="evente"
          className="mx-auto w-full max-w-6xl px-6 py-16"
        >
          <div className="glass rounded-[36px] p-8 md:p-12">
            <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
              Tortat per evente
            </p>
            <h2 className="mt-3 text-4xl font-semibold">
              Porosi speciale për çdo festë
            </h2>
            <p className="mt-4 max-w-2xl text-sm text-[color:var(--muted)]">
              Na tregoni numrin e personave, shijen, temën dhe datën. Ne ju
              japim propozimin dhe realizojmë tortën e përsosur.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {events.map((item) => (
                <span
                  key={item}
                  className="rounded-full bg-white/80 px-4 py-2 text-sm text-[#6b4334]"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section id="tortet" className="mx-auto w-full max-w-6xl px-6 py-16">
          <CakeGallery />
        </section>

        <section id="kontakt" className="mx-auto w-full max-w-6xl px-6 py-16">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
            <div className="space-y-6">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
                Kontakt
              </p>
              <h2 className="text-4xl font-semibold">
                Na shkruani për ofertë dhe dizajn
              </h2>
              <p className="text-sm text-[color:var(--muted)]">
                Jepni detajet dhe ne kthehemi me çmim dhe kohë realizimi.
              </p>
              <div className="rounded-3xl border border-white/70 bg-white/70 p-6">
                <h3 className="text-xl font-semibold">Detajet tona</h3>
                <ul className="mt-4 space-y-2 text-sm text-[color:var(--muted)]">
                  <li>Telefon: 045 953 403</li>
                  <li>Adresa: Rruga "Lidhja e Prizrenit" nr 354</li>
                  <li>Qyteti: Gjilan (Qenar Qeshme)</li>
                </ul>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>

        <section id="about" className="mx-auto w-full max-w-6xl px-6 pb-20">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
            <div className="rounded-[32px] border border-white/70 bg-white/70 p-8 shadow-[0_15px_40px_rgba(35,18,9,0.08)]">
              <p className="text-xs uppercase tracking-[0.3em] text-[#7a4b39]">
                About us
              </p>
              <h2 className="mt-3 text-4xl font-semibold">
                NahlaSweets – pasion për shijen dhe detajet
              </h2>
              <p className="mt-4 text-sm text-[color:var(--muted)]">
                Jemi një pasticeri artizanale që krijon torta me përbërës të
                freskët dhe dizajn unik. Qëllimi ynë është të bëjmë çdo festë të
                veçantë përmes shijes dhe estetikës.
              </p>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl bg-[#f8ebe3] p-4">
                  <p className="text-xs uppercase text-[#7a4b39]">Telefon</p>
                  <p className="mt-1 text-base font-semibold">045 953 403</p>
                </div>
                <div className="rounded-2xl bg-[#f8ebe3] p-4">
                  <p className="text-xs uppercase text-[#7a4b39]">Adresa</p>
                  <p className="mt-1 text-base font-semibold">
                    Rruga "Lidhja e Prizrenit" nr 354
                  </p>
                </div>
              </div>
            </div>
            <div className="glass rounded-[32px] p-6">
              <h3 className="text-2xl font-semibold">Harta</h3>
              <p className="mt-2 text-sm text-[color:var(--muted)]">
                Vendose link-un e hartës këtu. (Placeholder)
              </p>
              <div className="mt-4 aspect-[4/3] w-full overflow-hidden rounded-2xl bg-white/70">
                <iframe
                  title="NahlaSweets Map"
                  src="https://maps.google.com/maps?q=Gjilan&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  className="h-full w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-white/60 bg-white/70">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-6 py-6 text-sm text-[color:var(--muted)] md:flex-row md:items-center md:justify-between">
          <p>NahlaSweets © 2026</p>
          <p>Gjilan (Qenar Qeshme) · Rruga "Lidhja e Prizrenit" nr 354 · 045 953 403</p>
        </div>
      </footer>
    </div>
  );
}
