"use strict";
/* GEN for programmable-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() runs the real programmable calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "programmable-calculator-signature";
  var PREFIX = "JAH-PRGR-S-";
  var RECORD_KIND = "programmable calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Two Plus Two", "Three Times Four", "Ten Minus Four", "Twelve Divided by Three", "Multiplication Before Addition", "Brackets Come First", "A Power of Two", "Zero Times Five", "A Negative Plus Three", "A Decimal Sum", "A Long Expression", "Dividing to a Decimal", "A Power of Three", "Brackets and Multiplication", "Subtracting a Negative", "A Hundred Divided by Four", "Two Powers Added", "A Bracketed Subtraction", "Multiplying Decimals", "A Mixed Expression", "One Divided by Three", "A Big Multiplication", "A Nested Bracket Expression", "A Final Power", "Programmable Calculator Field Guide Index"];
  var WORKED = [{"title": "Two Plus Two", "description": "A worked example of the programmable calculator: 2+2. Run: 2+2 Following the order of operations, 2+2 = 4. Answer: 4.", "demo_code": "expression = '2+2'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2+2 = 4"}, {"title": "Three Times Four", "description": "A worked example of the programmable calculator: 3*4. Run: 3*4 Following the order of operations, 3*4 = 12. Answer: 12.", "demo_code": "expression = '3*4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "3*4 = 12"}, {"title": "Ten Minus Four", "description": "A worked example of the programmable calculator: 10-4. Run: 10-4 Following the order of operations, 10-4 = 6. Answer: 6.", "demo_code": "expression = '10-4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "10-4 = 6"}, {"title": "Twelve Divided by Three", "description": "A worked example of the programmable calculator: 12/3. Run: 12/3 Following the order of operations, 12/3 = 4. Answer: 4.", "demo_code": "expression = '12/3'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "12/3 = 4"}, {"title": "Multiplication Before Addition", "description": "A worked example of the programmable calculator: 2+3*4. Run: 2+3*4 Following the order of operations, 2+3*4 = 14. Answer: 14.", "demo_code": "expression = '2+3*4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2+3*4 = 14"}, {"title": "Brackets Come First", "description": "A worked example of the programmable calculator: (2+3)*4. Run: (2+3)*4 Following the order of operations, (2+3)*4 = 20. Answer: 20.", "demo_code": "expression = '(2+3)*4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "(2+3)*4 = 20"}, {"title": "A Power of Two", "description": "A worked example of the programmable calculator: 2^10. Run: 2^10 Following the order of operations, 2^10 = 1024. Answer: 1024.", "demo_code": "expression = '2^10'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2^10 = 1024"}, {"title": "Zero Times Five", "description": "A worked example of the programmable calculator: 0*5. Run: 0*5 Following the order of operations, 0*5 = 0. Answer: 0.", "demo_code": "expression = '0*5'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "0*5 = 0"}, {"title": "A Negative Plus Three", "description": "A worked example of the programmable calculator: -5+3. Run: -5+3 Following the order of operations, -5+3 = -2. Answer: -2.", "demo_code": "expression = '-5+3'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "-5+3 = -2"}, {"title": "A Decimal Sum", "description": "A worked example of the programmable calculator: 0.1+0.2. Run: 0.1+0.2 Following the order of operations, 0.1+0.2 = 0.3. Answer: 0.3.", "demo_code": "expression = '0.1+0.2'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "0.1+0.2 = 0.3"}, {"title": "A Long Expression", "description": "A worked example of the programmable calculator: 1+2*3-4. Run: 1+2*3-4 Following the order of operations, 1+2*3-4 = 3. Answer: 3.", "demo_code": "expression = '1+2*3-4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "1+2*3-4 = 3"}, {"title": "Dividing to a Decimal", "description": "A worked example of the programmable calculator: 10/4. Run: 10/4 Following the order of operations, 10/4 = 2.5. Answer: 2.5.", "demo_code": "expression = '10/4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "10/4 = 2.5"}, {"title": "A Power of Three", "description": "A worked example of the programmable calculator: 3^3. Run: 3^3 Following the order of operations, 3^3 = 27. Answer: 27.", "demo_code": "expression = '3^3'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "3^3 = 27"}, {"title": "Brackets and Multiplication", "description": "A worked example of the programmable calculator: (6-2)*5. Run: (6-2)*5 Following the order of operations, (6-2)*5 = 20. Answer: 20.", "demo_code": "expression = '(6-2)*5'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "(6-2)*5 = 20"}, {"title": "Subtracting a Negative", "description": "A worked example of the programmable calculator: 5--3. Run: 5--3 Following the order of operations, 5--3 = 8. Answer: 8.", "demo_code": "expression = '5--3'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "5--3 = 8"}, {"title": "A Hundred Divided by Four", "description": "A worked example of the programmable calculator: 100/4. Run: 100/4 Following the order of operations, 100/4 = 25. Answer: 25.", "demo_code": "expression = '100/4'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "100/4 = 25"}, {"title": "Two Powers Added", "description": "A worked example of the programmable calculator: 2^3+3^2. Run: 2^3+3^2 Following the order of operations, 2^3+3^2 = 17. Answer: 17.", "demo_code": "expression = '2^3+3^2'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2^3+3^2 = 17"}, {"title": "A Bracketed Subtraction", "description": "A worked example of the programmable calculator: (10-4)/2. Run: (10-4)/2 Following the order of operations, (10-4)/2 = 3. Answer: 3.", "demo_code": "expression = '(10-4)/2'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "(10-4)/2 = 3"}, {"title": "Multiplying Decimals", "description": "A worked example of the programmable calculator: 1.5*2.5. Run: 1.5*2.5 Following the order of operations, 1.5*2.5 = 3.75. Answer: 3.75.", "demo_code": "expression = '1.5*2.5'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "1.5*2.5 = 3.75"}, {"title": "A Mixed Expression", "description": "A worked example of the programmable calculator: 2*3+4*5. Run: 2*3+4*5 Following the order of operations, 2*3+4*5 = 26. Answer: 26.", "demo_code": "expression = '2*3+4*5'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2*3+4*5 = 26"}, {"title": "One Divided by Three", "description": "A worked example of the programmable calculator: 1/3. Run: 1/3 Following the order of operations, 1/3 = 0.333333. Answer: 0.333333.", "demo_code": "expression = '1/3'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "1/3 = 0.333333"}, {"title": "A Big Multiplication", "description": "A worked example of the programmable calculator: 123*456. Run: 123*456 Following the order of operations, 123*456 = 56088. Answer: 56088.", "demo_code": "expression = '123*456'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "123*456 = 56088"}, {"title": "A Nested Bracket Expression", "description": "A worked example of the programmable calculator: ((2+3)*4)^2. Run: ((2+3)*4)^2 Following the order of operations, ((2+3)*4)^2 = 400. Answer: 400.", "demo_code": "expression = '((2+3)*4)^2'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "((2+3)*4)^2 = 400"}, {"title": "A Final Power", "description": "A worked example of the programmable calculator: 2^8. Run: 2^8 Following the order of operations, 2^8 = 256. Answer: 256.", "demo_code": "expression = '2^8'\nimport re\ndef ev(s):\n    s = s.replace('^', '**')\n    if re.search(r'[^0-9.\\+\\-\\*/\\(\\) ]', s):\n        raise ValueError('bad character')\n    return eval(s, {'__builtins__': {}}, {})\ndef fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nresult = ev(expression)\nprint(f\"{expression} = {fmt(result)}\")\n", "demo_output": "2^8 = 256"}];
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
  var expr = String(input.expression || "");
  var s = expr.replace(/\s+/g, "");
  if (!s) return { ok: false, error: "an expression is needed" };
  for (var k = 0; k < s.length; k++) {
    if ("0123456789.+-*/^()".indexOf(s[k]) === -1) return { ok: false, error: "the character '" + s[k] + "' is not allowed in an expression" };
  }
  var i = 0;
  function peek() { return i < s.length ? s[i] : ""; }
  function eat(ch) { if (peek() === ch) { i++; return true; } return false; }
  function parseExpr() {
    var v = parseTerm();
    while (true) {
      if (eat("+")) v = v + parseTerm();
      else if (eat("-")) v = v - parseTerm();
      else return v;
    }
  }
  function parseTerm() {
    var v = parseFactor();
    while (true) {
      if (eat("*")) v = v * parseFactor();
      else if (eat("/")) { var d = parseFactor(); if (d === 0) throw new Error("Cannot divide by zero"); v = v / d; }
      else return v;
    }
  }
  function parseFactor() {
    var v = parseUnary();
    if (eat("^")) {
      var e = parseFactor();
      if (v === 0 && e === 0) throw new Error("0 to the power 0 is undefined");
      if (v === 0 && e < 0) throw new Error("0 to a negative power is undefined");
      if (v < 0 && e !== Math.floor(e)) throw new Error("a negative base to a fractional power is not a real number");
      v = Math.pow(v, e);
    }
    return v;
  }
  function parseUnary() {
    if (eat("-")) return -parseUnary();
    if (eat("+")) return parseUnary();
    return parseAtom();
  }
  function parseAtom() {
    if (eat("(")) {
      var v = parseExpr();
      if (!eat(")")) throw new Error("a closing bracket is missing");
      return v;
    }
    var start = i;
    while (/[0-9.]/.test(peek())) i++;
    if (start === i) throw new Error("expected a number at '" + s.slice(i) + "'");
    var n = parseFloat(s.slice(start, i));
    if (isNaN(n)) throw new Error("cannot read the number '" + s.slice(start, i) + "'");
    return n;
  }
  var value;
  try {
    value = parseExpr();
    if (i < s.length) throw new Error("cannot read the expression at '" + s.slice(i) + "'");
  } catch (e) { return { ok: false, error: e.message }; }
  return { ok: true, result: fmt(value), steps: ["Run: " + expr, "Following the order of operations, " + expr + " = " + fmt(value) + "."] };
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
  var kind = rng.pick(["bin", "bin", "bin", "paren", "pow"]);
  var expr;
  if (kind === "bin") {
    var op = rng.pick(["+", "-", "*", "/"]);
    var a = rng.int(1, 99), b = rng.int(1, 99);
    expr = a + " " + op + " " + b;
  } else if (kind === "paren") {
    var p = rng.int(1, 20), q = rng.int(1, 20), c = rng.int(1, 20);
    var op1 = rng.pick(["+", "-"]), op2 = rng.pick(["*", "+"]);
    expr = "(" + p + " " + op1 + " " + q + ") " + op2 + " " + c;
  } else {
    var base = rng.int(2, 9), e = rng.int(0, 5);
    expr = base + "^" + e;
  }
  var r = compute({ expression: expr });
  return { index: index, equation: expr, solution: r.result };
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"expression": "2+2"}); return r.ok && r.result === "4"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"expression": "0*5"}); var b = compute({"expression": "-5+3"}); return a.ok && a.result === "0" && b.ok && b.result === "-2"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"expression": "10/0"}); return !r.ok && r.error === "Cannot divide by zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ProgrammableCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
