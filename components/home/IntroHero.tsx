"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { SplitWords } from "@/components/ui/AnimatedText";
import WaitlistForm from "@/components/waitlist/WaitlistForm";

/**
 * The opening: the 13-second intro film (a ring of light, a beam across the lining, the lid
 * lifting, the wordmark rising) in a dark first screen, with the headline and waitlist beside it.
 * Phones: the film fills the screen, the words follow just below it.
 * Desktop: the portrait film sits on the right and melts into the black; words on the left.
 */
export default function IntroHero() {
  const ref = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  const [ended, setEnded] = useState(false);
  const [muted, setMuted] = useState(true);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const filmScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);
  const filmOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.25]);

  useEffect(() => {
    const v = video.current;
    if (!v || reduce) return;
    v.play().catch(() => setEnded(true));
  }, [reduce]);

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    setEnded(false);
    v.play().catch(() => {});
  };

  // Browsers only autoplay silently; the soundtrack starts when the visitor asks for it.
  // Turning sound on after the film has ended plays it again from the start, with sound.
  const toggleSound = () => {
    const v = video.current;
    if (!v) return;
    const next = !muted;
    v.muted = next;
    v.volume = 0.85;
    setMuted(next);
    if (!next && (ended || v.ended)) replay();
    else if (!next && v.paused) v.play().catch(() => {});
  };

  return (
    <section ref={ref} id="top" className="relative overflow-hidden bg-black text-bone">
      <div className="mx-auto grid max-w-[1400px] lg:min-h-[100svh] lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:gap-10 lg:px-10">
        {/* The film */}
        <motion.div
          style={reduce ? undefined : { scale: filmScale, opacity: filmOpacity }}
          className="relative order-1 h-[100svh] w-full lg:order-2 lg:h-[100svh] lg:w-auto lg:[aspect-ratio:9/16]"
        >
          <video
            ref={video}
            className="absolute inset-0 h-full w-full object-cover landscape:object-contain"
            src={reduce ? undefined : "/media/intro.mp4"}
            poster={reduce ? "/media/intro_end.jpg" : undefined}
            muted
            playsInline
            preload="auto"
            onEnded={() => setEnded(true)}
            aria-label="Design preview: the HINOSO case in the dark. A ring of light warms up, a beam crosses the sage lining, the lid lifts, and the HINOSO wordmark rises."
          />
          {/* phones: soften the foot of the film into the words below */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-b from-transparent to-black lg:hidden" />

          {!reduce && (
            <motion.button
              type="button"
              onClick={toggleSound}
              aria-pressed={!muted}
              aria-label={muted ? "Turn sound on" : "Turn sound off"}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.8 }}
              className="absolute right-4 top-24 z-10 flex cursor-pointer items-center gap-2 border-0 bg-transparent p-2 text-[11px] uppercase tracking-[0.22em] text-bone/60 transition-colors hover:text-bone lg:bottom-10 lg:left-4 lg:right-auto lg:top-auto"
            >
              <SoundIcon on={!muted} />
              {muted ? "Sound on" : "Sound off"}
            </motion.button>
          )}

          <AnimatePresence>
            {ended && !reduce && (
              <motion.button
                type="button"
                onClick={replay}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.6 }}
                className="absolute inset-x-0 bottom-28 mx-auto w-fit cursor-pointer border border-bone/25 bg-transparent px-4 py-2 text-xs uppercase tracking-[0.2em] text-bone/70 transition-colors hover:border-bone/60 hover:text-bone lg:bottom-10"
              >
                Watch again
              </motion.button>
            )}
          </AnimatePresence>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2.5, duration: 1 }}
            className="absolute inset-x-0 bottom-8 mx-auto w-fit text-center text-[11px] uppercase tracking-[0.3em] text-bone/45 lg:hidden"
          >
            Scroll
            <motion.span
              aria-hidden
              className="mx-auto mt-2 block h-6 w-px bg-bone/40"
              animate={reduce ? undefined : { scaleY: [0.3, 1, 0.3], originY: 0 }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
            />
          </motion.div>
        </motion.div>

        {/* The words */}
        <div className="relative order-2 flex flex-col gap-7 px-6 pb-24 pt-4 sm:px-8 lg:order-1 lg:max-w-[600px] lg:p-0">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.9 }}
            className="m-0 text-[13px] uppercase tracking-[0.18em] text-bone/55"
          >
            HINOSO Pods · Coming 2028
          </motion.p>
          <SplitWords
            as="h1"
            trigger="mount"
            delay={0.6}
            stagger={0.08}
            text="Quiet warmth, where you want it."
            className="m-0 font-serif text-[44px] font-normal leading-[1.05] sm:text-[60px] xl:text-[68px]"
          />
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.3, duration: 0.9 }}
            className="m-0 max-w-[30em] text-lg text-bone/70"
          >
            Four small warming pods in one round case. Place them where you hold the day, press once,
            and let the evening slow down.
          </motion.p>
          <motion.div
            id="join"
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.55, duration: 0.9 }}
            className="scroll-mt-28"
          >
            <WaitlistForm tone="dark" />
          </motion.div>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.9, duration: 0.9 }}
            className="m-0 text-[13px] text-bone/50"
          >
            Quiet emails, only when there is something worth showing. Unsubscribe any time.{" "}
            <a href="/privacy" className="underline underline-offset-4 hover:text-bone/80">
              Privacy
            </a>
          </motion.p>
        </div>
      </div>
    </section>
  );
}

/** A small speaker with two waves when sound is on, a cross when it is off. */
function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" stroke="currentColor" strokeWidth="1.2" aria-hidden>
      <path d="M1 5h3l4-3.5v11L4 9H1z" strokeLinejoin="round" />
      {on ? (
        <>
          <path d="M11 4.5c.9.7 1.4 1.5 1.4 2.5s-.5 1.8-1.4 2.5" strokeLinecap="round" />
          <path d="M13.3 2.3c1.6 1.2 2.4 2.8 2.4 4.7s-.8 3.5-2.4 4.7" strokeLinecap="round" />
        </>
      ) : (
        <path d="M11.5 5l4 4m0-4l-4 4" strokeLinecap="round" />
      )}
    </svg>
  );
}
