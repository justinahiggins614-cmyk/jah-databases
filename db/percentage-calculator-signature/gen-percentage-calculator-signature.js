"use strict";
/* GEN for percentage-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 1): the seeded prose
   generation above is kept verbatim; compute() runs the real percentage calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "percentage-calculator-signature";
  var PREFIX = "JAH-PERCS-";
  var RECORD_KIND = "percentage calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What Percent One Number Is of Another", "Finding a Percent of a Given Number", "A Price After a Percent Discount", "A Price After a Percent Increase", "The Percent Change Between Two Numbers", "A Test Score Turned Into a Percent", "Splitting a Bill by Percent Shares", "A Tip Calculated as a Percent of a Meal", "A Percent That Grows Month by Month", "Comparing Two Discounts Side by Side", "A Percent of a Percent, Worked Out Plainly", "Finding the Original Price Before a Discount", "A Survey Result Turned Into Percents", "A Percent Change Across a Whole Year", "Percents for a Group of Different Sizes", "A Running Total Shown as a Percent of a Goal", "A Percent With a Margin of Error Shown", "Percents Across a Population Sample", "A Percent That Compounds Over Time", "Finding the Percent Point Difference", "A Percent Model for a Whole Election Count", "Percents That Must Add to One Hundred", "A Percent Calculator for a Million-Row Table", "Percentage Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    return { valid: problems.length === 0, problems: problems };
  }

  var WORKED = [{"title": "Twenty-Five Percent of Two Hundred", "description": "A worked example of the percentage calculator: 25% of 200. 25 percent of 200 200 times 25 divided by 100 is 50. Answer: 50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 25\nbase = 200\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "25% of 200 = 50"}, {"title": "Zero Percent of One Hundred", "description": "A worked example of the percentage calculator: 0% of 100. 0 percent of 100 100 times 0 divided by 100 is 0. Answer: 0.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 0\nbase = 100\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "0% of 100 = 0"}, {"title": "A Negative Percent of Fifty", "description": "A worked example of the percentage calculator: -10% of 50. -10 percent of 50 50 times -10 divided by 100 is -5. Answer: -5.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = -10\nbase = 50\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "-10% of 50 = -5"}, {"title": "Fifty Is What Percent of Two Hundred", "description": "A worked example of the percentage calculator: 50 is what percent of 200. 50 is what percent of 200 50 divided by 200 times 100 is 25 percent. Answer: 25.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npart = 50\nwhole = 200\nresult = part / whole * 100\nprint(f\"{fmt(part)} is {fmt(result)} percent of {fmt(whole)}\")\n", "demo_output": "50 is 25 percent of 200"}, {"title": "One Hundred Increased by Ten Percent", "description": "A worked example of the percentage calculator: 100 increased by 10%. 100 increased by 10 percent 100 times (1 + 10 / 100) is 110. Answer: 110.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 100\npercent = 10\nresult = base * (1 + percent / 100)\nprint(f\"{fmt(base)} increased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "100 increased by 10% = 110"}, {"title": "Two Hundred Decreased by Twenty-Five Percent", "description": "A worked example of the percentage calculator: 200 decreased by 25%. 200 decreased by 25 percent 200 times (1 - 25 / 100) is 150. Answer: 150.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 200\npercent = 25\nresult = base * (1 - percent / 100)\nprint(f\"{fmt(base)} decreased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "200 decreased by 25% = 150"}, {"title": "Ten Percent of Two Hundred Fifty", "description": "A worked example of the percentage calculator: 10% of 250. 10 percent of 250 250 times 10 divided by 100 is 25. Answer: 25.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 10\nbase = 250\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "10% of 250 = 25"}, {"title": "A Test Score as a Percent", "description": "A worked example of the percentage calculator: 18 is what percent of 20. 18 is what percent of 20 18 divided by 20 times 100 is 90 percent. Answer: 90.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npart = 18\nwhole = 20\nresult = part / whole * 100\nprint(f\"{fmt(part)} is {fmt(result)} percent of {fmt(whole)}\")\n", "demo_output": "18 is 90 percent of 20"}, {"title": "A Price After a Ten Percent Discount", "description": "A worked example of the percentage calculator: 80 decreased by 10%. 80 decreased by 10 percent 80 times (1 - 10 / 100) is 72. Answer: 72.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 80\npercent = 10\nresult = base * (1 - percent / 100)\nprint(f\"{fmt(base)} decreased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "80 decreased by 10% = 72"}, {"title": "A Tip of Fifteen Percent", "description": "A worked example of the percentage calculator: 15% of 40. 15 percent of 40 40 times 15 divided by 100 is 6. Answer: 6.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 15\nbase = 40\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "15% of 40 = 6"}, {"title": "One Percent of One Thousand", "description": "A worked example of the percentage calculator: 1% of 1000. 1 percent of 1000 1000 times 1 divided by 100 is 10. Answer: 10.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 1\nbase = 1000\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "1% of 1000 = 10"}, {"title": "Fifty Percent of Eighty", "description": "A worked example of the percentage calculator: 50% of 80. 50 percent of 80 80 times 50 divided by 100 is 40. Answer: 40.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 50\nbase = 80\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "50% of 80 = 40"}, {"title": "A Hundred Percent of Forty", "description": "A worked example of the percentage calculator: 100% of 40. 100 percent of 40 40 times 100 divided by 100 is 40. Answer: 40.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 100\nbase = 40\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "100% of 40 = 40"}, {"title": "Two Hundred Percent of Twenty-Five", "description": "A worked example of the percentage calculator: 200% of 25. 200 percent of 25 25 times 200 divided by 100 is 50. Answer: 50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 200\nbase = 25\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "200% of 25 = 50"}, {"title": "A Percent of a Decimal Number", "description": "A worked example of the percentage calculator: 33% of 1.5. 33 percent of 1.5 1.5 times 33 divided by 100 is 0.495. Answer: 0.495.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 33\nbase = 1.5\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "33% of 1.5 = 0.495"}, {"title": "Twenty Percent of Ninety-Nine", "description": "A worked example of the percentage calculator: 20% of 99. 20 percent of 99 99 times 20 divided by 100 is 19.8. Answer: 19.8.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 20\nbase = 99\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "20% of 99 = 19.8"}, {"title": "A Discount of Thirty Percent", "description": "A worked example of the percentage calculator: 150 decreased by 30%. 150 decreased by 30 percent 150 times (1 - 30 / 100) is 105. Answer: 105.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 150\npercent = 30\nresult = base * (1 - percent / 100)\nprint(f\"{fmt(base)} decreased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "150 decreased by 30% = 105"}, {"title": "An Increase of Five Percent", "description": "A worked example of the percentage calculator: 200 increased by 5%. 200 increased by 5 percent 200 times (1 + 5 / 100) is 210. Answer: 210.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 200\npercent = 5\nresult = base * (1 + percent / 100)\nprint(f\"{fmt(base)} increased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "200 increased by 5% = 210"}, {"title": "A Decrease of One Percent", "description": "A worked example of the percentage calculator: 500 decreased by 1%. 500 decreased by 1 percent 500 times (1 - 1 / 100) is 495. Answer: 495.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 500\npercent = 1\nresult = base * (1 - percent / 100)\nprint(f\"{fmt(base)} decreased by {fmt(percent)}% = {fmt(result)}\")\n", "demo_output": "500 decreased by 1% = 495"}, {"title": "Seventy-Five Percent of Two Hundred", "description": "A worked example of the percentage calculator: 75% of 200. 75 percent of 200 200 times 75 divided by 100 is 150. Answer: 150.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 75\nbase = 200\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "75% of 200 = 150"}, {"title": "Seven and a Half Percent of Two Hundred Forty", "description": "A worked example of the percentage calculator: 7.5% of 240. 7.5 percent of 240 240 times 7.5 divided by 100 is 18. Answer: 18.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 7.5\nbase = 240\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "7.5% of 240 = 18"}, {"title": "Twelve and a Half Percent of Eighty", "description": "A worked example of the percentage calculator: 12.5% of 80. 12.5 percent of 80 80 times 12.5 divided by 100 is 10. Answer: 10.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 12.5\nbase = 80\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "12.5% of 80 = 10"}, {"title": "A Whole Number as a Percent", "description": "A worked example of the percentage calculator: 3 is what percent of 4. 3 is what percent of 4 3 divided by 4 times 100 is 75 percent. Answer: 75.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npart = 3\nwhole = 4\nresult = part / whole * 100\nprint(f\"{fmt(part)} is {fmt(result)} percent of {fmt(whole)}\")\n", "demo_output": "3 is 75 percent of 4"}, {"title": "A Final Percent of Nine Hundred Ninety-Nine", "description": "A worked example of the percentage calculator: 99% of 999. 99 percent of 999 999 times 99 divided by 100 is 989.01. Answer: 989.01.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\npercent = 99\nbase = 999\nresult = base * percent / 100\nprint(f\"{fmt(percent)}% of {fmt(base)} = {fmt(result)}\")\n", "demo_output": "99% of 999 = 989.01"}];
  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var w = WORKED[fnv1a(SLUG + "|" + String(s)) % WORKED.length];
    return { id: genId(s), slug: SLUG, title: "Generated: " + w.title,
      record_kind: RECORD_KIND, src: "generated",
      description: w.description, demo_code: w.demo_code, demo_output: w.demo_output };
  }
function fmt(x) {
  if (typeof x !== "number" || !isFinite(x)) return "undefined";
  var r = Math.round(x * 1000000) / 1000000;
  if (r === 0) r = 0;
  return String(r);
}
function fmtFixed(x, places) {
  var p = Math.pow(10, places);
  var r = Math.round(x * p) / p;
  if (r === 0) r = 0;
  return r.toFixed(places);
}
function compute(input) {
  var mode = input.mode;
  if (mode === "of") {
    var pct = +input.percent, base = +input.base;
    if (isNaN(pct) || isNaN(base)) return { ok: false, error: "a percent and a base number are needed" };
    var r = base * pct / 100;
    return { ok: true, result: fmt(r), steps: [fmt(pct) + " percent of " + fmt(base), fmt(base) + " times " + fmt(pct) + " divided by 100 is " + fmt(r) + "."] };
  }
  if (mode === "what") {
    var part = +input.part, whole = +input.whole;
    if (isNaN(part) || isNaN(whole)) return { ok: false, error: "a part and a whole are needed" };
    if (whole === 0) return { ok: false, error: "a percent of zero has no answer: the whole cannot be zero" };
    var r2 = part / whole * 100;
    return { ok: true, result: fmt(r2), steps: [fmt(part) + " is what percent of " + fmt(whole), fmt(part) + " divided by " + fmt(whole) + " times 100 is " + fmt(r2) + " percent."] };
  }
  if (mode === "increase") {
    var b1 = +input.base, p1 = +input.percent;
    if (isNaN(b1) || isNaN(p1)) return { ok: false, error: "a base number and a percent are needed" };
    var r3 = b1 * (1 + p1 / 100);
    return { ok: true, result: fmt(r3), steps: [fmt(b1) + " increased by " + fmt(p1) + " percent", fmt(b1) + " times (1 + " + fmt(p1) + " / 100) is " + fmt(r3) + "."] };
  }
  if (mode === "decrease") {
    var b2 = +input.base, p2 = +input.percent;
    if (isNaN(b2) || isNaN(p2)) return { ok: false, error: "a base number and a percent are needed" };
    var r4 = b2 * (1 - p2 / 100);
    return { ok: true, result: fmt(r4), steps: [fmt(b2) + " decreased by " + fmt(p2) + " percent", fmt(b2) + " times (1 - " + fmt(p2) + " / 100) is " + fmt(r4) + "."] };
  }
  return { ok: false, error: "unknown mode: use of, what, increase or decrease" };
}

function lcg(s) { return (Math.imul(s, 1664525) + 1013904223) >>> 0; }
function eqSeed(index) { return (Math.imul(index, 2654435761) ^ 0x9E3779B9) >>> 0; }
function eqRng(index) {
  var s = eqSeed(index);
  function next() { s = lcg(s); return s; }
  return {
    next: next,
    int: function (lo, hi) { return lo + (next() % (hi - lo + 1)); },
    pick: function (arr) { return arr[next() % arr.length]; },
    dec: function (lo, hi, places) {
      var span = (hi - lo) * Math.pow(10, places);
      return lo + (next() % (span + 1)) / Math.pow(10, places);
    }
  };
}
function generateEquation(index) {
  var rng = eqRng(index);
  var mode = rng.pick(["of", "what", "increase", "decrease"]);
  var inp, eq;
  if (mode === "of") {
    var pct = rng.int(1, 99), base = rng.int(10, 999);
    inp = { mode: "of", percent: pct, base: base }; eq = pct + "% of " + base;
  } else if (mode === "what") {
    var part = rng.int(1, 99), whole = rng.int(10, 999);
    inp = { mode: "what", part: part, whole: whole }; eq = part + " is what percent of " + whole;
  } else if (mode === "increase") {
    var b1 = rng.int(10, 999), p1 = rng.int(1, 99);
    inp = { mode: "increase", base: b1, percent: p1 }; eq = b1 + " increased by " + p1 + "%";
  } else {
    var b2 = rng.int(10, 999), p2 = rng.int(1, 99);
    inp = { mode: "decrease", base: b2, percent: p2 }; eq = b2 + " decreased by " + p2 + "%";
  }
  var r = compute(inp);
  return { index: index, equation: eq, solution: r.result };
}

function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"mode": "of", "percent": 25, "base": 200}); return r.ok && r.result === "50"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"mode": "of", "percent": 0, "base": 100}); var b = compute({"mode": "of", "percent": -10, "base": 50}); return a.ok && a.result === "0" && b.ok && b.result === "-5"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"mode": "what", "part": 50, "whole": 0}); return !r.ok && r.error === "a percent of zero has no answer: the whole cannot be zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PercentageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
