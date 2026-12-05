"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useSmoothScroll } from "@/components/providers/SmoothScrollProvider";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "#set", label: "The set" },
  { href: "#how", label: "How it works" },
  { href: "#rooms", label: "Rooms" },
  { href: "#founder", label: "Founder sets" },
  { href: "#questions", label: "Questions" },
];

/** A link that glides to an anchor on the page. */
export function ScrollLink({
  href,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: ReactNode;
}) {
  const { scrollTo } = useSmoothScroll();
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        e.preventDefault();
        scrollTo(href, -90);
      }}
    >
      {children}
    </a>
  );
}

/** Fixed header: clear over the dark film, ivory and frosted once the page moves on. */
export function Header() {
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    // Solid once the dark opening (film + words) has scrolled up under the header.
    const onScroll = () => {
      const hero = document.getElementById("top");
      const end = hero ? hero.offsetTop + hero.offsetHeight - 72 : window.innerHeight;
      setSolid(window.scrollY > end);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <motion.header
      initial={{ opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2, duration: 0.8 }}
      className={cn(
        "fixed inset-x-0 top-0 z-40 transition-colors duration-500",
        solid
          ? "border-b border-stone-line/70 bg-bone/80 text-charcoal backdrop-blur-md"
          : "bg-gradient-to-b from-black/80 to-transparent text-bone"
      )}
    >
      <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-6 py-5 sm:px-8">
        <ScrollLink href="#top" className="font-serif text-[22px] tracking-[0.28em] no-underline sm:text-[24px]">
          HINOSO
        </ScrollLink>
        <nav className="hidden gap-7 text-sm tracking-[0.04em] md:flex">
          {NAV.map((n) => (
            <ScrollLink
              key={n.href}
              href={n.href}
              className="group relative no-underline opacity-80 transition-opacity hover:opacity-100"
            >
              {n.label}
              <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-current transition-transform duration-500 group-hover:scale-x-100" />
            </ScrollLink>
          ))}
        </nav>
        <ScrollLink
          href="#join"
          className={cn(
            "border px-4 py-2 text-[13px] tracking-[0.06em] no-underline transition-colors md:hidden",
            solid ? "border-charcoal/30" : "border-bone/35"
          )}
        >
          Join
        </ScrollLink>
      </div>
    </motion.header>
  );
}

/** A 4:5 photo that drifts a little against the scroll and settles as it arrives. */
export function ParallaxPhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["-6%", "6%"]);
  const scale = useTransform(scrollYProgress, [0, 0.5], [1.14, 1.04]);
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
      className="relative aspect-[4/5] w-full overflow-hidden bg-[#EFEDE7]"
    >
      <motion.div style={reduce ? undefined : { y, scale }} className="absolute inset-0">
        <Image src={src} alt={alt} fill sizes="(max-width: 900px) 100vw, 620px" className="object-cover" />
      </motion.div>
    </motion.div>
  );
}

/** A silent clip that plays only while it is on screen. */
export function ClipVideo({ name, label, className }: { name: string; label: string; className?: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const reduce = useReducedMotion();
  useEffect(() => {
    const v = ref.current;
    if (!v || reduce) return;
    const io = new IntersectionObserver(
      ([e]) => (e.isIntersecting ? v.play().catch(() => {}) : v.pause()),
      { threshold: 0.2 }
    );
    io.observe(v);
    return () => io.disconnect();
  }, [reduce]);
  return (
    <video
      ref={ref}
      className={cn("block h-full w-full object-cover", className)}
      poster={`/media/${name}.jpg`}
      src={reduce ? undefined : `/media/${name}.mp4`}
      muted
      loop
      playsInline
      preload="metadata"
      aria-label={label}
    />
  );
}

const ROOMS = [
  { name: "bedside", title: "Before sleep.", room: "Bedside" },
  { name: "desk", title: "Between meetings.", room: "Desk" },
  { name: "bathroom", title: "Made to live on the counter.", room: "Bathroom" },
  { name: "linen", title: "Slow mornings.", room: "Linen" },
  { name: "night", title: "When the lights go low.", room: "Night" },
  { name: "glow", title: "Warm, one by one.", room: "Evening" },
];

/** Portrait clips of the set in different rooms. Phones swipe; desktop shows them in a grid of three. */
export function RoomReels() {
  return (
    <div className="-mx-6 flex snap-x snap-mandatory gap-4 overflow-x-auto px-6 pb-4 sm:-mx-8 sm:px-8 lg:mx-0 lg:grid lg:grid-cols-3 lg:overflow-visible lg:px-0 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
      {ROOMS.map((r, i) => (
        <motion.figure
          key={r.name}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-8%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.1 }}
          className="group relative m-0 aspect-[9/16] w-[72vw] max-w-[320px] shrink-0 snap-center overflow-hidden bg-[#E4E1DA] sm:w-[46vw] lg:w-auto lg:max-w-none"
        >
          <ClipVideo
            name={r.name}
            label={`Design preview: HINOSO Pods, ${r.room.toLowerCase()} scene`}
            className="transition-transform duration-[1.6s] ease-out group-hover:scale-[1.04]"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/55 to-transparent" />
          <figcaption className="absolute inset-x-0 bottom-0 flex flex-col gap-1 p-5 text-bone">
            <span className="text-[11px] uppercase tracking-[0.22em] text-bone/70">{r.room}</span>
            <span className="font-serif text-[24px] leading-tight">{r.title}</span>
          </figcaption>
        </motion.figure>
      ))}
    </div>
  );
}

/** Phones: a quiet "Join the waitlist" bar once the hero form has scrolled away. */
export function StickyJoin() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const target = document.getElementById("join");
    const founder = document.getElementById("founder");
    if (!target) return;
    let pastForm = false;
    let atFounder = false;
    const update = () => setShow(pastForm && !atFounder);
    const io1 = new IntersectionObserver(([e]) => {
      // only once the form has gone up past the top of the screen
      pastForm = !e.isIntersecting && e.boundingClientRect.bottom < 0;
      update();
    });
    const io2 = new IntersectionObserver(([e]) => {
      atFounder = e.isIntersecting;
      update();
    });
    io1.observe(target);
    if (founder) io2.observe(founder);
    return () => {
      io1.disconnect();
      io2.disconnect();
    };
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 90, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 90, opacity: 0 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-x-4 bottom-4 z-40 md:hidden"
        >
          <ScrollLink
            href="#join"
            className="flex min-h-[52px] items-center justify-center bg-charcoal tracking-[0.06em] text-bone no-underline shadow-soft"
          >
            Join the waitlist
          </ScrollLink>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/** Feature card whose hairline draws across as it arrives. */
export function FeatureCard({ title, text, index }: { title: string; text: string; index: number }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-10%" }}
      className="flex flex-col gap-2.5 pt-5"
    >
      <motion.span
        variants={{ hidden: { scaleX: 0 }, show: { scaleX: 1 } }}
        transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1], delay: index * 0.12 }}
        className="-mt-5 mb-4 block h-px origin-left bg-[#A9A49B]"
      />
      <motion.h3
        variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: 0.15 + index * 0.12 }}
        className="m-0 text-[15px] font-medium tracking-[0.04em]"
      >
        {title}
      </motion.h3>
      <motion.p
        variants={{ hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } }}
        transition={{ duration: 0.8, delay: 0.25 + index * 0.12 }}
        className="m-0 text-ink-soft"
      >
        {text}
      </motion.p>
    </motion.div>
  );
}

/** Slow sage glow that breathes behind the founder section. */
export function Aura() {
  return (
    <motion.div
      aria-hidden
      className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmin] w-[70vmin] -translate-x-1/2 -translate-y-1/2 rounded-full"
      style={{
        background: "radial-gradient(circle, rgba(141,154,136,0.22) 0%, rgba(141,154,136,0.06) 45%, transparent 70%)",
        filter: "blur(30px)",
      }}
      animate={{ scale: [1, 1.12, 1], opacity: [0.7, 1, 0.7] }}
      transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
    />
  );
}
