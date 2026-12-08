import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "How HINOSO looks after the email address you give us when you join the waitlist.",
  alternates: { canonical: "/privacy" },
};

const UPDATED = "8 December 2026";

const SECTIONS: { title: string; body: React.ReactNode }[] = [
  {
    title: "Who we are",
    body: (
      <p>
        HINOSO is a design company based in Australia, making HINOSO Pods. In this page, “we” and “us” mean
        HINOSO. We follow the Australian Privacy Principles.
      </p>
    ),
  },
  {
    title: "What we collect",
    body: (
      <>
        <p>
          When you join the waitlist, we collect your email address. That is all the form asks for.
        </p>
        <p>
          Like almost every website, our hosting provider keeps short-lived technical logs (such as your IP
          address and browser type) to keep the site secure and running. We do not use advertising cookies,
          analytics trackers or tracking pixels on this website.
        </p>
        <p>
          Our emails may tell us whether they were opened and which links were clicked, so we can tell what is
          useful and send less of what is not.
        </p>
      </>
    ),
  },
  {
    title: "Why we collect it",
    body: (
      <p>
        To write to you about HINOSO Pods: a short welcome, news when there is something worth showing, and
        first access when the founder sets open. We will never sell, rent or trade your email address, and we
        will not share it with anyone for their own marketing.
      </p>
    ),
  },
  {
    title: "Where it is kept",
    body: (
      <>
        <p>
          Your email address is stored with Sender.net, the email service we use to send our emails, which is
          based in the European Union. The website is hosted by Vercel, based in the United States. This means
          your information is held outside Australia. We use these services only to run the waitlist and the
          website, and they are not allowed to use your details for anything else.
        </p>
      </>
    ),
  },
  {
    title: "How long we keep it",
    body: (
      <p>
        Until you unsubscribe or ask us to delete it. If you unsubscribe, we keep a note of your address only
        so that we never email you again.
      </p>
    ),
  },
  {
    title: "Your choices",
    body: (
      <>
        <p>
          Every email we send has an unsubscribe link. One click and you are off the list.
        </p>
        <p>
          You can ask to see the information we hold about you, correct it or have it deleted at any time.
          Just reply to any email from us. We will answer within 30 days.
        </p>
        <p>
          If you have a concern about how we have handled your information, please tell us first so we can put
          it right. If you are not satisfied, you can contact the Office of the Australian Information
          Commissioner at{" "}
          <a href="https://www.oaic.gov.au" className="underline underline-offset-4">
            oaic.gov.au
          </a>
          .
        </p>
      </>
    ),
  },
  {
    title: "Changes",
    body: (
      <p>
        If we change how we handle your information, we will update this page and the date below. If a
        change matters, we will tell you by email first.
      </p>
    ),
  },
];

export default function Privacy() {
  return (
    <div className="min-h-screen bg-bone font-sans text-base leading-[1.7] text-charcoal">
      <header className="border-b border-stone-line/70">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between px-6 py-5 sm:px-8">
          <Link href="/" className="font-serif text-[22px] tracking-[0.28em] no-underline sm:text-[24px]">
            HINOSO
          </Link>
          <Link href="/#join" className="text-sm tracking-[0.04em] no-underline opacity-80 hover:opacity-100">
            Join the waitlist
          </Link>
        </div>
      </header>

      <main className="mx-auto flex max-w-[720px] flex-col gap-12 px-6 py-20 sm:px-8 md:py-28">
        <div className="flex flex-col gap-4">
          <p className="m-0 text-[13px] uppercase tracking-[0.18em] text-ink-muted">Privacy</p>
          <h1 className="m-0 font-serif text-[40px] font-normal leading-[1.1] sm:text-[52px]">
            Your email, kept quietly.
          </h1>
          <p className="m-0 text-lg text-ink-soft">
            The short version: we collect only your email address, use it only to write to you about HINOSO,
            never sell it, and you can leave whenever you like.
          </p>
        </div>

        {SECTIONS.map((s) => (
          <section key={s.title} className="flex flex-col gap-3 border-t border-stone-line pt-6">
            <h2 className="m-0 text-base font-medium tracking-[0.02em]">{s.title}</h2>
            <div className="flex flex-col gap-3 text-ink-soft [&_p]:m-0">{s.body}</div>
          </section>
        ))}

        <p className="m-0 border-t border-stone-line pt-6 text-[13px] text-ink-muted">Last updated {UPDATED}.</p>
      </main>

      <footer className="border-t border-stone-line px-6 py-8 text-[13px] text-ink-muted sm:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-wrap justify-between gap-4">
          <Link href="/" className="font-serif tracking-[0.28em] text-charcoal no-underline">
            HINOSO
          </Link>
          <span>Images and films show a prototype design. The final product may differ.</span>
        </div>
      </footer>
    </div>
  );
}
