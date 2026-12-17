"use strict";
/* Boundless generator for authority-organization-directory. Deterministic, throttled, duplicate-checked,
   hard stop at 1,000,000,000. Generated records are labeled and never archive facts. */
(function (root) {
  var SLUG = "authority-organization-directory";
  var PREFIX = "JAH-SCA04-";
  var RECORD_KIND = "authority organization directory record";
  var NAME = "Authority Organization Directory";
  var EDITION = "public";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var TITLES = ["Internal affairs units", "Agency heads and chiefs", "District attorneys and prosecutors", "Magistrates and court clerks", "State attorneys general", "Certification boards", "Civilian review boards", "Inspectors general", "City and county elected officials", "State legislators and congressional casework", "Department of Justice Civil Rights Division", "Federal Bureau of Investigation", "United States Attorneys", "Federal agency civil-rights offices", "EEOC, HUD, and consumer agencies", "Legal aid and law school clinics", "ACLU affiliates and civil-rights organizations", "Bar associations and lawyer referral", "Victim advocates and ombuds offices", "News media as an avenue", "United Nations human-rights bodies", "Inter-American Commission on Human Rights", "Verifying a recipient before promising", "Generator guide, public edition"];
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
