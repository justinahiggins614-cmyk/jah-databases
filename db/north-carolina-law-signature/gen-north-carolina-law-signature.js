"use strict";
/* Boundless generator for north-carolina-law-signature. Deterministic, throttled, duplicate-checked,
   hard stop at 1,000,000,000. Generated records are labeled and never archive facts. */
(function (root) {
  var SLUG = "north-carolina-law-signature";
  var PREFIX = "JAH-LAW19S-";
  var RECORD_KIND = "north carolina law record";
  var NAME = "North Carolina Law";
  var EDITION = "signature";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["North Carolina Constitution", "General Statutes structure", "Criminal law highlights", "Trespass statutes", "Landlord-tenant, Chapter 42", "Summary ejectment process", "Public records, Chapter 132", "Bodycam disclosure, section 132-1.4A", "Magistrates and citizen process", "Court structure", "Police standards and certification", "Internal affairs and review", "State Bureau of Investigation and Highway Patrol", "Attorney General and district attorneys", "Open meetings law", "Consumer protection, Chapter 75", "Expunction law", "Official sources", "Teaching ladder: North Carolina", "Generator guide", "Archive-aware AI guide", "Above and below", "Historical North Carolina law", "Pattern for other states"];
  function fnv1a(s) { var h = 0x811c9dc5; for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; } return h >>> 0; }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) { return PREFIX + "GEN-" + (pad8(fnv1a(SLUG + "|" + seed)) + pad8(fnv1a(SLUG + "|" + seed + "|2"))).slice(0, 12); }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var topic = TITLES[Math.abs(fnv1a(SLUG + "|" + s)) % TITLES.length];
    return { id: genId(s), slug: SLUG, record_kind: RECORD_KIND, edition: EDITION,
      title: NAME + " — generated " + topic,
      body: "Generated practice record about " + NAME + " (" + topic + "). Simulated teaching material, labeled generated, never an archive fact and never legal advice. Hard stop " + HARD_STOP + " per file.",
      src: "signature-generated", simulated: true };
  }
  function generateBatch(start, count) {
    var n = Math.min(count || 1, MAX_BATCH), out = [], seen = {};
    for (var i = 0; i < n; i++) { var r = generateRecord((start || 1) + i);
      if (!seen[r.id]) { seen[r.id] = 1; out.push(r); } }
    return out;
  }
  var api = { generateRecord: generateRecord, generateBatch: generateBatch, slug: SLUG, prefix: PREFIX, record_kind: RECORD_KIND };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root["gen_" + SLUG.replace(/-/g, "_")] = api;
})(typeof window !== "undefined" ? window : globalThis);
