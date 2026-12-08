import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import IntroHero from "@/components/home/IntroHero";
import {
  Aura,
  FeatureCard,
  Header,
  ParallaxPhoto,
  RoomReels,
  ScrollLink,
  StickyJoin,
} from "@/components/home/Motion";
import MarqueeRow from "@/components/ui/MarqueeRow";
import { SplitWords } from "@/components/ui/AnimatedText";
import { Reveal } from "@/components/ui/Reveal";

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

const h2 = "m-0 font-serif text-[34px] font-normal leading-[1.15] sm:text-[44px]";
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

const BAND = ["Quiet warmth", "Four pods", "One case", "Lift, place, press", "Made to be left out"];

export default function Home() {
  return (
    <SmoothScrollProvider>
      <div className="bg-bone font-sans text-base leading-[1.6] text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />

        <main>
          <IntroHero />

          {/* A slow band of words between the dark opening and the ivory page */}
          <div aria-hidden className="border-b border-stone-line/70 bg-bone py-6 sm:py-8">
            <MarqueeRow
              items={BAND}
              duration={46}
              dotClassName="bg-sage/70 !h-1.5 !w-1.5"
              className="font-serif text-[30px] text-charcoal/80 sm:text-[44px]"
            />
          </div>

          {/* The set */}
          <section id="set" className="bg-[#EFEDE7] px-6 py-24 sm:px-8 md:py-32">
            <div className="mx-auto flex max-w-[1240px] flex-col gap-14">
              <SplitWords
                text="A ritual for the end of the day, designed to sit beautifully in the room."
                className={`${h2} max-w-[16em]`}
                stagger={0.04}
              />
              <div className="grid gap-10 [grid-template-columns:repeat(auto-fit,minmax(240px,1fr))]">
                {SET.map((s, i) => (
                  <FeatureCard key={s.title} title={s.title} text={s.text} index={i} />
                ))}
              </div>
            </div>
          </section>

          {/* How it works */}
          <section id="how" className="mx-auto flex max-w-[1240px] flex-col gap-12 px-6 pb-8 pt-24 sm:px-8 md:pt-32">
            <div className="flex flex-col gap-3">
              <Reveal as="p" className={eyebrow}>How it works</Reveal>
              <SplitWords text="Lift, place, press. Twenty quiet minutes." className={`${h2} max-w-[18em]`} />
            </div>
            <div className="grid gap-12 [grid-template-columns:repeat(auto-fit,minmax(280px,1fr))]">
              <div className="flex flex-col gap-4">
                <ParallaxPhoto
                  src="/images/disc_top.jpg"
                  alt="The case open from above, three pods in their wells, one lifted out and glowing"
                />
                <Reveal as="p" className="m-0 font-serif text-[26px]">1. Lift</Reveal>
                <Reveal as="p" delay={0.08} className="m-0 text-ink-soft">
                  Open the case and lift a pod from its well. The small dip in the centre is there for
                  your fingertip, and its soft light shows the case is charging.
                </Reveal>
              </div>
              <div className="flex flex-col gap-4">
                <Reveal y={30} className="relative flex aspect-[4/5] w-full items-center justify-center bg-[#EFEDE7]">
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
                    <g fill="#8D9A88" stroke="#F8F7F3" strokeWidth="2" className="pod-dots">
                      <circle cx="104" cy="140" r="13" />
                      <circle cx="196" cy="140" r="13" />
                      <circle cx="124" cy="282" r="13" />
                      <circle cx="176" cy="282" r="13" />
                    </g>
                  </svg>
                </Reveal>
                <Reveal as="p" className="m-0 font-serif text-[26px]">2. Place</Reveal>
                <Reveal as="p" delay={0.08} className="m-0 text-ink-soft">
                  Place it wherever you want warmth: shoulders, lower back, the back of the neck. A soft
                  gel pad holds each pod gently against the skin.
                </Reveal>
              </div>
              <div className="flex flex-col gap-4">
                <ParallaxPhoto
                  src="/images/disc_pods.jpg"
                  alt="Two pods: one glowing with a soft ring of light, one turned over to show its steel plate and gel pad"
                />
                <Reveal as="p" className="m-0 font-serif text-[26px]">3. Press</Reveal>
                <Reveal as="p" delay={0.08} className="m-0 text-ink-soft">
                  Press the top once. A ring of light glows while the pod is warm, and a small pulse tells
                  you it is ready. Press again to change the warmth. It switches itself off after twenty
                  minutes.
                </Reveal>
              </div>
            </div>
          </section>

          {/* Rooms */}
          <section id="rooms" className="mx-auto flex max-w-[1240px] flex-col gap-12 overflow-hidden px-6 py-24 sm:px-8 md:py-32">
            <div className="flex flex-col gap-3">
              <Reveal as="p" className={eyebrow}>In every room</Reveal>
              <SplitWords text="Made for the rooms you already live in." className={`${h2} max-w-[18em]`} />
            </div>
            <RoomReels />
          </section>

          {/* Closed case */}
          <section className="mx-auto flex max-w-[1240px] flex-wrap-reverse items-center gap-16 px-6 pb-24 sm:px-8 md:pb-32">
            <div className="min-w-0 flex-[1_1_420px]">
              <ParallaxPhoto
                src="/images/disc_closed.jpg"
                alt="The closed round case beside a single pod on a pale stone surface"
              />
            </div>
            <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-5">
              <SplitWords text="Closed, it is simply an object." className={h2} />
              <Reveal as="p" delay={0.1} className="m-0 text-lg text-ink-soft">
                No screen and nothing to set up. Press once to begin, or choose warmth and time in the
                HINOSO app. A single soft light tells you when the pods are charged. Put it on a bedside
                table, a shelf or in a bag.
              </Reveal>
            </div>
          </section>

          {/* Founder sets (no deposit or price yet: nothing is charged before the sets open) */}
          <section id="founder" className="relative overflow-hidden bg-charcoal px-6 py-28 text-bone sm:px-8 md:py-36">
            <Aura />
            <div className="relative mx-auto flex max-w-[760px] flex-col items-center gap-6 text-center">
              <Reveal as="p" className="m-0 text-[13px] uppercase tracking-[0.18em] text-stone-line">
                Founder sets
              </Reveal>
              <SplitWords
                text="The first sets go to the waitlist."
                className="m-0 justify-center font-serif text-[38px] font-normal leading-[1.1] sm:text-[52px]"
              />
              <Reveal as="p" delay={0.1} className="m-0 text-lg text-stone-line">
                Four pods and the round case. People on the waitlist hear first when the founder sets
                open, with first access and the founder price.
              </Reveal>
              <Reveal delay={0.2}>
                <ScrollLink
                  href="#join"
                  className="inline-flex min-h-[52px] items-center bg-bone px-9 tracking-[0.06em] text-charcoal no-underline transition-colors hover:bg-white"
                >
                  Join the waitlist
                </ScrollLink>
              </Reveal>
              <Reveal as="p" delay={0.3} className="m-0 max-w-[34em] text-sm text-stone-line">
                Nothing is charged now. The price and timing go to the waitlist first, before anything is
                for sale.
              </Reveal>
            </div>
          </section>

          {/* Questions */}
          <section id="questions" className="mx-auto flex max-w-[860px] flex-col gap-8 px-6 py-24 sm:px-8 md:py-32">
            <SplitWords text="Questions" className="m-0 font-serif text-[40px] font-normal" />
            {QUESTIONS.map((item, i) => (
              <Reveal key={item.q} delay={i * 0.05} className="flex flex-col gap-2 border-t border-stone-line pt-5">
                <h3 className="m-0 text-base font-medium">{item.q}</h3>
                <p className="m-0 text-ink-soft">{item.a}</p>
              </Reveal>
            ))}
          </section>
        </main>

        <footer className="border-t border-stone-line px-6 py-8 pb-24 text-[13px] text-ink-muted sm:px-8 md:pb-8">
          <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4">
            <span className="font-serif tracking-[0.28em] text-charcoal">HINOSO</span>
            <span>Images and films show a prototype design. The final product may differ.</span>
            <a href="/privacy" className="text-ink-muted underline-offset-4 hover:underline">
              Privacy
            </a>
          </div>
        </footer>

        <StickyJoin />
      </div>
    </SmoothScrollProvider>
  );
}
