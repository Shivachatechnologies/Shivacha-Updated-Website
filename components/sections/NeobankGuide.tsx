import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { LinkButton, Section, SectionHeader } from "@/components/ui/primitives";
import {
  neobankCardControls,
  neobankComparison,
  neobankCostIncluded,
  neobankCostSeparate,
  neobankLaunchSteps,
  neobankOwnership,
  neobankWhoFor,
} from "@/data/neobankGuide";

/**
 * Flagship guide sections for /products/neobank only.
 * Content lives in data/neobankGuide.ts (truth rules documented there).
 */

export function NeobankGuideTop() {
  return (
    <>
      <Section id="who-it-is-for">
        <SectionHeader
          eyebrow="Who it is for"
          title="Who launches a white label neobank card platform?"
          lede="Shivacha works as the technology partner behind the brand: you bring the proposition and the regulated route, we implement the platform. It fits best when speed to a working product matters more than building commodity banking foundations from zero."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {neobankWhoFor.map((item) => (
            <div key={item.title} className="card p-6">
              <p className="font-semibold text-fg">{item.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">
          It is not a licence in a box. If you do not yet have a licensed banking or issuing partner, that route has to be
          agreed before accounts and cards can go live — our{" "}
          <Link href="/services/neobank-development" className="font-semibold text-brand-blue hover:text-fg">
            neobank development services
          </Link>{" "}
          cover how the platform and the partner integration are planned together.
        </p>
      </Section>

      <Section id="launch-steps">
        <SectionHeader
          eyebrow="Launch plan"
          title="From signed scope to launch-ready in 3–4 weeks."
          lede="Week-by-week software implementation for a defined white-label configuration. Advanced builds run 4–6+ weeks. Licensed-partner approval and BIN sponsorship run in parallel on the partner's timeline — they are the usual long pole, so they start in week 1."
        />
        <ol className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          {neobankLaunchSteps.map((step) => (
            <li key={step.week} className="card flex flex-col p-6">
              <p className="eyebrow mb-2">{step.week}</p>
              <p className="text-lg font-semibold tracking-tight text-fg">{step.title}</p>
              <ul className="mt-3 space-y-2.5">
                {step.points.map((point) => (
                  <li key={point} className="flex items-start gap-2 text-sm leading-relaxed text-muted">
                    <Check className="mt-0.5 size-3.5 shrink-0 text-brand-teal" aria-hidden />
                    {point}
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex flex-wrap gap-3">
          <LinkButton href="/request-demo?product=Neobank%20%2B%20Card" track="demo:neobank-launch-steps">
            See the platform demo
          </LinkButton>
          <LinkButton href="/book-a-meeting?product=Neobank%20%2B%20Card" variant="secondary" track="demo:neobank-launch-book">
            Book a discovery call
          </LinkButton>
        </div>
      </Section>

      <Section id="cost">
        <SectionHeader
          eyebrow="Cost guidance"
          title="What a white label neobank card platform costs."
          lede="Projects typically start from USD 10,000, fixed-quoted after a short discovery call — the exact price depends on markets, modules, partners and integrations, so it is confirmed in the proposal after you have seen the demo, not guessed on a web page. Branded Card setup on its own is USD 10,000 plus USD 499/month."
        />
        <div className="grid gap-4 lg:grid-cols-2">
          <div className="card p-6 sm:p-8">
            <p className="font-semibold text-fg">Included in the implementation scope</p>
            <ul className="mt-4 space-y-2.5">
              {neobankCostIncluded.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-muted">
                  <Check className="mt-1 size-4 shrink-0 text-brand-teal" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="card p-6 sm:p-8">
            <p className="font-semibold text-fg">Charged separately by partners and providers</p>
            <ul className="mt-4 space-y-2.5">
              {neobankCostSeparate.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-[15px] leading-relaxed text-muted">
                  <ArrowRight className="mt-1 size-4 shrink-0 text-dim" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              We state this split up front because partner fees are where neobank budgets usually surprise founders.
              The discovery call maps your partner route so the full first-year cost picture is clear before you sign.
            </p>
          </div>
        </div>
      </Section>
    </>
  );
}

export function NeobankGuideBottom() {
  return (
    <>
      <Section id="comparison">
        <SectionHeader
          eyebrow="Build vs white-label"
          title="White-label platform vs building a neobank from zero."
          lede="Both routes can work. The honest trade-off is time and delivery risk against total freedom — and where your team's first year is spent."
        />
        <div className="overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[720px] border-collapse text-left text-[15px]">
            <thead>
              <tr className="band-muted border-b border-line">
                <th scope="col" className="p-4 font-semibold text-fg sm:p-5">Decision</th>
                <th scope="col" className="p-4 font-semibold text-fg sm:p-5">White label neobank card platform (Shivacha)</th>
                <th scope="col" className="p-4 font-semibold text-fg sm:p-5">Build from zero in-house</th>
              </tr>
            </thead>
            <tbody>
              {neobankComparison.map((row) => (
                <tr key={row.label} className="border-b border-line align-top last:border-b-0">
                  <th scope="row" className="p-4 font-semibold text-fg sm:p-5">{row.label}</th>
                  <td className="p-4 leading-relaxed text-muted sm:p-5">{row.whiteLabel}</td>
                  <td className="p-4 leading-relaxed text-muted sm:p-5">{row.fromZero}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Section>

      <Section id="card-controls">
        <SectionHeader
          eyebrow="Card controls"
          title="Card controls customers expect, operations can govern."
          lede="Virtual and physical cards are managed in the app by the customer and governed from your admin console. Final availability of each control depends on the issuing partner and processor contracted for your programme — confirmed during discovery, before you commit."
        />
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {neobankCardControls.map((item) => (
            <div key={item.title} className="card p-6">
              <p className="font-semibold text-fg">{item.title}</p>
              <p className="mt-2 text-sm leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">
          Running a card programme at larger scale? See the{" "}
          <Link href="/products/card-management" className="font-semibold text-brand-blue hover:text-fg">
            card management system
          </Link>{" "}
          and the{" "}
          <Link href="/products/crypto-card" className="font-semibold text-brand-blue hover:text-fg">
            Branded Card platform
          </Link>{" "}
          for standalone card launches.
        </p>
      </Section>

      <Section id="ownership">
        <SectionHeader
          eyebrow="Source code & IP"
          title="Ownership, written into the agreement."
          lede="No vague promises. What you own, what you license and what stays with partners is defined before the project starts."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {neobankOwnership.map((item) => (
            <div key={item.title} className="card p-6">
              <p className="font-semibold text-fg">{item.title}</p>
              <p className="mt-2 text-[15px] leading-relaxed text-muted">{item.text}</p>
            </div>
          ))}
        </div>
        <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-muted">
          How we approach security, deployment and partner boundaries is documented in the{" "}
          <Link href="/trust" className="font-semibold text-brand-blue hover:text-fg">
            Trust Center
          </Link>
          , and a conceptual neobank reference architecture is walked through in{" "}
          <Link href="/work/northpeak-financial-digital-banking" className="font-semibold text-brand-blue hover:text-fg">
            our digital-banking reference architecture
          </Link>{" "}
          (illustrative company name, no client results claimed).
        </p>
      </Section>
    </>
  );
}
