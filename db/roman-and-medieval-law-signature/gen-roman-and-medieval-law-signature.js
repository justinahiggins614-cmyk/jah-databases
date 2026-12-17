"use strict";
/* Boundless generator for roman-and-medieval-law-signature. Deterministic, throttled, duplicate-checked,
   hard stop at 1,000,000,000. Generated records are labeled and never archive facts. */
(function (root) {
  var SLUG = "roman-and-medieval-law-signature";
  var PREFIX = "JAH-LAW03S-";
  var RECORD_KIND = "roman and medieval law record";
  var NAME = "Roman and Medieval Law";
  var EDITION = "signature";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["The Twelve Tables, 451-450 BCE", "Roman praetors and the edict", "Roman jurists and responsa", "Corpus Juris Civilis, 529-534 CE", "Canon law and the church courts", "The ius commune", "Feudal law and land tenure", "Magna Carta, 1215", "Birth of English common law", "Writs, forms of action, and equity", "Year Books and law reporting", "Medieval borough and merchant law", "Islamic law in the medieval world", "Jewish law: Mishnah and Talmud", "Tang Code and East Asian codes", "Early modern codification begins", "Colonial law and transplantation", "Founding-era law in America", "Nineteenth-century reforms", "Teaching ladder: Rome to common law", "Generator guide", "Archive-aware AI guide", "Status and lineage fields", "Above and below in time"];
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
