import Image from "next/image";
import Link from "next/link";
import { ColorBlock } from "@/components/ColorBlock";
import { Headline } from "@/components/Headline";
import { Label } from "@/components/Label";
import { Logo } from "@/components/Logo";
import { MenuLine } from "@/components/MenuLine";
import { flavors, site, socialLinks } from "@/lib/content";

const t = site.home;
const gutter = "px-16 md:px-48 lg:px-64";

export default function Home() {
  return (
    <div data-theme="oxblood" className="min-h-dvh bg-surface text-ink">
      <header className={`${gutter} py-24 md:py-32`}>
        <Logo ground="oxblood" width={168} priority />
      </header>

      <main>
        {/* The split: photo in one half, color block with the headline in the other. */}
        <section className="grid md:grid-cols-2">
          <div className="relative aspect-[1206/992] md:aspect-auto md:min-h-full">
            <Image
              src="/brand/product-photo-fried-rolls.jpg"
              alt={t.photoAlt}
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
          <ColorBlock color="red" className="flex flex-col justify-end p-24! md:p-48! md:min-h-[min(80vh,640px)]">
            <Headline as="h1" lead={t.headline.lead} punch={t.headline.punch} />
          </ColorBlock>
        </section>

        <section className={`${gutter} py-48 md:py-64 max-w-4xl`}>
          <Label accent>{t.eyebrow}</Label>
          <p className="mt-16 text-body-large">{t.intro}</p>
        </section>

        <section className={`${gutter} pb-48 md:pb-64`} aria-labelledby="flavors">
          <Headline id="flavors" size="small" lead={t.flavorsHeading} />
          <ul className="mt-24 grid gap-24 md:grid-cols-2 lg:grid-cols-3 md:gap-x-48">
            {flavors.map((f) => (
              <MenuLine key={f.slug} name={f.name} note={f.line} />
            ))}
          </ul>
        </section>

        {socialLinks.length > 0 ? (
          <section className={`${gutter} pb-48 md:pb-64`} aria-labelledby="follow">
            <Label as="h2" className="text-ink-soft!">
              <span id="follow">{t.followHeading}</span>
            </Label>
            <p className="mt-8">{t.followNote}</p>
            <ul className="mt-16 flex flex-col gap-12">
              {socialLinks.map((s) => (
                <li key={s.name}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="rd-label rd-label--accent underline decoration-4 underline-offset-8">
                    {s.name} {s.handle}
                  </a>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </main>

      <footer className={`${gutter} border-t-4 border-ink py-24 flex flex-wrap justify-between gap-16 text-caption text-ink-soft`}>
        <p>{site.footer.copyright}</p>
        <Link href="/nutrition-facts" className="underline underline-offset-4">
          {site.footer.nutritionLink}
        </Link>
      </footer>
    </div>
  );
}
