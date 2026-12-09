const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const path = require("node:path");
const test = require("node:test");
const vm = require("node:vm");

const root = path.resolve(__dirname, "..");
const source = readFileSync(path.join(root, "script.js"), "utf8");
const page = readFileSync(path.join(root, "index.html"), "utf8");

function createElement() {
  return {
    classList: {
      contains: () => true,
      add() {},
      remove() {},
    },
    dataset: {},
    style: {},
    addEventListener() {},
    appendChild() {},
    setAttribute() {},
  };
}

function loadCalculator() {
  const elements = new Map();
  const getElement = (key) => {
    if (!elements.has(key)) {
      elements.set(key, createElement());
    }
    return elements.get(key);
  };

  const document = {
    body: createElement(),
    documentElement: createElement(),
    title: "",
    getElementById: getElement,
    querySelector: getElement,
    querySelectorAll: () => [],
    createElement,
    addEventListener() {},
  };
  const context = vm.createContext({
    document,
    localStorage: {
      getItem: () => "ko",
      setItem() {},
    },
    window: { scrollTo() {} },
    console: { log() {} },
  });

  vm.runInContext(source, context);
  return context;
}

test("keeps all 18 calculator UI languages and fixed English labels", () => {
  const context = loadCalculator();
  const languages = JSON.parse(
    vm.runInContext("JSON.stringify(Object.keys(translations))", context),
  );

  assert.deepEqual(languages, [
    "ko",
    "en",
    "ja",
    "zh-CN",
    "zh-TW",
    "es",
    "fr",
    "de",
    "pt-BR",
    "hi",
    "id",
    "vi",
    "tr",
    "it",
    "ru",
    "nl",
    "pl",
    "ar",
  ]);
  for (const label of ["YOUR RESULT", "COMMON", "DIFFERENCE", "COORDINATION"]) {
    assert.ok(page.includes(label), `missing fixed label: ${label}`);
  }
});

test("connects every homepage data-i18n key to every calculator locale", () => {
  const keys = [
    ...new Set(
      [...page.matchAll(/data-i18n="([^"]+)"/g)].map((match) => match[1]),
    ),
  ];
  const localeKeys = JSON.parse(
    vm.runInContext(
      "JSON.stringify(Object.fromEntries(Object.entries(translations).map(([language, messages]) => [language, Object.keys(messages)])))",
      loadCalculator(),
    ),
  );

  for (const [language, messages] of Object.entries(localeKeys)) {
    for (const key of keys) {
      assert.ok(messages.includes(key), `missing ${key} for ${language}`);
    }
  }
});

test("keeps red small labels locked to English and outside translation", () => {
  for (const label of [
    "PREFERRED INDICATORS",
    "16 MBTI TYPES",
    "RELATIONSHIP PERSPECTIVE",
    "EDITORIAL",
    "EDITOR'S PICK",
    "LATEST COLUMNS",
    "FAQ",
  ]) {
    const escaped = label.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    assert.match(
      page,
      new RegExp(
        `<[^>]+(?:class="[^"]*content-section-label[^"]*"|data-language-lock="en"[^>]*)[^>]*>${escaped}<`,
      ),
      `missing English-locked label: ${label}`,
    );
  }

  for (const match of page.matchAll(/<[^>]*data-language-lock="en"[^>]*>/g)) {
    assert.doesNotMatch(match[0], /data-i18n=/);
    assert.match(match[0], /\blang="en"/);
    assert.match(match[0], /\bdir="ltr"/);
  }
  assert.match(
    source,
    /modalContent\.querySelectorAll\("\.modal-eyebrow"\)[\s\S]*?dataset\.languageLock = "en"/,
  );
});

test("preserves the specified compatibility scores", () => {
  const context = loadCalculator();
  const scores = JSON.parse(
    vm.runInContext(
      `JSON.stringify([
        calculateCompatibility("ENFP", "ENFP").total,
        calculateCompatibility("ENFP", "INFP").total,
        calculateCompatibility("ENFP", "ENTJ").total,
        calculateCompatibility("ENFP", "ISTJ").total
      ])`,
      context,
    ),
  );

  assert.deepEqual(scores, [85, 75, 74, 57]);
});

test("keeps all eight relationship analysis areas in the result screen", () => {
  for (const id of [
    "deep-analysis-overview",
    "deep-analysis-conversation",
    "deep-analysis-emotions",
    "deep-analysis-conflict",
    "deep-analysis-lifestyle",
    "deep-analysis-question",
    "deep-analysis-experiment",
    "common-points",
    "difference-points",
    "coordination-points",
  ]) {
    assert.ok(page.includes(`id="${id}"`), `missing analysis area: ${id}`);
  }
});

test("keeps every one of the 256 compatibility pairs symmetric", () => {
  const context = loadCalculator();
  const pairs = JSON.parse(
    vm.runInContext(
      `JSON.stringify(mbtiTypes.flatMap(a =>
        mbtiTypes.map(b => {
          const forward = calculateCompatibility(a, b);
          const reverse = calculateCompatibility(b, a);
          forward.chemistry.commonTags.sort();
          reverse.chemistry.commonTags.sort();
          return [
            a,
            b,
            forward,
            reverse,
            buildRelationshipAnalysis(a, b),
            buildRelationshipAnalysis(b, a)
          ];
        })
      ))`,
      context,
    ),
  );

  assert.equal(pairs.length, 256);
  for (const [
    typeA,
    typeB,
    forward,
    reverse,
    forwardAnalysis,
    reverseAnalysis,
  ] of pairs) {
    assert.deepEqual(
      forward,
      reverse,
      `${typeA} × ${typeB} should match the reverse pairing`,
    );
    assert.deepEqual(
      forwardAnalysis,
      reverseAnalysis,
      `${typeA} × ${typeB} relationship analysis should be symmetric`,
    );
  }
});
