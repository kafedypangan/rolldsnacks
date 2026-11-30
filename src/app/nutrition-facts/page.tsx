// DO NOT RENAME OR MOVE THIS ROUTE.
// /nutrition-facts is printed on packaging as a QR code, and the flavor anchors
// (#pizza, #taco, #burger, #birria, #sisig) come from the slugs in data/flavors.json.
import type { Metadata } from "next";
import Link from "next/link";
import { FlavorSwitcher } from "@/components/FlavorSwitcher";
import { Headline } from "@/components/Headline";
import { Label } from "@/components/Label";
import { Logo } from "@/components/Logo";
import { NutritionTable } from "@/components/NutritionTable";
import { flavors, site } from "@/lib/content";

const t = site.nutrition;
const gutter = "px-16 md:px-48";

export const metadata: Metadata = {
  title: site.meta.nutritionTitle,
  description: site.meta.nutritionDescription,
  alternates: { canonical: "/nutrition-facts" },
};

export default function NutritionFacts() {
  return (
    <div data-theme="cream" className="min-h-dvh bg-surface text-ink">
      <header id="top" className={`${gutter} pt-24 pb-32`}>
        <Link href="/" aria-label={t.homeLink} className="inline-block">
          <Logo ground="cream" width={120} priority />
        </Link>
        <Headline as="h1" lead={t.heading} className="mt-32" />
        <p className="mt-16 text-body-large">{t.intro}</p>
        <p className="mt-16 text-caption text-ink-soft">{t.placeholderNotice}</p>
      </header>

      <FlavorSwitcher items={flavors.map(({ slug, name }) => ({ slug, name }))} label={t.switcherLabel} />

      <main className="max-w-2xl">
        {flavors.map((f) => (
          <section
            key={f.slug}
            id={f.slug}
            aria-labelledby={`${f.slug}-name`}
            className={`${gutter} scroll-mt-64 border-b-4 border-ink py-48 last:border-b-0`}
          >
            <Headline id={`${f.slug}-name`} lead={f.name} />
            <p className="mt-8 text-ink-soft">{f.line}</p>

            <div className="mt-24">
              <NutritionTable flavor={f} />
            </div>

            <div className="mt-32">
              <Label as="h3">{t.ingredients}</Label>
              <p className="mt-8">{f.ingredients}</p>
            </div>
            <div className="mt-24">
              <Label as="h3">{t.allergens}</Label>
              <p className="mt-8 font-bold">{f.allergens}</p>
            </div>

            <a href="#top" className="mt-32 inline-block text-caption text-ink-soft underline underline-offset-4">
              {t.backToTop}
            </a>
          </section>
        ))}
      </main>

      <footer className={`${gutter} border-t-4 border-ink py-24 flex flex-wrap justify-between gap-16 text-caption text-ink-soft`}>
        <p>{site.footer.copyright}</p>
        <Link href="/" className="underline underline-offset-4">{t.homeLink}</Link>
      </footer>
    </div>
  );
}
