import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import ts from "typescript";
const english = JSON.parse(
  readFileSync(new URL("../src/locales/en.json", import.meta.url), "utf8"),
);
const products = JSON.parse(
  readFileSync(new URL("../src/catalog.json", import.meta.url), "utf8"),
);
const domains = JSON.parse(
  readFileSync(new URL("../src/domains.json", import.meta.url), "utf8"),
);
const domainIds = domains.map((domain) => domain.id);
test("toutes les fiches sont complètes en français et en anglais", () => {
  assert.ok(products.length > 0);
  assert.equal(new Set(products.map((p) => p.id)).size, products.length);
  for (const product of products) {
    assert.ok(domainIds.includes(product.category), product.id);
    assert.equal(product.url, undefined);
    for (const lang of ["fr", "en"]) {
      for (const field of [
        "name",
        "label",
        "text",
        "best",
        "overview",
        "example",
        "licensing",
      ])
        assert.ok(
          product[lang][field].length > 10,
          `${product.id} ${lang} ${field}`,
        );
      assert.ok(product[lang].overview.length > 200);
      for (const field of ["tags", "capabilities", "prerequisites"])
        assert.ok(product[lang][field].length >= 3);
    }
  }
});
test("la traduction anglaise couvre les textes de l’interface et des données dynamiques", () => {
  const required = new Set();
  const identical = new Set(["+221…", "14.7167° N   17.4677° W", "Cloud"]);
  function visit(node) {
    if (
      ts.isCallExpression(node) &&
      node.expression.getText(ast) === "t" &&
      node.arguments.length &&
      ts.isStringLiteral(node.arguments[0])
    )
      required.add(node.arguments[0].text);
    if (
      ts.isPropertyAssignment(node) &&
      ["q", "a", "n", "title", "text", "t", "name"].includes(
        node.name.getText(ast),
      ) &&
      ts.isStringLiteral(node.initializer)
    )
      required.add(node.initializer.text);
    ts.forEachChild(node, visit);
  }
  for (const name of ["main.tsx", "HeroSectors.tsx", "SolutionsCatalog.tsx"]) {
    const src = readFileSync(new URL(`../src/${name}`, import.meta.url), "utf8");
    var ast = ts.createSourceFile(name, src, ts.ScriptTarget.Latest, true, ts.ScriptKind.TSX);
    visit(ast);
  }
  for (const key of required)
    assert.ok(
      english[key] || identical.has(key),
      `Traduction manquante : ${key}`,
    );
});
test("chaque domaine est complet : textes, fiches, icône, couleurs et orientation", () => {
  assert.equal(new Set(domainIds).size, domains.length);
  const icons = readFileSync(new URL("../src/domains.ts", import.meta.url), "utf8");
  const theme = readFileSync(new URL("../src/theme.css", import.meta.url), "utf8");
  const options = JSON.parse(
    readFileSync(new URL("../src/project-options.json", import.meta.url), "utf8"),
  );
  assert.deepEqual(
    options.map((option) => option.id).sort(),
    [...domainIds].sort(),
  );
  for (const domain of domains) {
    for (const lang of ["fr", "en"]) {
      const copy = domain[lang];
      for (const field of ["name", "text", "action", "headline"])
        assert.ok(copy[field].length > 3, `${domain.id} ${lang} ${field}`);
      if (domain.image)
        assert.ok(copy.imageAlt.length > 3, `${domain.id} ${lang} imageAlt`);
      assert.ok(copy.items.length >= 3, `${domain.id} ${lang} items`);
    }
    assert.ok(
      products.some((product) => product.category === domain.id),
      `aucune fiche pour ${domain.id}`,
    );
    assert.match(icons, new RegExp(`\\b${domain.id}: \\w+`), `icône ${domain.id}`);
    assert.match(theme, new RegExp(`\\.domain-${domain.id} \\{`), `couleurs ${domain.id}`);
    if (domain.image)
      assert.ok(
        existsSync(new URL(`../public${domain.image}`, import.meta.url)),
        `photo absente : ${domain.image}`,
      );
  }
});
test("chaque page et chaque domaine a sa page pré-rendue servie par Vercel", () => {
  const vercel = JSON.parse(
    readFileSync(new URL("../vercel.json", import.meta.url), "utf8"),
  );
  const destinations = new Set(vercel.rewrites.map((rule) => rule.destination));
  for (const lang of ["fr", "en"]) {
    for (const file of ["solutions", "ressources", "societe"])
      assert.ok(destinations.has(`/_pages/${lang}/${file}.html`), `${lang} ${file}`);
    for (const id of domainIds)
      assert.ok(
        destinations.has(`/_pages/${lang}/solutions-${id}.html`),
        `${lang} ${id}`,
      );
  }
  assert.ok(destinations.has("/_pages/en/home.html"));
  // Les règles d’un domaine précis passent avant la page Solutions générale.
  const firstGeneral = vercel.rewrites.findIndex(
    (rule) => rule.source === "/solutions" && !rule.has?.some((h) => h.key === "categorie"),
  );
  const lastDomain = vercel.rewrites.findLastIndex((rule) =>
    rule.has?.some((h) => h.key === "categorie"),
  );
  assert.ok(lastDomain < firstGeneral);
});
test("les photos des fiches existent", () => {
  for (const product of products)
    if (product.image)
      assert.ok(
        existsSync(new URL(`../public${product.image}`, import.meta.url)),
        `photo absente : ${product.image}`,
      );
});
test("chaque fiche a son icône et l’orientation ne cite que des fiches existantes", () => {
  const icons = readFileSync(
    new URL("../src/solutionIcons.ts", import.meta.url),
    "utf8",
  );
  for (const product of products)
    assert.match(
      icons,
      new RegExp(`^\\s+"?${product.id}"?: \\w+,`, "m"),
      `icône manquante : ${product.id}`,
    );
  const ids = new Set(products.map((product) => product.id));
  const options = JSON.parse(
    readFileSync(new URL("../src/project-options.json", import.meta.url), "utf8"),
  );
  for (const option of options)
    for (const choice of option.choices) {
      const product = products.find((p) => p.id === choice.solution);
      assert.ok(product, `fiche inconnue : ${choice.solution}`);
      assert.equal(product.category, option.id, choice.solution);
      for (const related of choice.related)
        assert.ok(ids.has(related), `fiche liée inconnue : ${related}`);
    }
});
test("les partenaires cités par les fiches existent et sont complets", () => {
  const partners = JSON.parse(
    readFileSync(new URL("../src/partners.json", import.meta.url), "utf8"),
  );
  const ids = new Set(partners.map((partner) => partner.id));
  assert.equal(ids.size, partners.length);
  for (const partner of partners) {
    assert.match(partner.url, /^https:\/\//, partner.id);
    assert.ok(partner.name.length > 1, partner.id);
    for (const lang of ["fr", "en"])
      for (const field of ["mention", "description"])
        assert.ok(
          partner[lang][field].length > 3,
          `${partner.id} ${lang} ${field}`,
        );
  }
  for (const product of products) {
    if (product.partners === undefined) continue;
    assert.ok(Array.isArray(product.partners), product.id);
    for (const id of product.partners)
      assert.ok(ids.has(id), `partenaire inconnu ${id} sur ${product.id}`);
  }
});
