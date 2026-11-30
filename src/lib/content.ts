import siteJson from "../../content/site.json";
import flavorsJson from "../../data/flavors.json";

export type NutritionRow = { label: string; amount: string; unit: string; rei: string; indent: number };
export type Flavor = {
  slug: string;
  name: string;
  line: string;
  servingSize: string;
  servingsPerPack: string;
  nutrition: NutritionRow[];
  ingredients: string;
  allergens: string;
};

export const site = siteJson;
export const flavors: Flavor[] = flavorsJson.flavors;
export const nutritionFootnote: string = flavorsJson.nutritionFootnote;
export const socialLinks = site.social.filter((s) => s.url.trim() !== "");
