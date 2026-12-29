import { pageMetadata } from "@/lib/metadata";
import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/container";
import { PageIntro } from "@/components/ui";
import { Reveal } from "@/components/motion";
import { SOCIAL_LINKS } from "@/lib/nav";

export const metadata: Metadata = pageMetadata("/legal", {
  title: "Privacy, Sales Terms & Disclaimer",
  description:
    "How this site handles newsletter and purchase information, the terms for digital products, which privacy laws may apply, and the limits of the material published here.",
});

const UPDATED = "29 December 2026";
const EMAIL = "hello@mubienahsan.com";

/** Small helper so every section on this page looks the same. */
function Section({
  id,
  title,
  children,
}: {
  id: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className="scroll-mt-24">
      <Reveal>
        <h2 className="font-display pt-4 text-2xl text-ink">{title}</h2>
      </Reveal>
      <Reveal>
        <div className="mt-3 space-y-4">{children}</div>
      </Reveal>
    </section>
  );
}

export default function LegalPage() {
  return (
    <Container className="py-16 sm:py-20">
      <PageIntro
        eyebrow="The small print"
        title="Privacy, sales terms & disclaimer."
        tone="accent"
      >
        Written in plain language, because a policy nobody can read is not
        transparency. Ordinary visits are measured using aggregate, cookie-free analytics. If you request the newsletter or
        send a reader question or AI workshop enquiry, or buy a digital product, the information needed to deliver that service is
        handled as described below.
      </PageIntro>

      <div className="mt-14 space-y-6 prose-scale text-[1.05rem] leading-8 text-ink/85">
        <Reveal>
          <p className="text-sm text-muted">
            Last updated {UPDATED}. This site is run by me, Mubien, as an
            individual, from Toronto, Ontario, Canada. You can reach me at{" "}
            <a
              href={`mailto:${EMAIL}`}
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              {EMAIL}
            </a>
            .
          </p>
        </Reveal>

        <Section id="views" title="Views are my own">
          <p>
            This is my personal website. The opinions, projects, and writing here are my own and do not represent any organisation.
          </p>
          <p>
            I draw on public sources and my own personal experiments. This site contains no confidential organisational material.
          </p>
        </Section>

        <Section id="advice" title="This is not professional advice">
          <p>
            The courses, projects, writing, and digital products here are educational and operational planning materials. They are not
            legal, regulatory, compliance, audit, financial or investment
            advice, and they do not create any professional relationship between
            us.
          </p>
          <p>
            Some of what I write touches on governance and regulatory
            frameworks. Those frameworks change, they differ by jurisdiction,
            and your situation is not mine. If you are
            making a decision that carries real consequences, talk to someone
            qualified who knows your circumstances.
          </p>
        </Section>

        <Section id="technical" title="Following the technical content">
          <p>
            My courses ask you to install software, run commands and publish
            things to the internet. I have tested what I describe, but I cannot
            test it on your machine, your account or your network, and tools
            change after I write about them.
          </p>
          <p>
            Read what you are about to run before you run it. That is genuinely
            good practice rather than a formality, and it is a habit I teach in
            the courses themselves. Everything here is offered as is, with no
            warranty, and you are responsible for what you choose to do on your
            own systems and accounts.
          </p>
        </Section>

        <Section id="collect" title="What this site collects">
          <p>
            I use Vercel Web Analytics to understand how many people visit,
            which public pages they read, and how they discover the site.
            This helps me decide what to write, build and improve. I do not
            use advertising trackers or build individual reader profiles.
          </p>
          <ul className="my-4 list-disc space-y-2 pl-6 marker:text-accent">
            <li>Aggregate website traffic, including page views, estimated unique visitors, referrers, approximate location, device and browser information</li>
            <li>Vercel Web Analytics does not use tracking cookies; its visitor session identifier is discarded after 24 hours. The analytics integration excludes private and transaction routes and strips query strings and fragments from tracked page URLs.</li>
            <li>Local browser storage may remember signup-related preferences and whether this browser has confirmed a newsletter subscription. If you ask for the guide, your browser also remembers the email address you entered. None of this is used to identify readers in analytics.</li>
            <li>Newsletter signup, reader questions, AI workshop enquiries and purchases are handled separately as described below. I do not send form email addresses or purchase details as analytics events.</li>
            <li>No advertising and no sale of personal information.</li>
          </ul>
          <p>
            Website analytics is provided by Vercel and is used only for
            aggregated measurement. See{" "}
            <a href="https://vercel.com/docs/analytics/privacy-policy" target="_blank" rel="noopener noreferrer" className="font-medium text-accent underline">
              Vercel&apos;s Web Analytics privacy information
            </a>. You can use your browser&apos;s privacy controls to limit analytics requests.
          </p>
        </Section>

        <Section id="hosting" title="Hosting, server logs and where they live">
          <p>
            This site is hosted by Vercel. Like every web host, their servers
            record standard technical information when a page is requested,
            which typically includes your IP address, the page you asked for,
            the time, and your browser type. That happens for delivery,
            security, and to keep the site running, alongside the aggregate analytics described above. I do not use logs to build
            a profile of you and I do not combine it with anything else.
          </p>
          <p>
            <strong className="text-ink">Where that data sits matters</strong>,
            so I will be specific. Vercel serves this site from a global
            network, and requests from Canada are usually handled close by, but
            Vercel is a company based in the United States and technical log
            data may be stored or processed outside Canada. While it is outside
            the country it is subject to the laws of wherever it sits, which can
            include lawful access by foreign courts and government agencies.
            That is true of most of the web, and I would rather say it than
            leave you to assume otherwise.
          </p>
        </Section>

        <Section id="email" title="If you email me">
          <p>
            My email address is published on this page and on the{" "}
            <Link
              href="/about"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              About page
            </Link>
            . If you write to me, I will have whatever you send: your address,
            your name if you give it, and the content of your message. I use it
            to reply to you and for nothing else. Writing to me will never put
            you on the newsletter, and I will not pass your message on.
          </p>
          <p>
            Email is not a secure channel. Please do not send me anything
            confidential, and particularly not anything belonging to your
            organisation or anyone whose information you are responsible for.
          </p>
        </Section>

        <Section id="reader-questions" title="Reader questions and challenges">
          <p>
            When you use the reader-question form, I receive your question or challenge and any optional profession or reply email you provide.
            Vercel runs the form and Brevo delivers your message to my email inbox. I use these submissions to understand what readers need, plan future content and respond if you provide a reply address. This form does not subscribe you to any mailing list.
          </p>
          <p>
            Please leave out confidential or sensitive information, including information about other people. Email and hosting providers may process messages outside Canada. If I write about a question, I will not publish identifying details or quote your private message without your permission. You can email me to ask me to delete your submission.
          </p>
        </Section>

        <Section id="workshop-enquiries" title="AI workshop enquiries">
          <p>
            The AI workshop enquiry form asks for your name, email address, AI experience level, learning goal, problem or challenge, and an optional preferred date. The form runs on Vercel and uses
            Brevo to deliver those details to my email inbox. I use them to
            respond to your enquiry and discuss the workshop. They
            are not added to a newsletter or marketing list.
          </p>
          <p>
            Email providers may process your information outside Canada.
            Please leave out confidential information or material you do not have permission to share in the enquiry form. You can email me to ask for your enquiry to
            be deleted. I keep correspondence only as needed to handle the
            enquiry or any service you choose to arrange.
          </p>
          <p>
            The AI workshop is an independent educational service. Sending
            an enquiry does not make a booking or take a payment. Before any
            payment, I will confirm scope, dates, price, and cancellation and
            rescheduling terms in writing. The service does not include
            a professional qualification or a guarantee of a production-ready result.
          </p>
        </Section>

        <Section id="mail" title="The newsletter">
          <p>
            Frozen Truth by Mubien Ahsan is my newsletter. There are two ways to
            join. On a newsletter form, you enter your address and click the
            confirmation link I email you, and until you click it your address
            is not added to any list.
          </p>
          <p>
            When you ask for The First Build, my free guide, you can download it
            right away and I email you a copy. The form also adds you to Frozen
            Truth, unless you untick the box that says so. There is no
            confirmation link in that case. Either way, I keep your address on
            the list of people who asked for the guide.
          </p>
          <p>
            In December 2026 I also added people who had signed up for the
            First Build guide or for Fable. I emailed them first to say so,
            and every letter has an unsubscribe link that takes them off the
            list.
          </p>
          <p>
            I hold your email address, which signup placement you used and the
            date you signed up. Brevo also records when letters are opened and
            links are clicked, which I use to see how many people read each
            letter. I hold no name, and nothing I have inferred about you.
          </p>
          <p>
            The list runs on{" "}
            <a
              href="https://www.brevo.com/legal/privacypolicy/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              Brevo
            </a>
            , a French company, so your address sits on their servers under the
            GDPR and they process it only on my instructions.
          </p>
          <p>
            Every newsletter email carries a working
            unsubscribe link, and unsubscribing is immediate. If you would
            rather be deleted outright than merely unsubscribed, email me and I
            will remove you. I will not import addresses from people who emailed
            me, and I will not pass the list to anyone.
          </p>
        </Section>

        <Section id="purchases" title="Buying a digital product">
          <p>
            The AI Product Launch Execution Kit is a one-time digital purchase priced in Canadian
            dollars. The purchase button opens a Stripe-hosted checkout. Stripe collects the email,
            payment method, billing information, IP address, and technical details needed to process
            the payment, prevent fraud, provide receipts, and meet its legal obligations. I receive
            the transaction record and customer email needed to support the purchase. I do not see
            or store your full card number.
          </p>
          <p>
            Stripe handles that information under its{" "}
            <a
              href="https://stripe.com/ca/privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              privacy policy
            </a>
            . After successful payment, Stripe confirms the purchase to this site and I use the
            checkout email only to send a signed, time-limited download link. Brevo delivers that
            email for me, so it receives your address too. No site account is created and the payment
            does not add you to the newsletter.
          </p>
          <p>
            Digital access is provided by email shortly after payment, so purchases are generally
            final once access is delivered. If you were charged twice, a file is broken, the email
            does not arrive, or the product is materially different from its description, email me
            at {EMAIL} and I will make it right. Nothing here limits a consumer right that cannot be
            excluded under applicable law.
          </p>
          <p>
            The included single-purchaser licence allows your own work, including work for your
            clients, and internal work within one organisation. It does not permit public sharing,
            resale, sublicensing, or distribution of the reusable source files. The complete licence is included with the download.
          </p>
        </Section>

        <Section id="law" title="Which privacy laws apply">
          <p>
            I am in Ontario, Canada, so the relevant federal law is the{" "}
            <strong className="text-ink">
              Personal Information Protection and Electronic Documents Act
            </strong>{" "}
            (PIPEDA). PIPEDA governs how organisations handle personal
            information in the course of commercial activity. Because this site
            sells a digital product, I treat purchase-related personal information
            as commercial activity and apply the accountability, purpose,
            consent, safeguarding, access, and retention principles relevant to it.
            Ontario has no separate private-sector privacy law of general application.
          </p>
          <p>
            I have written this policy to the PIPEDA standard regardless.
            The practical commitment is simple: collect only what is needed for
            delivery, payment records, support, fraud prevention, and legal duties;
            protect it; and do not reuse purchase data for marketing without consent.
          </p>
          <p>
            Readers elsewhere are welcome and their law travels with them. If
            you are in the United Kingdom or the European Union, the UK GDPR and
            the GDPR give you rights over your personal information regardless
            of where I am. If you are in Quebec, British Columbia or Alberta,
            those provinces have their own private sector privacy statutes. In
            each case, email me to exercise a right and I will respond based on
            the law and the information actually held by me or my service providers.
          </p>
        </Section>

        <Section id="rights" title="Your rights, and how to complain">
          <p>
            You have the right to ask what personal information I hold about
            you, to have it corrected, to have it deleted, and to object to how
            it is used. To do any of that, or to have our correspondence
            deleted, email me and ask. I will not charge you and I will not make
            it difficult.
          </p>
          <p>
            If you are not happy with how I have handled something, you can
            complain to a regulator. In Canada that is the{" "}
            <a
              href="https://www.priv.gc.ca/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              Office of the Privacy Commissioner of Canada
            </a>
            . In the UK it is the Information Commissioner&apos;s Office, and in
            the EU it is your national data protection authority.
          </p>
        </Section>

        <Section id="children" title="Children">
          <p>
            This site is written for adults and is not directed at children. I
            do not knowingly collect information about children.
          </p>
        </Section>

        <Section id="links" title="Links to other places">
          <p>
            This site links out to other people&apos;s work: courses, essays,
            tools, and my own projects on other domains. Once you follow a link
            you are on someone else&apos;s site, under their terms and their
            privacy practices, not mine. A link is a recommendation to read
            something, not an endorsement of how that site handles your data.
          </p>
          <p>
            The same goes for my profiles on{" "}
            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              LinkedIn
            </a>{" "}
            and{" "}
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-accent underline decoration-accent/30 hover:decoration-accent"
            >
              Instagram
            </a>
            , which are run by those companies under their own rules.
          </p>
        </Section>

        <Section id="changes" title="Changes to this page">
          <p>
            If I add anything that changes the answers here, such as a
            community or a different analytics service, I will update this page and change the date
            at the top before it goes live rather than after.
            Until then, what is written above is what happens.
          </p>
        </Section>
      </div>
    </Container>
  );
}
