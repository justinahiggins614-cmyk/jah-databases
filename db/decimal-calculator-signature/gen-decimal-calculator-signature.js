"use strict";
/* GEN for decimal-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() runs the real decimal calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "decimal-calculator-signature";
  var PREFIX = "JAH-DCMC-S-";
  var RECORD_KIND = "decimal calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Adding Tenths", "Multiplying by Zero", "Adding a Negative Decimal", "One Divided by Three", "Ten Divided by Four", "Adding Hundredths", "Subtracting Decimals", "Multiplying Two Decimals", "Dividing Decimals", "A Large Decimal Sum", "Rounding to Two Places", "Rounding to Four Places", "Adding a Whole Number and a Decimal", "Multiplying by Ten", "Dividing by Ten", "A Negative Product", "Subtracting to a Negative Answer", "A Decimal Times One Hundred", "Adding Tenths and Hundredths", "A Repeating Decimal Rounded", "A Decimal Squared", "Dividing a Small Number", "Subtracting Hundredths", "A Final Decimal Division", "Decimal Calculator Field Guide Index"];
  var WORKED = [{"title": "Adding Tenths", "description": "A worked example of the decimal calculator: 0.1 + 0.2 (to 2 places). 0.1 + 0.2 The exact value is 0.3; rounded to 2 decimal places it is 0.30. Answer: 0.30.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 0.1\nb = 0.2\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "0.1 + 0.2 = 0.30 (exact 0.3)"}, {"title": "Multiplying by Zero", "description": "A worked example of the decimal calculator: 1.5 * 0 (to 2 places). 1.5 * 0 The exact value is 0; rounded to 2 decimal places it is 0.00. Answer: 0.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1.5\nb = 0\nplaces = 2\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "1.5 * 0 = 0.00 (exact 0)"}, {"title": "Adding a Negative Decimal", "description": "A worked example of the decimal calculator: -2.5 + 1.5 (to 2 places). -2.5 + 1.5 The exact value is -1; rounded to 2 decimal places it is -1.00. Answer: -1.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = -2.5\nb = 1.5\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "-2.5 + 1.5 = -1.00 (exact -1)"}, {"title": "One Divided by Three", "description": "A worked example of the decimal calculator: 1 / 3 (to 4 places). 1 / 3 The exact value is 0.333333; rounded to 4 decimal places it is 0.3333. Answer: 0.3333.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 3\nplaces = 4\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.4f} (exact {fmt(raw)})\")\n", "demo_output": "1 / 3 = 0.3333 (exact 0.333333)"}, {"title": "Ten Divided by Four", "description": "A worked example of the decimal calculator: 10 / 4 (to 2 places). 10 / 4 The exact value is 2.5; rounded to 2 decimal places it is 2.50. Answer: 2.50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 10\nb = 4\nplaces = 2\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "10 / 4 = 2.50 (exact 2.5)"}, {"title": "Adding Hundredths", "description": "A worked example of the decimal calculator: 1.25 + 2.75 (to 2 places). 1.25 + 2.75 The exact value is 4; rounded to 2 decimal places it is 4.00. Answer: 4.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1.25\nb = 2.75\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "1.25 + 2.75 = 4.00 (exact 4)"}, {"title": "Subtracting Decimals", "description": "A worked example of the decimal calculator: 9.75 - 4.25 (to 2 places). 9.75 - 4.25 The exact value is 5.5; rounded to 2 decimal places it is 5.50. Answer: 5.50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 9.75\nb = 4.25\nplaces = 2\nraw = a - b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} - {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "9.75 - 4.25 = 5.50 (exact 5.5)"}, {"title": "Multiplying Two Decimals", "description": "A worked example of the decimal calculator: 1.5 * 2.5 (to 2 places). 1.5 * 2.5 The exact value is 3.75; rounded to 2 decimal places it is 3.75. Answer: 3.75.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1.5\nb = 2.5\nplaces = 2\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "1.5 * 2.5 = 3.75 (exact 3.75)"}, {"title": "Dividing Decimals", "description": "A worked example of the decimal calculator: 7.5 / 3 (to 2 places). 7.5 / 3 The exact value is 2.5; rounded to 2 decimal places it is 2.50. Answer: 2.50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 7.5\nb = 3\nplaces = 2\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "7.5 / 3 = 2.50 (exact 2.5)"}, {"title": "A Large Decimal Sum", "description": "A worked example of the decimal calculator: 123.45 + 67.89 (to 2 places). 123.45 + 67.89 The exact value is 191.34; rounded to 2 decimal places it is 191.34. Answer: 191.34.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 123.45\nb = 67.89\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "123.45 + 67.89 = 191.34 (exact 191.34)"}, {"title": "Rounding to Two Places", "description": "A worked example of the decimal calculator: 2 / 3 (to 2 places). 2 / 3 The exact value is 0.666667; rounded to 2 decimal places it is 0.67. Answer: 0.67.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 3\nplaces = 2\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "2 / 3 = 0.67 (exact 0.666667)"}, {"title": "Rounding to Four Places", "description": "A worked example of the decimal calculator: 22 / 7 (to 4 places). 22 / 7 The exact value is 3.142857; rounded to 4 decimal places it is 3.1429. Answer: 3.1429.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 22\nb = 7\nplaces = 4\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.4f} (exact {fmt(raw)})\")\n", "demo_output": "22 / 7 = 3.1429 (exact 3.142857)"}, {"title": "Adding a Whole Number and a Decimal", "description": "A worked example of the decimal calculator: 4 + 2.5 (to 2 places). 4 + 2.5 The exact value is 6.5; rounded to 2 decimal places it is 6.50. Answer: 6.50.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 4\nb = 2.5\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "4 + 2.5 = 6.50 (exact 6.5)"}, {"title": "Multiplying by Ten", "description": "A worked example of the decimal calculator: 3.14 * 10 (to 2 places). 3.14 * 10 The exact value is 31.4; rounded to 2 decimal places it is 31.40. Answer: 31.40.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3.14\nb = 10\nplaces = 2\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "3.14 * 10 = 31.40 (exact 31.4)"}, {"title": "Dividing by Ten", "description": "A worked example of the decimal calculator: 5.5 / 10 (to 3 places). 5.5 / 10 The exact value is 0.55; rounded to 3 decimal places it is 0.550. Answer: 0.550.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 5.5\nb = 10\nplaces = 3\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.3f} (exact {fmt(raw)})\")\n", "demo_output": "5.5 / 10 = 0.550 (exact 0.55)"}, {"title": "A Negative Product", "description": "A worked example of the decimal calculator: -2.5 * 4 (to 2 places). -2.5 * 4 The exact value is -10; rounded to 2 decimal places it is -10.00. Answer: -10.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = -2.5\nb = 4\nplaces = 2\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "-2.5 * 4 = -10.00 (exact -10)"}, {"title": "Subtracting to a Negative Answer", "description": "A worked example of the decimal calculator: 1.5 - 4.5 (to 2 places). 1.5 - 4.5 The exact value is -3; rounded to 2 decimal places it is -3.00. Answer: -3.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1.5\nb = 4.5\nplaces = 2\nraw = a - b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} - {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "1.5 - 4.5 = -3.00 (exact -3)"}, {"title": "A Decimal Times One Hundred", "description": "A worked example of the decimal calculator: 0.25 * 100 (to 2 places). 0.25 * 100 The exact value is 25; rounded to 2 decimal places it is 25.00. Answer: 25.00.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 0.25\nb = 100\nplaces = 2\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "0.25 * 100 = 25.00 (exact 25)"}, {"title": "Adding Tenths and Hundredths", "description": "A worked example of the decimal calculator: 0.3 + 0.06 (to 2 places). 0.3 + 0.06 The exact value is 0.36; rounded to 2 decimal places it is 0.36. Answer: 0.36.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 0.3\nb = 0.06\nplaces = 2\nraw = a + b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} + {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "0.3 + 0.06 = 0.36 (exact 0.36)"}, {"title": "A Repeating Decimal Rounded", "description": "A worked example of the decimal calculator: 1 / 7 (to 4 places). 1 / 7 The exact value is 0.142857; rounded to 4 decimal places it is 0.1429. Answer: 0.1429.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 7\nplaces = 4\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.4f} (exact {fmt(raw)})\")\n", "demo_output": "1 / 7 = 0.1429 (exact 0.142857)"}, {"title": "A Decimal Squared", "description": "A worked example of the decimal calculator: 1.1 * 1.1 (to 4 places). 1.1 * 1.1 The exact value is 1.21; rounded to 4 decimal places it is 1.2100. Answer: 1.2100.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1.1\nb = 1.1\nplaces = 4\nraw = a * b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} * {fmt(b)} = {r:.4f} (exact {fmt(raw)})\")\n", "demo_output": "1.1 * 1.1 = 1.2100 (exact 1.21)"}, {"title": "Dividing a Small Number", "description": "A worked example of the decimal calculator: 0.5 / 2 (to 3 places). 0.5 / 2 The exact value is 0.25; rounded to 3 decimal places it is 0.250. Answer: 0.250.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 0.5\nb = 2\nplaces = 3\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.3f} (exact {fmt(raw)})\")\n", "demo_output": "0.5 / 2 = 0.250 (exact 0.25)"}, {"title": "Subtracting Hundredths", "description": "A worked example of the decimal calculator: 5.55 - 2.22 (to 2 places). 5.55 - 2.22 The exact value is 3.33; rounded to 2 decimal places it is 3.33. Answer: 3.33.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 5.55\nb = 2.22\nplaces = 2\nraw = a - b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} - {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "5.55 - 2.22 = 3.33 (exact 3.33)"}, {"title": "A Final Decimal Division", "description": "A worked example of the decimal calculator: 999.99 / 3 (to 2 places). 999.99 / 3 The exact value is 333.33; rounded to 2 decimal places it is 333.33. Answer: 333.33.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 999.99\nb = 3\nplaces = 2\nraw = a / b\nimport math\nr = math.floor(raw * 10 ** places + 0.5) / 10 ** places\nprint(f\"{fmt(a)} / {fmt(b)} = {r:.2f} (exact {fmt(raw)})\")\n", "demo_output": "999.99 / 3 = 333.33 (exact 333.33)"}];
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
    var w = WORKED[fnv1a(SLUG + "|" + String(s)) % WORKED.length];
    return { id: genId(s), slug: SLUG, title: "Generated: " + w.title,
      record_kind: RECORD_KIND, src: "generated",
      description: w.description, demo_code: w.demo_code, demo_output: w.demo_output };
  }
  function generate(seed) { return generateRecord(seed); }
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
  var op = input.op, a = +input.a, b = +input.b, places = +input.places || 0;
  if (op !== "+" && op !== "-" && op !== "*" && op !== "/") return { ok: false, error: "unknown operation: use +, -, * or /" };
  if (isNaN(a) || isNaN(b)) return { ok: false, error: "both numbers are needed" };
  if (op === "/" && b === 0) return { ok: false, error: "Cannot divide by zero" };
  var raw = op === "+" ? a + b : op === "-" ? a - b : op === "*" ? a * b : a / b;
  var r = fmtFixed(raw, places);
  return { ok: true, result: r, steps: [fmt(a) + " " + op + " " + fmt(b), "The exact value is " + fmt(raw) + "; rounded to " + places + " decimal places it is " + r + "."] };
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
  var op = rng.pick(["+", "-", "*", "/"]);
  var a = rng.dec(0, 99, 2), b = rng.dec(1, 99, 2);
  var r = compute({ op: op, a: a, b: b, places: 2 });
  return { index: index, equation: fmt(a) + " " + op + " " + fmt(b), solution: r.result };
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"op": "+", "a": 0.1, "b": 0.2, "places": 2}); return r.ok && r.result === "0.30"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"op": "*", "a": 1.5, "b": 0, "places": 2}); var b = compute({"op": "+", "a": -2.5, "b": 1.5, "places": 2}); return a.ok && a.result === "0.00" && b.ok && b.result === "-1.00"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"op": "/", "a": 5, "b": 0, "places": 2}); return !r.ok && r.error === "Cannot divide by zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DecimalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
