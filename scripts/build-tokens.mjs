// Generates src/styles/tokens.css from the design system's tokens.json.
// tokens.json is the single source of truth: never edit tokens.css by hand.
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";

const t = JSON.parse(readFileSync(new URL("../tokens.json", import.meta.url), "utf8"));
const ref = (v) => (typeof v === "string" ? v.replace(/^\{(.+)\}$/, "var(--$1)") : v);

const base = [];
const themed = {}; // themeId -> lines
for (const { name, value } of t.color.tokens) {
  if (typeof value === "string") base.push(`  --${name}: ${ref(value)};`);
  else for (const [theme, v] of Object.entries(value)) (themed[theme] ??= []).push(`  --${name}: ${ref(v)};`);
}
for (const [k, v] of Object.entries(t.type.families)) base.push(`  --font-${k}-fallback: ${v};`);
for (const { name, value } of t.spacing.tokens) base.push(`  --${name}: ${value};`);
for (const { name, value } of t.radius.tokens) base.push(`  --${name}: ${value};`);
for (const g of t.type.groups) for (const s of g.styles) {
  base.push(`  --type-${s.name}-size: ${s.fontSize};`);
  base.push(`  --type-${s.name}-line: ${s.lineHeight};`);
}

const [primary] = t.color.themes;
let css = `/* GENERATED from tokens.json by scripts/build-tokens.mjs. Do not edit. */\n:root {\n${base.join("\n")}\n}\n`;
for (const { id } of t.color.themes) {
  const sel = id === primary.id ? `:root, [data-theme="${id}"]` : `[data-theme="${id}"]`;
  css += `${sel} {\n${themed[id].join("\n")}\n}\n`;
}
mkdirSync(new URL("../src/styles/", import.meta.url), { recursive: true });
writeFileSync(new URL("../src/styles/tokens.css", import.meta.url), css);
console.log("tokens.css written");
