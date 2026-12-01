/*
 * Website Care (US$199/month). The wording is the same as the earlier static
 * page (public/website-care.html, Sept 2026); only the design changed.
 * The main text is English on every language route (marked lang="en"),
 * with the Japanese section marked lang="ja". Links are mailto only: nothing
 * on this page creates an order.
 */
import { Eyebrow } from "./sections/Sections";

const FIT_CHECK =
  "mailto:info@nipporia.com?subject=Website%20Care%20-%20free%20fit%20check&body=Website%20URL%3A%0ABusiness%20name%3A%0ATechnology%20(if%20known)%3A%0ATop%20two%20issues%3A%0AAgency%20or%20website%20owner%3A";

const SCOPE = [
  {
    n: "01 / CHECK",
    title: "Catch the basics",
    text: "Monthly spot checks for broken links, obvious mobile layout problems and key-page availability. Test one agreed contact form using labelled test data only with your permission.",
  },
  {
    n: "02 / IMPROVE",
    title: "Use your two-hour allowance",
    text: "Small text or image updates, CSS fixes, broken links, page titles and straightforward frontend bugs. Investigation, implementation, testing and release all count toward the allowance.",
  },
  {
    n: "03 / UNDERSTAND",
    title: "See the work",
    text: "A monthly summary of checks, changes, time used and any remaining issues. Larger work is identified separately, never silently added to your bill.",
  },
];

const FIT = [
  "One existing React, Next.js or static HTML business website.",
  "Up to 10 agreed public pages and one simple contact form.",
  "Working source code, deployment access and a safe rollback path.",
  "Small maintenance requests with flexible, agreed turnaround.",
];
const NOT = [
  "E-commerce checkout, payment systems, login systems or sensitive-data applications.",
  "Redesigns, new features, major upgrades, migrations or incident recovery.",
  "WordPress/plugin administration, hosting bills, paid tools, ads or content campaigns.",
  "24/7 monitoring, emergency support, security certification or guaranteed sales/rankings.",
];

const START = [
  {
    title: "Send the URL",
    text: "Email the website address and the two things you most need help with. No passwords, payment details or confidential customer data.",
  },
  {
    title: "Confirm the fit",
    text: "We confirm the supported pages, access needs, first priorities, total fee and start date in writing. A broken build or large backlog may need a separate project first.",
  },
  {
    title: "Begin monthly care",
    text: "Service starts only after mutual agreement and the first payment. Your work allowance and monthly report repeat each paid service month.",
  },
];

const DETAILS = [
  {
    q: "What counts toward the two hours?",
    a: "Investigation, implementation, testing, communication about a change and deployment count toward the monthly two-hour fix allowance. Routine monthly checks and the standard report are separate inclusions. Work is prioritized together. Unused time does not roll over. No extra paid work is started without written agreement.",
  },
  {
    q: "When will you respond?",
    a: "Our email response target is within two business days, Monday to Friday excluding Japanese public holidays. This is a response target, not a guaranteed resolution time or an emergency service. Completion dates are agreed for the individual task.",
  },
  {
    q: "How do payments, cancellation and refunds work?",
    a: "The service fee is US$199 per month, including any tax collected by Nipporia on this fee. Hosting, domain and third-party charges remain yours. The first month is paid in advance after the scope is accepted. Any recurring billing requires your separate authorization. Email info@nipporia.com before your next renewal to cancel the next period; service remains available for the paid period. An unused first month may be cancelled for a full refund before work starts. After work starts, no partial-month refund is normally offered, except where legally required or where we cannot supply the agreed service. All details are confirmed in the written service agreement before payment.",
  },
  {
    q: "How is access handled?",
    a: "Use separate, least-privilege accounts or repository invitations. Never send passwords, API keys or payment details in an inquiry. Changes require an agreed backup or rollback path and release approval. No production form submissions, paid test orders or customer communications are made without explicit permission. Confidential code or customer data is not shared with third-party AI tools without the client's agreement.",
  },
  {
    q: "Does this change another Nipporia package?",
    a: "No. Website Care is a separate, limited-scope offer. Existing project warranties, included support periods and contracted prices remain unchanged. This page accepts inquiries, not automatic orders; the Website Care-specific agreement must be accepted before any service or billing begins.",
  },
];

const h2 = "font-unb text-[clamp(1.6rem,3.4vw,2.4rem)] font-bold leading-[1.2] tracking-[-0.01em]";

export default function WebsiteCarePage({ commerceHref, homeHref }: { commerceHref: string; homeHref: string }) {
  return (
    <div lang="en" dir="ltr">
      {/* first screen */}
      <section aria-labelledby="care-title" className="bg-ink text-paper">
        <div className="mx-auto grid max-w-[1280px] items-center gap-12 px-5 py-16 md:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] md:px-8 md:py-24">
          <div>
            <Eyebrow dark>Website Care / Monthly support</Eyebrow>
            <h1 id="care-title" className="mt-5 font-unb text-[clamp(2.1rem,5.2vw,4rem)] font-bold leading-[1.08] tracking-[-0.02em]">
              Small website fixes.
              <br />
              One predictable monthly plan.
            </h1>
            <p className="mt-6 max-w-xl text-[17px] leading-[1.8] text-paper/80">
              Keep your business website in shape without starting a new project for every small change. Monthly checks, practical fixes and a
              clear record of the work.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a href={FIT_CHECK} className="inline-flex h-12 items-center bg-nano px-6 font-bold text-ink transition-transform hover:-translate-y-0.5">
                Request a free fit check
              </a>
              <a href="#scope" className="np-link py-2 text-[15px]">
                See exactly what is included
              </a>
            </div>
            <ul className="mt-8 flex flex-wrap gap-2 text-[12px] font-bold">
              {["React / Next.js / static HTML", "One website", "No long-term lock-in"].map((t) => (
                <li key={t} className="border border-paper/30 px-2.5 py-1.5">
                  {t}
                </li>
              ))}
            </ul>
          </div>
          <aside aria-label="Price and key inclusions" className="border-2 border-ink bg-nano p-7 text-ink shadow-[10px_10px_0_#F4F1EA] md:p-9">
            <p className="font-unb text-[11px] uppercase tracking-[0.24em]">Website Care</p>
            <p className="mt-4 font-unb text-[clamp(3rem,6vw,4.2rem)] font-bold leading-none tracking-[-0.03em]">
              $199<span className="ms-2 font-zen text-[16px] font-normal tracking-normal">USD / month</span>
            </p>
            <p className="mt-4 text-[15px] leading-relaxed">
              One supported business website.
              <br />
              No setup fee after acceptance.
            </p>
            <ul className="mt-5 space-y-2 border-t-2 border-ink pt-5 text-[15px]">
              {[
                "Monthly checks of up to 10 public pages",
                "One simple contact-form check, with permission",
                "Up to 2 hours of small fixes each month",
                "One plain-language monthly work report",
              ].map((t) => (
                <li key={t} className="flex gap-3">
                  <span aria-hidden="true" className="mt-[0.55em] inline-block h-2 w-2 shrink-0 bg-ink" />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-[13px] leading-relaxed">
              Service fee includes any seller-collected tax. Your hosting, domain and third-party subscriptions stay separate. Site suitability and
              start date are agreed before payment.
            </p>
          </aside>
        </div>
      </section>

      {/* scope */}
      <section id="scope" aria-labelledby="scope-title" className="scroll-mt-16 bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-24">
          <Eyebrow>A small plan, with clear boundaries</Eyebrow>
          <h2 id="scope-title" className={`mt-4 ${h2}`}>
            Know what you are paying for.
          </h2>
          <p className="mt-4 max-w-2xl text-[16px] leading-[1.85] text-mute">
            For existing brochure, marketing and lead-generation websites. This is scheduled care, not an emergency response or a new website
            build.
          </p>
          <ol className="mt-10 grid gap-px border-2 border-ink bg-ink md:grid-cols-3">
            {SCOPE.map((s) => (
              <li key={s.n} className="bg-paper p-6 md:p-8">
                <span className="font-unb text-[12px] text-mute">{s.n}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-ink/80">{s.text}</p>
              </li>
            ))}
          </ol>
          <div className="mt-12 grid gap-10 md:grid-cols-2">
            {[
              { t: "A good fit", items: FIT, mark: "bg-nano ring-1 ring-ink" },
              { t: "Not included", items: NOT, mark: "border border-ink" },
            ].map((col) => (
              <div key={col.t}>
                <h3 className="border-b-2 border-ink pb-3 text-xl font-bold">{col.t}</h3>
                <ul className="mt-4 space-y-3 text-[15px] leading-[1.75]">
                  {col.items.map((i) => (
                    <li key={i} className="flex gap-3">
                      <span aria-hidden="true" className={`mt-[0.5em] inline-block h-2.5 w-2.5 shrink-0 ${col.mark}`} />
                      {i}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 border-2 border-ink bg-paper-2 p-6 md:p-8">
            <h3 className="text-xl font-bold">For design and marketing agencies, too.</h3>
            <p className="mt-3 max-w-3xl text-[15px] leading-[1.8]">
              Use the same plan for one eligible client website. You remain the client contact; reports can carry your agency name. Client
              authorization and confidentiality arrangements are agreed before access. This plan does not replace existing Nipporia contracts or
              their included support.
            </p>
          </div>
        </div>
      </section>

      {/* how to start */}
      <section aria-labelledby="start-steps" className="border-t-2 border-ink bg-paper">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-24">
          <h2 id="start-steps" className={h2}>
            Start with the website, not a sales call.
          </h2>
          <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-6">
            {START.map((s, i) => (
              <li key={s.title} className="border-t-2 border-ink pt-5">
                <span className="font-unb text-sm">0{i + 1}</span>
                <h3 className="mt-3 text-xl font-bold">{s.title}</h3>
                <p className="mt-3 text-[15px] leading-[1.8] text-mute">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Japanese */}
      <section id="japanese" lang="ja" aria-labelledby="care-ja" className="scroll-mt-16 border-t-2 border-ink bg-paper-2 font-zen">
        <div className="mx-auto max-w-[1280px] px-5 py-20 md:px-8 md:py-24">
          <Eyebrow>日本語でのご相談も可能です</Eyebrow>
          <h2 id="care-ja" className="mt-4 text-[clamp(1.6rem,3.4vw,2.4rem)] font-black leading-[1.3]">
            小規模なWebサイトの保守を、月額で。
          </h2>
          <div className="mt-5 max-w-3xl space-y-4 text-[16px] leading-[1.95]">
            <p>
              React・Next.js・静的HTMLで作られた既存の企業サイトやLP向けの限定プランです。1サイト・最大10ページの月次点検、月合計2時間までの軽微な修正、月次レポートを、月額199米ドルでご提供します。
            </p>
            <p>
              修正枠には調査・実装・テスト・公開作業を含みます。EC決済、会員機能、大規模改修、緊急対応は対象外です。適用される当方徴収の税金はサービス料金に含みます。サーバー・ドメイン等の費用は別途お客様負担となります。対応可否・開始日・契約条件は、お支払い前に書面で確認します。
            </p>
          </div>
          <a
            href="mailto:info@nipporia.com?subject=Website%20Care%20%E7%84%A1%E6%96%99%E7%9B%B8%E8%AB%87"
            className="np-link mt-6 inline-flex items-center gap-2 py-2 font-bold"
          >
            WebサイトURLをメールで送る <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>

      {/* terms */}
      <section id="terms" aria-labelledby="terms-title" className="scroll-mt-16 border-t-2 border-ink bg-paper">
        <div className="mx-auto grid max-w-[1280px] gap-10 px-5 py-20 md:grid-cols-12 md:px-8 md:py-24">
          <h2 id="terms-title" className={`md:col-span-4 ${h2}`}>
            The practical details.
          </h2>
          <div className="border-t-2 border-ink md:col-span-8">
            {DETAILS.map((d) => (
              <details key={d.q} className="np-faq group border-b-2 border-ink">
                <summary className="flex cursor-pointer list-none items-start gap-4 py-5 text-[17px] font-bold leading-snug outline-none focus-visible:bg-paper-2 [&::-webkit-details-marker]:hidden">
                  <span aria-hidden="true" className="relative mt-0.5 inline-block h-5 w-5 shrink-0 border-2 border-ink">
                    <span className="np-faq-stamp absolute inset-[3px] bg-nano opacity-0 group-open:opacity-100" />
                  </span>
                  <span className="flex-1">{d.q}</span>
                </summary>
                <p className="np-faq-body pb-6 ps-9 text-[15px] leading-[1.85] text-ink/80">{d.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* get started */}
      <section id="start" aria-labelledby="cta-title" className="scroll-mt-16 bg-nano">
        <div className="mx-auto grid max-w-[1280px] items-center gap-8 px-5 py-20 md:grid-cols-[1fr_auto] md:px-8 md:py-24">
          <div>
            <h2 id="cta-title" className={h2}>
              Send your URL. We will check the fit.
            </h2>
            <p className="mt-4 max-w-2xl text-[16px] leading-[1.8]">
              Include your business name, website URL and two small issues. We will confirm whether this plan is appropriate before discussing
              payment.
            </p>
            <p className="mt-2 text-[13px]">This opens your email app. It does not create an order or subscription.</p>
          </div>
          <a
            href="mailto:info@nipporia.com?subject=Website%20Care%20-%20free%20fit%20check"
            className="inline-flex h-14 items-center justify-self-start bg-ink px-7 font-bold text-paper transition-transform hover:-translate-y-0.5"
          >
            Email info@nipporia.com
          </a>
        </div>
        <div className="border-t-2 border-ink">
          <div className="mx-auto max-w-[1280px] px-5 py-6 text-[13px] leading-relaxed md:px-8">
            <strong>Nipporia / Mohamad Ghaith Alzin</strong> · Website development and support · Saitama, Japan ·{" "}
            <a href={homeHref} className="underline underline-offset-4">
              About Nipporia
            </a>{" "}
            ·{" "}
            <a href={commerceHref} className="underline underline-offset-4">
              Seller information
            </a>
            <br />
            Website Care offer prepared September 30, 2026.
          </div>
        </div>
      </section>
    </div>
  );
}
