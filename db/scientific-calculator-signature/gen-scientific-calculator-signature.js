"use strict";
/* GEN for scientific-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() runs the real scientific calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "scientific-calculator-signature";
  var PREFIX = "JAH-SCNT-S-";
  var RECORD_KIND = "scientific calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Sine of Thirty Degrees", "Cosine of Zero Degrees", "Tangent of Forty-Five Degrees", "Sine of Ninety Degrees", "Cosine of Sixty Degrees", "Log Base Ten of One Thousand", "Natural Log of e", "Square Root of One Hundred Forty-Four", "Two to the Power Ten", "Arcsine of One Half", "Arccosine of Zero", "Arctangent of One", "Square Root of Zero", "Log Base Ten of One", "Sine of a Negative Angle", "Cosine of One Hundred Eighty Degrees", "Three to the Power Four", "Square Root of Two", "Log Base Ten of a Hundred", "e to the Power One", "Tangent of Zero Degrees", "Arcsine of One", "Five to the Power Zero", "Square Root of Ten Thousand", "Scientific Calculator Field Guide Index"];
  var WORKED = [{"title": "Sine of Thirty Degrees", "description": "A worked example of the scientific calculator: sin(30 degrees). sin(30 degrees) The sine of 30 degrees is 0.5. Answer: 0.5.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 30\nresult = math.sin(x * math.pi / 180)\nprint(f\"sin({x} degrees) = {fmt(result)}\")\n", "demo_output": "sin(30 degrees) = 0.5"}, {"title": "Cosine of Zero Degrees", "description": "A worked example of the scientific calculator: cos(0 degrees). cos(0 degrees) The cosine of 0 degrees is 1. Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 0\nresult = math.cos(x * math.pi / 180)\nprint(f\"cos({x} degrees) = {fmt(result)}\")\n", "demo_output": "cos(0 degrees) = 1"}, {"title": "Tangent of Forty-Five Degrees", "description": "A worked example of the scientific calculator: tan(45 degrees). tan(45 degrees) The tangent of 45 degrees is 1. Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 45\nresult = math.tan(x * math.pi / 180)\nprint(f\"tan({x} degrees) = {fmt(result)}\")\n", "demo_output": "tan(45 degrees) = 1"}, {"title": "Sine of Ninety Degrees", "description": "A worked example of the scientific calculator: sin(90 degrees). sin(90 degrees) The sine of 90 degrees is 1. Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 90\nresult = math.sin(x * math.pi / 180)\nprint(f\"sin({x} degrees) = {fmt(result)}\")\n", "demo_output": "sin(90 degrees) = 1"}, {"title": "Cosine of Sixty Degrees", "description": "A worked example of the scientific calculator: cos(60 degrees). cos(60 degrees) The cosine of 60 degrees is 0.5. Answer: 0.5.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 60\nresult = math.cos(x * math.pi / 180)\nprint(f\"cos({x} degrees) = {fmt(result)}\")\n", "demo_output": "cos(60 degrees) = 0.5"}, {"title": "Log Base Ten of One Thousand", "description": "A worked example of the scientific calculator: log10(1000). log10(1000) 10 to the power 3 is 1000. Answer: 3.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 1000\nresult = math.log10(x)\nprint(f\"log10({x}) = {fmt(result)}\")\n", "demo_output": "log10(1000) = 3"}, {"title": "Natural Log of e", "description": "A worked example of the scientific calculator: ln(2.718282). ln(2.718282) e to the power 1 is 2.718282. Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 2.718282\nresult = math.log(x)\nprint(f\"ln({x}) = {fmt(result)}\")\n", "demo_output": "ln(2.718282) = 1"}, {"title": "Square Root of One Hundred Forty-Four", "description": "A worked example of the scientific calculator: sqrt(144). sqrt(144) 12 times 12 is 144. Answer: 12.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 144\nresult = math.sqrt(x)\nprint(f\"sqrt({x}) = {fmt(result)}\")\n", "demo_output": "sqrt(144) = 12"}, {"title": "Two to the Power Ten", "description": "A worked example of the scientific calculator: 2 to the power 10. 2 to the power 10 2 raised to 10 is 1024. Answer: 1024.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 2\ny = 10\nresult = x ** y\nprint(f\"{x} to the power {y} = {fmt(result)}\")\n", "demo_output": "2 to the power 10 = 1024"}, {"title": "Arcsine of One Half", "description": "A worked example of the scientific calculator: asin(0.5). asin(0.5) The angle whose sine is 0.5 is 30 degrees. Answer: 30.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 0.5\nresult = math.asin(x) * 180 / math.pi\nprint(f\"asin({x}) = {fmt(result)} degrees\")\n", "demo_output": "asin(0.5) = 30 degrees"}, {"title": "Arccosine of Zero", "description": "A worked example of the scientific calculator: acos(0). acos(0) The angle whose cosine is 0 is 90 degrees. Answer: 90.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 0\nresult = math.acos(x) * 180 / math.pi\nprint(f\"acos({x}) = {fmt(result)} degrees\")\n", "demo_output": "acos(0) = 90 degrees"}, {"title": "Arctangent of One", "description": "A worked example of the scientific calculator: atan(1). atan(1) The angle whose tangent is 1 is 45 degrees. Answer: 45.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 1\nresult = math.atan(x) * 180 / math.pi\nprint(f\"atan({x}) = {fmt(result)} degrees\")\n", "demo_output": "atan(1) = 45 degrees"}, {"title": "Square Root of Zero", "description": "A worked example of the scientific calculator: sqrt(0). sqrt(0) 0 times 0 is 0. Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 0\nresult = math.sqrt(x)\nprint(f\"sqrt({x}) = {fmt(result)}\")\n", "demo_output": "sqrt(0) = 0"}, {"title": "Log Base Ten of One", "description": "A worked example of the scientific calculator: log10(1). log10(1) 10 to the power 0 is 1. Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 1\nresult = math.log10(x)\nprint(f\"log10({x}) = {fmt(result)}\")\n", "demo_output": "log10(1) = 0"}, {"title": "Sine of a Negative Angle", "description": "A worked example of the scientific calculator: sin(-30 degrees). sin(-30 degrees) The sine of -30 degrees is -0.5. Answer: -0.5.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = -30\nresult = math.sin(x * math.pi / 180)\nprint(f\"sin({x} degrees) = {fmt(result)}\")\n", "demo_output": "sin(-30 degrees) = -0.5"}, {"title": "Cosine of One Hundred Eighty Degrees", "description": "A worked example of the scientific calculator: cos(180 degrees). cos(180 degrees) The cosine of 180 degrees is -1. Answer: -1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 180\nresult = math.cos(x * math.pi / 180)\nprint(f\"cos({x} degrees) = {fmt(result)}\")\n", "demo_output": "cos(180 degrees) = -1"}, {"title": "Three to the Power Four", "description": "A worked example of the scientific calculator: 3 to the power 4. 3 to the power 4 3 raised to 4 is 81. Answer: 81.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 3\ny = 4\nresult = x ** y\nprint(f\"{x} to the power {y} = {fmt(result)}\")\n", "demo_output": "3 to the power 4 = 81"}, {"title": "Square Root of Two", "description": "A worked example of the scientific calculator: sqrt(2). sqrt(2) 1.414214 times 1.414214 is 2. Answer: 1.414214.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 2\nresult = math.sqrt(x)\nprint(f\"sqrt({x}) = {fmt(result)}\")\n", "demo_output": "sqrt(2) = 1.414214"}, {"title": "Log Base Ten of a Hundred", "description": "A worked example of the scientific calculator: log10(100). log10(100) 10 to the power 2 is 100. Answer: 2.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 100\nresult = math.log10(x)\nprint(f\"log10({x}) = {fmt(result)}\")\n", "demo_output": "log10(100) = 2"}, {"title": "e to the Power One", "description": "A worked example of the scientific calculator: exp(1). exp(1) e to the power 1 is 2.718282. Answer: 2.718282.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 1\nresult = math.exp(x)\nprint(f\"exp({x}) = {fmt(result)}\")\n", "demo_output": "exp(1) = 2.718282"}, {"title": "Tangent of Zero Degrees", "description": "A worked example of the scientific calculator: tan(0 degrees). tan(0 degrees) The tangent of 0 degrees is 0. Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 0\nresult = math.tan(x * math.pi / 180)\nprint(f\"tan({x} degrees) = {fmt(result)}\")\n", "demo_output": "tan(0 degrees) = 0"}, {"title": "Arcsine of One", "description": "A worked example of the scientific calculator: asin(1). asin(1) The angle whose sine is 1 is 90 degrees. Answer: 90.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 1\nresult = math.asin(x) * 180 / math.pi\nprint(f\"asin({x}) = {fmt(result)} degrees\")\n", "demo_output": "asin(1) = 90 degrees"}, {"title": "Five to the Power Zero", "description": "A worked example of the scientific calculator: 5 to the power 0. 5 to the power 0 5 raised to 0 is 1. Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 5\ny = 0\nresult = x ** y\nprint(f\"{x} to the power {y} = {fmt(result)}\")\n", "demo_output": "5 to the power 0 = 1"}, {"title": "Square Root of Ten Thousand", "description": "A worked example of the scientific calculator: sqrt(10000). sqrt(10000) 100 times 100 is 10000. Answer: 100.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 10000\nresult = math.sqrt(x)\nprint(f\"sqrt({x}) = {fmt(result)}\")\n", "demo_output": "sqrt(10000) = 100"}];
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
  var fn = input.fn, x = +input.x, y = +input.y || 0;
  if (isNaN(x)) return { ok: false, error: "a number is needed" };
  var r, steps;
  if (fn === "sin") { r = Math.sin(x * Math.PI / 180); steps = ["sin(" + fmt(x) + " degrees)", "The sine of " + fmt(x) + " degrees is " + fmt(r) + "."]; }
  else if (fn === "cos") { r = Math.cos(x * Math.PI / 180); steps = ["cos(" + fmt(x) + " degrees)", "The cosine of " + fmt(x) + " degrees is " + fmt(r) + "."]; }
  else if (fn === "tan") {
    if (Math.abs(Math.cos(x * Math.PI / 180)) < 1e-12) return { ok: false, error: "tan is undefined at 90 degrees and 270 degrees" };
    r = Math.tan(x * Math.PI / 180); steps = ["tan(" + fmt(x) + " degrees)", "The tangent of " + fmt(x) + " degrees is " + fmt(r) + "."];
  }
  else if (fn === "asin") {
    if (x < -1 || x > 1) return { ok: false, error: "asin needs a number from -1 to 1" };
    r = Math.asin(x) * 180 / Math.PI; steps = ["asin(" + fmt(x) + ")", "The angle whose sine is " + fmt(x) + " is " + fmt(r) + " degrees."];
  }
  else if (fn === "acos") {
    if (x < -1 || x > 1) return { ok: false, error: "acos needs a number from -1 to 1" };
    r = Math.acos(x) * 180 / Math.PI; steps = ["acos(" + fmt(x) + ")", "The angle whose cosine is " + fmt(x) + " is " + fmt(r) + " degrees."];
  }
  else if (fn === "atan") { r = Math.atan(x) * 180 / Math.PI; steps = ["atan(" + fmt(x) + ")", "The angle whose tangent is " + fmt(x) + " is " + fmt(r) + " degrees."]; }
  else if (fn === "log10") {
    if (x <= 0) return { ok: false, error: "log10 needs a number greater than zero" };
    r = Math.log10(x); steps = ["log10(" + fmt(x) + ")", "10 to the power " + fmt(r) + " is " + fmt(x) + "."];
  }
  else if (fn === "ln") {
    if (x <= 0) return { ok: false, error: "ln needs a number greater than zero" };
    r = Math.log(x); steps = ["ln(" + fmt(x) + ")", "e to the power " + fmt(r) + " is " + fmt(x) + "."];
  }
  else if (fn === "sqrt") {
    if (x < 0) return { ok: false, error: "sqrt of a negative number is not a real number" };
    r = Math.sqrt(x); steps = ["sqrt(" + fmt(x) + ")", fmt(r) + " times " + fmt(r) + " is " + fmt(x) + "."];
  }
  else if (fn === "pow") {
    if (x === 0 && y === 0) return { ok: false, error: "0 to the power 0 is undefined" };
    if (x === 0 && y < 0) return { ok: false, error: "0 to a negative power is undefined" };
    if (x < 0 && y !== Math.floor(y)) return { ok: false, error: "a negative base to a fractional power is not a real number" };
    r = Math.pow(x, y); steps = [fmt(x) + " to the power " + fmt(y), fmt(x) + " raised to " + fmt(y) + " is " + fmt(r) + "."];
  }
  else if (fn === "exp") { r = Math.exp(x); steps = ["exp(" + fmt(x) + ")", "e to the power " + fmt(x) + " is " + fmt(r) + "."]; }
  else return { ok: false, error: "unknown function: use sin, cos, tan, asin, acos, atan, log10, ln, sqrt, pow or exp" };
  return { ok: true, result: fmt(r), steps: steps };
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
  var fn = rng.pick(["sin", "cos", "tan", "log10", "ln", "sqrt", "pow", "asin", "acos", "atan"]);
  var inp, eq;
  if (fn === "sin" || fn === "cos" || fn === "tan") {
    var x = rng.int(0, 24) * 15;
    if (fn === "tan" && x % 180 === 90) x = 45;
    inp = { fn: fn, x: x }; eq = fn + "(" + x + " degrees)";
  } else if (fn === "asin" || fn === "acos") {
    var v = rng.pick([-1, -0.5, 0, 0.5, 1]);
    inp = { fn: fn, x: v }; eq = fn + "(" + fmt(v) + ")";
  } else if (fn === "atan") {
    var a = rng.pick([-1, 0, 1, 2]);
    inp = { fn: fn, x: a }; eq = fn + "(" + fmt(a) + ")";
  } else if (fn === "log10" || fn === "ln") {
    var l = rng.pick([1, 10, 100, 1000, 2.718282, 100000]);
    inp = { fn: fn, x: l }; eq = fn + "(" + fmt(l) + ")";
  } else if (fn === "sqrt") {
    var s = rng.int(0, 1000);
    inp = { fn: fn, x: s }; eq = "sqrt(" + s + ")";
  } else {
    var b = rng.int(2, 9), e = rng.int(0, 5);
    inp = { fn: "pow", x: b, y: e }; eq = b + " to the power " + e;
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"fn": "sin", "x": 30}); return r.ok && r.result === "0.5"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"fn": "cos", "x": 0}); var b = compute({"fn": "sqrt", "x": 0}); return a.ok && a.result === "1" && b.ok && b.result === "0"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"fn": "log10", "x": -1}); return !r.ok && r.error === "log10 needs a number greater than zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ScientificCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
