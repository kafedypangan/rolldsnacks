import type { Flavor } from "@/lib/content";
import { site, nutritionFootnote } from "@/lib/content";

const t = site.nutrition;

// Philippine FDA-style "Nutrition Facts" panel. Every value comes from data/flavors.json.
export function NutritionTable({ flavor }: { flavor: Flavor }) {
  return (
    <figure className="border-4 border-ink p-16" aria-labelledby={`${flavor.slug}-nf-title`}>
      <p id={`${flavor.slug}-nf-title`} className="rd-headline rd-headline--small">
        {t.tableTitle}
        <span className="sr-only">: {flavor.name}</span>
      </p>

      <dl className="mt-8 border-b-4 border-ink">
        {[
          [t.servingSize, flavor.servingSize],
          [t.servingsPerPack, flavor.servingsPerPack],
        ].map(([term, value]) => (
          <div key={term} className="flex justify-between gap-16 border-t border-ink py-8">
            <dt>{term}</dt>
            <dd className="text-right font-bold [overflow-wrap:anywhere]">{value}</dd>
          </div>
        ))}
      </dl>

      <table className="w-full table-fixed border-collapse">
        <colgroup>
          <col className="w-[40%]" />
          <col className="w-[30%]" />
          <col className="w-[30%]" />
        </colgroup>
        <thead>
          <tr className="border-b border-ink">
            <th scope="col" className="py-8 pr-8 text-left text-caption font-bold">{t.amountPerServing}</th>
            <th scope="col" className="py-8 pr-8 text-right text-caption font-bold">
              <span className="sr-only">Amount</span>
            </th>
            <th scope="col" className="py-8 text-right text-caption font-bold">{t.reiColumn}</th>
          </tr>
        </thead>
        <tbody>
          {flavor.nutrition.map((row) => (
            <tr key={row.label} className="border-b border-ink last:border-b-0 align-top">
              <th scope="row" className={`py-8 pr-8 text-left ${row.indent ? "pl-16 font-normal" : "font-bold"}`}>
                {row.label}
              </th>
              <td className="py-8 pr-8 text-right text-caption sm:text-body [overflow-wrap:anywhere]">
                {row.amount} <span className="whitespace-nowrap">{row.unit}</span>
              </td>
              <td className="py-8 text-right text-caption sm:text-body [overflow-wrap:anywhere]">{row.rei}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {nutritionFootnote ? <p className="mt-8 border-t-4 border-ink pt-8 text-caption">{nutritionFootnote}</p> : null}
    </figure>
  );
}
