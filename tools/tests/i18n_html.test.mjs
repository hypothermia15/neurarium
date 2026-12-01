// Unit tests for public/js/i18n.js t / tHtml, run by tools/tests/test_js_units.py
// via `node --test`. i18n.js is a classic script (an IIFE that sets
// window.__I18N__), so it runs in a vm context with the few browser globals it
// touches stubbed.
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";

// The string tables load first, as in index.html: i18n.js reads them off a global.
const SRC = ["i18n/en.js", "i18n/fr.js", "i18n/tr.js", "i18n.js"]
  .map((f) => readFileSync(new URL(`../../public/js/${f}`, import.meta.url), "utf8"));

function loadI18n({ languages = ["en"], saved = "en" } = {}) {
  const window = { location: { search: "" } };
  const ctx = {
    window,
    URLSearchParams,
    localStorage: { getItem: () => saved, setItem() {} },
    navigator: { languages },
    document: { documentElement: {}, addEventListener() {} },
  };
  vm.createContext(ctx);
  for (const src of SRC) vm.runInContext(src, ctx);
  return { i18n: window.__I18N__, messages: window.__I18N_MESSAGES__ };
}

test("tHtml escapes interpolated values, t leaves them raw", () => {
  const { i18n: { t, tHtml } } = loadI18n();
  const evil = '<img src=x onerror="alert(1)">&';
  assert.equal(t("tour.step", { n: evil, total: 2 }).includes(evil), true);
  const safe = tHtml("tour.step", { n: evil, total: 2 });
  assert.equal(safe.includes("<img"), false);
  assert.ok(safe.includes("&lt;img src=x onerror=&quot;alert(1)&quot;&gt;&amp;"));
});

test("tHtml keeps the catalogue entry's own markup and equals t without vars", () => {
  const { i18n: { t, tHtml } } = loadI18n();
  assert.equal(tHtml("tour.welcome.body"), t("tour.welcome.body"));
  assert.equal(tHtml("no.such.key"), "no.such.key");
});

test("tr message table matches every key and placeholder in en", () => {
  const { messages: { en, tr } } = loadI18n();
  const enKeys = Object.keys(en);
  const trKeys = Object.keys(tr);
  assert.deepEqual(enKeys.filter((k) => !(k in tr)), []);
  assert.deepEqual(trKeys.filter((k) => !(k in en)), []);
  const ph = /\{([a-zA-Z0-9_]+)\}/g;
  const getPh = (s) => [...new Set([...s.matchAll(ph)].map((m) => m[1]))].sort();
  for (const k of enKeys) {
    const want = getPh(en[k]).filter((p) => !(k.startsWith("time.") && p === "s"));
    assert.deepEqual(getPh(tr[k]), want, `placeholder mismatch for ${k}`);
  }
});

test("detectLang picks tr for tr-TR and en for en", () => {
  assert.equal(loadI18n({ languages: ["tr-TR"], saved: null }).i18n.lang, "tr");
  assert.equal(loadI18n({ languages: ["en"], saved: null }).i18n.lang, "en");
});

test("tr data loader translates anatomy, labels and bilingual search names", async () => {
  const PUBLIC = new URL("../../public/", import.meta.url);
  globalThis.window = globalThis;
  globalThis.location = { search: "?lang=tr" };
  globalThis.localStorage = { getItem: () => null, setItem() {} };
  globalThis.document = { documentElement: {}, addEventListener() {} };
  Object.defineProperty(globalThis, "navigator",
    { value: { languages: ["tr-TR"] }, configurable: true });
  for (const src of SRC) vm.runInThisContext(src);
  globalThis.fetch = async (url) => {
    try {
      return new Response(readFileSync(new URL(url, PUBLIC)), { status: 200 });
    } catch {
      return new Response("", { status: 404, statusText: "Not Found" });
    }
  };
  const origErr = console.error;
  console.error = () => {};
  try {
    const { loadBrainData, loadSearchNames } = await import(new URL("js/data.js", PUBLIC));
    const data = await loadBrainData("data", null, { shapes: false });
    const hip = data.structures.find((s) => s.id === "hippocampus_R");
    const thal = data.structures.find((s) => s.id === "thalamus_R");
    assert.equal(hip.base_name, "Hipokampus");
    assert.equal(thal.base_name, "Talamus");
    assert.equal(data.meta.groupLabels.lobe, "Loblar");
    assert.equal(data.meta.drugCategoryLabels.adhd_nonstimulant, "Uyarıcı olmayan (DEHB)");
    assert.equal(data.meta.receptorFamilyLabels.dopaminergic, "Dopaminerjik");
    assert.equal(data.meta.drugEffectLabels.boost, "Artırır");
    assert.equal(globalThis.__I18N__.pick("Akathisia"), "Akatizi");

    const other = await loadSearchNames("data");
    assert.equal(other("Hipokampus"), "Hippocampus");
    assert.equal(other("Hippocampus"), "Hipokampus");
    assert.equal(other("Metilfenidat (D,L)"), "Methylphenidate (D,L)");
    assert.equal(other("Methylphenidate (D,L)"), "Metilfenidat (D,L)");

    const { PSIKOFARMA_SLUGS, psikofarmarehberUrl } = await import(new URL("js/panel/psikofarmarehber.js", PUBLIC));
    const drugIds = new Set(data.drugs.map((d) => d.id));
    for (const [id, slug] of Object.entries(PSIKOFARMA_SLUGS)) {
      assert.ok(drugIds.has(id), `psikofarmarehber slug maps unknown drug id: ${id}`);
      assert.ok(slug && !slug.includes("/"), `invalid slug for ${id}: ${slug}`);
    }
    assert.equal(
      psikofarmarehberUrl("methylphenidate_dl"),
      "https://miracbarisusta.com/psikofarmakoloji-rehberi/#/ilac/metilfenidat",
    );
    assert.equal(psikofarmarehberUrl("nonexistent_drug"), null);

    const { CRS_TOUR_DEFS } = await import(new URL("js/boot/crs-tours.js", PUBLIC));
    const targetIds = new Set(data.targets.map((tgt) => tgt.id));
    const circuitIds = new Set(data.circuits.map((c) => c.id));
    const { en, fr, tr } = globalThis.__I18N_MESSAGES__;
    for (const [tourId, steps] of Object.entries(CRS_TOUR_DEFS)) {
      assert.ok(steps.length >= 3, `CRS tour ${tourId} too short`);
      for (const spec of steps) {
        if (spec.kind === "drug") assert.ok(drugIds.has(spec.id), `missing tour drug: ${spec.id}`);
        if (spec.kind === "target") assert.ok(targetIds.has(spec.id), `missing tour target: ${spec.id}`);
        if (spec.kind === "circuit") assert.ok(circuitIds.has(spec.id), `missing tour circuit: ${spec.id}`);
        for (const [langName, table] of [["en", en], ["fr", fr], ["tr", tr]]) {
          assert.ok(`${spec.key}.title` in table, `missing ${spec.key}.title in ${langName}`);
          assert.ok(`${spec.key}.body` in table, `missing ${spec.key}.body in ${langName}`);
        }
      }
    }
  } finally {
    console.error = origErr;
  }
});
