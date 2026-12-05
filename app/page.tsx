import Image from "next/image";
import WaitlistForm from "@/components/waitlist/WaitlistForm";

// Rich result / SEO structured data.
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Product",
  name: "HINOSO Pods",
  description:
    "Four small warming pods in one round case. In development; join the waitlist for first access.",
  brand: { "@type": "Brand", name: "HINOSO" },
  category: "Home and personal warmth",
};

const serif = "font-serif font-normal";
const eyebrow = "m-0 text-[13px] uppercase tracking-[0.18em] text-ink-muted";

const SET = [
  {
    title: "Four pods, one case",
    text: "Each pod is 48 mm across and light enough to forget. The round case holds and charges all four.",
  },
  {
    title: "Gentle, steady warmth",
    text: "Choose your warmth with one button. A set temperature limit and an automatic switch-off are built in.",
  },
  {
    title: "Soft on the skin",
    text: "A soft gel pad holds each pod in place. Pads are replaceable, so the set stays fresh.",
  },
  {
    title: "Made to last",
    text: "Each pod opens with a small screwdriver, so its battery can be replaced rather than the pod thrown away.",
  },
];

const QUESTIONS = [
  {
    q: "Where will HINOSO Pods be sold?",
    a: "Australia and New Zealand first, direct from us. Other countries will follow.",
  },
  {
    q: "How warm do they get?",
    a: "Comfortably warm, like a cup of tea held in the hands. Each pod has a set temperature limit and switches itself off after a session.",
  },
  {
    q: "Do I need the app?",
    a: "No. The pods work with a single press. The HINOSO app for iPhone and Android adds warmth levels, session times and gentle reminders.",
  },
  {
    q: "Is this a medical product?",
    a: "No. HINOSO Pods are made for warmth and comfort. They are not intended to diagnose, treat or relieve any condition.",
  },
  {
    q: "When can I buy a set?",
    a: "The pods are still being designed and tested. The waitlist hears first when the founder sets open, and nothing is charged before then.",
  },
];

function Photo({ src, alt, priority = false }: { src: string; alt: string; priority?: boolean }) {
  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEDE7]">
      <Image
        src={src}
        alt={alt}
        fill
        priority={priority}
        sizes="(max-width: 900px) 100vw, 620px"
        className="object-cover"
      />
    </div>
  );
}

export default function Home() {
  return (
    <div className="bg-bone font-sans text-base leading-[1.6] text-charcoal">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="mx-auto flex max-w-[1240px] flex-wrap items-center justify-between gap-4 px-6 py-7 sm:px-8">
        <a href="#top" className="font-serif text-[26px] tracking-[0.28em] no-underline">
          HINOSO
        </a>
        <nav className="flex flex-wrap gap-x-4 gap-y-2 text-[13px] tracking-[0.04em] sm:gap-x-7 sm:text-sm">
          <a href="#set" className="no-underline">The set</a>
          <a href="#how" className="no-underline">How it works</a>
          <a href="#founder" className="no-underline">Founder sets</a>
          <a href="#questions" className="no-underline">Questions</a>
        </nav>
      </header>

      <main>
        {/* Hero */}
        <section
          id="top"
          className="mx-auto flex max-w-[1240px] flex-wrap items-center gap-16 px-8 pb-24 pt-6"
        >
          <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-7">
            <p className={eyebrow}>HINOSO Pods · Coming 2028</p>
            <h1 className={`${serif} m-0 text-[44px] leading-[1.05] sm:text-[64px]`}>
              Quiet warmth, where you want it.
            </h1>
            <p className="m-0 max-w-[30em] text-lg text-ink-soft">
              Four small warming pods in one round case. Place them where you hold the day, press
              once, and let the evening slow down.
            </p>
            <WaitlistForm />
            <p className="m-0 text-[13px] text-ink-muted">
              One email when the founder sets open. No spam, unsubscribe any time.
            </p>
          </div>
          <div className="min-w-0 flex-[1_1_460px]">
            <Photo
              src="/images/disc_open.jpg"
              alt="The round case open, with three warming pods in their wells and a fourth resting beside it"
              priority
            />
          </div>
        </section>

        {/* The set */}
        <section id="set" className="bg-[#EFEDE7] px-8 py-24">
          <div className="mx-auto flex max-w-[1240px] flex-col gap-12">
            <h2 className={`${serif} m-0 max-w-[16em] text-[34px] leading-[1.15] sm:text-[44px]`}>
              A ritual for the end of the day, designed to sit beautifully in the room.
            </h2>
            <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
              {SET.map((s) => (
                <div key={s.title} className="flex flex-col gap-2.5 border-t border-[#A9A49B] pt-5">
                  <h3 className="m-0 text-[15px] font-medium tracking-[0.04em]">{s.title}</h3>
                  <p className="m-0 text-ink-soft">{s.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* How it works */}
        <section id="how" className="mx-auto flex max-w-[1240px] flex-col gap-12 px-8 pb-8 pt-24">
          <div className="flex flex-col gap-3">
            <p className={eyebrow}>How it works</p>
            <h2 className={`${serif} m-0 max-w-[18em] text-[34px] leading-[1.15] sm:text-[44px]`}>
              Lift, place, press. Twenty quiet minutes.
            </h2>
          </div>
          <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
            <div className="flex flex-col gap-4">
              <Photo
                src="/images/disc_top.jpg"
                alt="The case open from above, three pods in their wells, one lifted out and glowing"
              />
              <p className="m-0 font-serif text-[26px]">1. Lift</p>
              <p className="m-0 text-ink-soft">
                Open the case and lift a pod from its well. The small dip in the centre is there for
                your fingertip, and its soft light shows the case is charging.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <div className="relative flex aspect-[4/5] w-full items-center justify-center bg-[#EFEDE7]">
                <svg
                  viewBox="0 0 300 375"
                  role="img"
                  aria-label="A figure seen from behind, with pods on both shoulders and the lower back"
                  className="h-auto w-[78%]"
                >
                  <g fill="none" stroke="#2A2A2A" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="150" cy="62" r="30" />
                    <path d="M136 92 C136 104 134 110 128 114 C100 120 72 126 62 146 C54 162 52 200 50 236 M164 92 C164 104 166 110 172 114 C200 120 228 126 238 146 C246 162 248 200 250 236" />
                    <path d="M84 160 C88 210 92 250 96 290 C100 320 104 346 106 360 M216 160 C212 210 208 250 204 290 C200 320 196 346 194 360" />
                    <path d="M150 118 L150 300" stroke="#A9A49B" strokeDasharray="2 5" />
                  </g>
                  <g fill="#8D9A88" stroke="#F8F7F3" strokeWidth="2">
                    <circle cx="104" cy="140" r="13" />
                    <circle cx="196" cy="140" r="13" />
                    <circle cx="124" cy="282" r="13" />
                    <circle cx="176" cy="282" r="13" />
                  </g>
                </svg>
              </div>
              <p className="m-0 font-serif text-[26px]">2. Place</p>
              <p className="m-0 text-ink-soft">
                Place it wherever you want warmth: shoulders, lower back, the back of the neck. A soft
                gel pad holds each pod gently against the skin.
              </p>
            </div>
            <div className="flex flex-col gap-4">
              <Photo
                src="/images/disc_pods.jpg"
                alt="Two pods: one glowing with a soft ring of light, one turned over to show its steel plate and gel pad"
              />
              <p className="m-0 font-serif text-[26px]">3. Press</p>
              <p className="m-0 text-ink-soft">
                Press the top once. A ring of light glows while the pod is warm, and a small pulse tells
                you it is ready. Press again to change the warmth. It switches itself off after twenty
                minutes.
              </p>
            </div>
          </div>
        </section>

        {/* Closed case */}
        <section className="mx-auto flex max-w-[1240px] flex-wrap-reverse items-center gap-16 px-8 py-24">
          <div className="min-w-0 flex-[1_1_420px]">
            <Photo
              src="/images/disc_closed.jpg"
              alt="The closed round case beside a single pod on a pale stone surface"
            />
          </div>
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
            <h2 className={`${serif} m-0 text-[34px] leading-[1.15] sm:text-[44px]`}>
              Closed, it is simply an object.
            </h2>
            <p className="m-0 text-lg text-ink-soft">
              No screen and nothing to set up. Press once to begin, or choose warmth and time in the
              HINOSO app. A single soft light tells you when the pods are charged. Put it on a bedside
              table, a shelf or in a bag.
            </p>
          </div>
        </section>

        {/* Founder sets (no deposit or price yet: nothing is charged before the sets open) */}
        <section id="founder" className="bg-charcoal px-8 py-24 text-bone">
          <div className="mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
            <p className="m-0 text-[13px] uppercase tracking-[0.18em] text-stone-line">Founder sets</p>
            <h2 className={`${serif} m-0 text-[38px] leading-[1.1] sm:text-[52px]`}>
              The first sets go to the waitlist.
            </h2>
            <p className="m-0 text-lg text-stone-line">
              Four pods and the round case. People on the waitlist hear first when the founder sets
              open, with first access and the founder price.
            </p>
            <a
              href="#top"
              className="inline-flex min-h-[52px] items-center bg-bone px-9 tracking-[0.06em] text-charcoal no-underline hover:text-[#111111]"
            >
              Join the waitlist
            </a>
            <p className="m-0 max-w-[34em] text-sm text-stone-line">
              Nothing is charged now. The price and timing go to the waitlist first, before anything is
              for sale.
            </p>
          </div>
        </section>

        {/* Questions */}
        <section id="questions" className="mx-auto flex max-w-[860px] flex-col gap-8 px-8 py-24">
          <h2 className={`${serif} m-0 text-[40px]`}>Questions</h2>
          {QUESTIONS.map((item) => (
            <div key={item.q} className="flex flex-col gap-2 border-t border-stone-line pt-5">
              <h3 className="m-0 text-base font-medium">{item.q}</h3>
              <p className="m-0 text-ink-soft">{item.a}</p>
            </div>
          ))}
        </section>
      </main>

      <footer className="border-t border-stone-line p-8 text-[13px] text-ink-muted">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4">
          <span className="font-serif tracking-[0.28em] text-charcoal">HINOSO</span>
          <span>Images show a prototype design. The final product may differ.</span>
        </div>
      </footer>
    </div>
  );
}
