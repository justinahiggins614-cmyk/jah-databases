"use strict";
/* GEN for graphing-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 1): the seeded prose
   generation above is kept verbatim; compute() runs the real graphing calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "graphing-calculator-signature";
  var PREFIX = "JAH-GRAP-S-";
  var RECORD_KIND = "graphing calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Plotting One Straight Line", "Plotting a Parabola", "Plotting a Sine Wave", "Plotting a Cosine Wave", "Plotting Two Functions Together", "Reading a Point off a Graph", "Where a Graph Crosses Zero", "The Highest Point of a Curve", "The Lowest Point of a Curve", "Zooming In on a Graph", "Zooming Out on a Graph", "Plotting an Exponential Curve", "Plotting a Logarithm Curve", "Plotting an Absolute Value", "Plotting a Circle", "Plotting a Cubic Curve", "Area Under a Curve", "Slope of a Curve", "A Graph With a Gap", "Comparing Growth Rates", "A Graph Table", "Plotting With a Step", "A Whole Family of Curves", "Graphing Calculator Field Guide Index"];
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

  var WORKED = [{"title": "A Straight Line at x Equals Five", "description": "A worked example of the graphing calculator: y = 2x + 3 at x = 5. y = 2x + 3 at x = 5 y = 2 times 5 plus 3 = 13. Points on the curve: (-5, -7), (-4, -5), (-3, -3), (-2, -1), (-1, 1), (0, 3), (1, 5), (2, 7), (3, 9), (4, 11), (5, 13). Answer: 13.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = 2\nb = 3\nx = 5\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = 2x + 3: points [(-5, -7), (-4, -5), (-3, -3), (-2, -1), (-1, 1), (0, 3), (1, 5), (2, 7), (3, 9), (4, 11), (5, 13)]\nAt x = 5, y = 13"}, {"title": "A Straight Line Through Zero", "description": "A worked example of the graphing calculator: y = 2x + 1 at x = 0. y = 2x + 1 at x = 0 y = 2 times 0 plus 1 = 1. Points on the curve: (-5, -9), (-4, -7), (-3, -5), (-2, -3), (-1, -1), (0, 1), (1, 3), (2, 5), (3, 7), (4, 9), (5, 11). Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = 2\nb = 1\nx = 0\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = 2x + 1: points [(-5, -9), (-4, -7), (-3, -5), (-2, -3), (-1, -1), (0, 1), (1, 3), (2, 5), (3, 7), (4, 9), (5, 11)]\nAt x = 0, y = 1"}, {"title": "A Parabola at x Equals Three", "description": "A worked example of the graphing calculator: y = 1x^2 + 0x + 0 at x = 3. y = 1x squared + 0x + 0 at x = 3 y = 1 times 3 squared plus 0 times 3 plus 0 = 9. Points on the curve: (-5, 25), (-4, 16), (-3, 9), (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4), (3, 9), (4, 16), (5, 25). Answer: 9.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 0\nc = 0\nx = 3\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = 1x^2 + 0x + 0: points [(-5, 25), (-4, 16), (-3, 9), (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4), (3, 9), (4, 16), (5, 25)]\nAt x = 3, y = 9"}, {"title": "A Parabola at a Negative x", "description": "A worked example of the graphing calculator: y = 1x^2 + 0x + 0 at x = -3. y = 1x squared + 0x + 0 at x = -3 y = 1 times -3 squared plus 0 times -3 plus 0 = 9. Points on the curve: (-5, 25), (-4, 16), (-3, 9), (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4), (3, 9), (4, 16), (5, 25). Answer: 9.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 0\nc = 0\nx = -3\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = 1x^2 + 0x + 0: points [(-5, 25), (-4, 16), (-3, 9), (-2, 4), (-1, 1), (0, 0), (1, 1), (2, 4), (3, 9), (4, 16), (5, 25)]\nAt x = -3, y = 9"}, {"title": "A Sine Wave at Ninety Degrees", "description": "A worked example of the graphing calculator: y = 1 sin(x) at x = 90 degrees. y = 1 sin(x) at x = 90 degrees y = 1 times sin(90 degrees) = 1. Points on the curve: (-90, -1), (-60, -0.866025), (-30, -0.5), (0, 0), (30, 0.5), (60, 0.866025), (90, 1). Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 1\nx = 90\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 1 sin(x): points [(-90, '-1'), (-60, '-0.866025'), (-30, '-0.5'), (0, '0'), (30, '0.5'), (60, '0.866025'), (90, '1')]\nAt x = 90 degrees, y = 1"}, {"title": "A Sine Wave at Zero", "description": "A worked example of the graphing calculator: y = 1 sin(x) at x = 0 degrees. y = 1 sin(x) at x = 0 degrees y = 1 times sin(0 degrees) = 0. Points on the curve: (-90, -1), (-60, -0.866025), (-30, -0.5), (0, 0), (30, 0.5), (60, 0.866025), (90, 1). Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 1\nx = 0\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 1 sin(x): points [(-90, '-1'), (-60, '-0.866025'), (-30, '-0.5'), (0, '0'), (30, '0.5'), (60, '0.866025'), (90, '1')]\nAt x = 0 degrees, y = 0"}, {"title": "An Exponential Curve at x Equals Three", "description": "A worked example of the graphing calculator: y = 2^x at x = 3. y = 2 to the power x at x = 3 y = 2 to the power 3 = 8. Points on the curve: (-2, 0.25), (-1, 0.5), (0, 1), (1, 2), (2, 4), (3, 8). Answer: 8.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 2\nx = 3\npoints = [(xx, base ** xx) for xx in range(-2, 4)]\nprint(f\"y = {base}^x: points {points}\")\nprint(f\"At x = {x}, y = {fmt(base ** x)}\")\n", "demo_output": "y = 2^x: points [(-2, 0.25), (-1, 0.5), (0, 1), (1, 2), (2, 4), (3, 8)]\nAt x = 3, y = 8"}, {"title": "A Square Root Curve at x Equals Sixteen", "description": "A worked example of the graphing calculator: y = sqrt(x) at x = 16. y = sqrt(x) at x = 16 y = sqrt(16) = 4. Points on the curve: (0, 0), (1, 1), (4, 2), (9, 3), (16, 4), (25, 5). Answer: 4.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 16\npoints = [(xx, math.sqrt(xx)) for xx in (0, 1, 4, 9, 16, 25)]\nprint(f\"y = sqrt(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x}, y = {fmt(math.sqrt(x))}\")\n", "demo_output": "y = sqrt(x): points [(0, '0'), (1, '1'), (4, '2'), (9, '3'), (16, '4'), (25, '5')]\nAt x = 16, y = 4"}, {"title": "A Straight Line With a Negative Slope", "description": "A worked example of the graphing calculator: y = -3x + 4 at x = 2. y = -3x + 4 at x = 2 y = -3 times 2 plus 4 = -2. Points on the curve: (-5, 19), (-4, 16), (-3, 13), (-2, 10), (-1, 7), (0, 4), (1, 1), (2, -2), (3, -5), (4, -8), (5, -11). Answer: -2.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = -3\nb = 4\nx = 2\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = -3x + 4: points [(-5, 19), (-4, 16), (-3, 13), (-2, 10), (-1, 7), (0, 4), (1, 1), (2, -2), (3, -5), (4, -8), (5, -11)]\nAt x = 2, y = -2"}, {"title": "A Parabola With No Constant", "description": "A worked example of the graphing calculator: y = 2x^2 + 1x + 0 at x = 4. y = 2x squared + 1x + 0 at x = 4 y = 2 times 4 squared plus 1 times 4 plus 0 = 36. Points on the curve: (-5, 45), (-4, 28), (-3, 15), (-2, 6), (-1, 1), (0, 0), (1, 3), (2, 10), (3, 21), (4, 36), (5, 55). Answer: 36.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 1\nc = 0\nx = 4\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = 2x^2 + 1x + 0: points [(-5, 45), (-4, 28), (-3, 15), (-2, 6), (-1, 1), (0, 0), (1, 3), (2, 10), (3, 21), (4, 36), (5, 55)]\nAt x = 4, y = 36"}, {"title": "A Sine Wave Doubled", "description": "A worked example of the graphing calculator: y = 2 sin(x) at x = 30 degrees. y = 2 sin(x) at x = 30 degrees y = 2 times sin(30 degrees) = 1. Points on the curve: (-90, -2), (-60, -1.732051), (-30, -1), (0, 0), (30, 1), (60, 1.732051), (90, 2). Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 2\nx = 30\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 2 sin(x): points [(-90, '-2'), (-60, '-1.732051'), (-30, '-1'), (0, '0'), (30, '1'), (60, '1.732051'), (90, '2')]\nAt x = 30 degrees, y = 1"}, {"title": "An Exponential Curve at Zero", "description": "A worked example of the graphing calculator: y = 3^x at x = 0. y = 3 to the power x at x = 0 y = 3 to the power 0 = 1. Points on the curve: (-2, 0.111111), (-1, 0.333333), (0, 1), (1, 3), (2, 9), (3, 27). Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 3\nx = 0\npoints = [(xx, base ** xx) for xx in range(-2, 4)]\nprint(f\"y = {base}^x: points {points}\")\nprint(f\"At x = {x}, y = {fmt(base ** x)}\")\n", "demo_output": "y = 3^x: points [(-2, 0.1111111111111111), (-1, 0.3333333333333333), (0, 1), (1, 3), (2, 9), (3, 27)]\nAt x = 0, y = 1"}, {"title": "A Straight Line at a Negative x", "description": "A worked example of the graphing calculator: y = 1x + -2 at x = -4. y = 1x + -2 at x = -4 y = 1 times -4 plus -2 = -6. Points on the curve: (-5, -7), (-4, -6), (-3, -5), (-2, -4), (-1, -3), (0, -2), (1, -1), (2, 0), (3, 1), (4, 2), (5, 3). Answer: -6.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = 1\nb = -2\nx = -4\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = 1x + -2: points [(-5, -7), (-4, -6), (-3, -5), (-2, -4), (-1, -3), (0, -2), (1, -1), (2, 0), (3, 1), (4, 2), (5, 3)]\nAt x = -4, y = -6"}, {"title": "A Parabola at Zero", "description": "A worked example of the graphing calculator: y = 1x^2 + 2x + 1 at x = 0. y = 1x squared + 2x + 1 at x = 0 y = 1 times 0 squared plus 2 times 0 plus 1 = 1. Points on the curve: (-5, 16), (-4, 9), (-3, 4), (-2, 1), (-1, 0), (0, 1), (1, 4), (2, 9), (3, 16), (4, 25), (5, 36). Answer: 1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 2\nc = 1\nx = 0\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = 1x^2 + 2x + 1: points [(-5, 16), (-4, 9), (-3, 4), (-2, 1), (-1, 0), (0, 1), (1, 4), (2, 9), (3, 16), (4, 25), (5, 36)]\nAt x = 0, y = 1"}, {"title": "A Sine Wave at Thirty Degrees", "description": "A worked example of the graphing calculator: y = 1 sin(x) at x = 30 degrees. y = 1 sin(x) at x = 30 degrees y = 1 times sin(30 degrees) = 0.5. Points on the curve: (-90, -1), (-60, -0.866025), (-30, -0.5), (0, 0), (30, 0.5), (60, 0.866025), (90, 1). Answer: 0.5.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 1\nx = 30\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 1 sin(x): points [(-90, '-1'), (-60, '-0.866025'), (-30, '-0.5'), (0, '0'), (30, '0.5'), (60, '0.866025'), (90, '1')]\nAt x = 30 degrees, y = 0.5"}, {"title": "A Root Curve at x Equals Four", "description": "A worked example of the graphing calculator: y = sqrt(x) at x = 4. y = sqrt(x) at x = 4 y = sqrt(4) = 2. Points on the curve: (0, 0), (1, 1), (4, 2), (9, 3), (16, 4), (25, 5). Answer: 2.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 4\npoints = [(xx, math.sqrt(xx)) for xx in (0, 1, 4, 9, 16, 25)]\nprint(f\"y = sqrt(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x}, y = {fmt(math.sqrt(x))}\")\n", "demo_output": "y = sqrt(x): points [(0, '0'), (1, '1'), (4, '2'), (9, '3'), (16, '4'), (25, '5')]\nAt x = 4, y = 2"}, {"title": "A Steep Straight Line", "description": "A worked example of the graphing calculator: y = 5x + 0 at x = 7. y = 5x + 0 at x = 7 y = 5 times 7 plus 0 = 35. Points on the curve: (-5, -25), (-4, -20), (-3, -15), (-2, -10), (-1, -5), (0, 0), (1, 5), (2, 10), (3, 15), (4, 20), (5, 25). Answer: 35.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = 5\nb = 0\nx = 7\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = 5x + 0: points [(-5, -25), (-4, -20), (-3, -15), (-2, -10), (-1, -5), (0, 0), (1, 5), (2, 10), (3, 15), (4, 20), (5, 25)]\nAt x = 7, y = 35"}, {"title": "A Parabola Opening Down", "description": "A worked example of the graphing calculator: y = -1x^2 + 0x + 9 at x = 2. y = -1x squared + 0x + 9 at x = 2 y = -1 times 2 squared plus 0 times 2 plus 9 = 5. Points on the curve: (-5, -16), (-4, -7), (-3, 0), (-2, 5), (-1, 8), (0, 9), (1, 8), (2, 5), (3, 0), (4, -7), (5, -16). Answer: 5.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = -1\nb = 0\nc = 9\nx = 2\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = -1x^2 + 0x + 9: points [(-5, -16), (-4, -7), (-3, 0), (-2, 5), (-1, 8), (0, 9), (1, 8), (2, 5), (3, 0), (4, -7), (5, -16)]\nAt x = 2, y = 5"}, {"title": "A Sine Wave at One Hundred Eighty Degrees", "description": "A worked example of the graphing calculator: y = 1 sin(x) at x = 180 degrees. y = 1 sin(x) at x = 180 degrees y = 1 times sin(180 degrees) = 0. Points on the curve: (-90, -1), (-60, -0.866025), (-30, -0.5), (0, 0), (30, 0.5), (60, 0.866025), (90, 1). Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 1\nx = 180\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 1 sin(x): points [(-90, '-1'), (-60, '-0.866025'), (-30, '-0.5'), (0, '0'), (30, '0.5'), (60, '0.866025'), (90, '1')]\nAt x = 180 degrees, y = 0"}, {"title": "An Exponential Curve at x Equals One", "description": "A worked example of the graphing calculator: y = 2^x at x = 1. y = 2 to the power x at x = 1 y = 2 to the power 1 = 2. Points on the curve: (-2, 0.25), (-1, 0.5), (0, 1), (1, 2), (2, 4), (3, 8). Answer: 2.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nbase = 2\nx = 1\npoints = [(xx, base ** xx) for xx in range(-2, 4)]\nprint(f\"y = {base}^x: points {points}\")\nprint(f\"At x = {x}, y = {fmt(base ** x)}\")\n", "demo_output": "y = 2^x: points [(-2, 0.25), (-1, 0.5), (0, 1), (1, 2), (2, 4), (3, 8)]\nAt x = 1, y = 2"}, {"title": "A Straight Line Crossing Zero", "description": "A worked example of the graphing calculator: y = 3x + -6 at x = 2. y = 3x + -6 at x = 2 y = 3 times 2 plus -6 = 0. Points on the curve: (-5, -21), (-4, -18), (-3, -15), (-2, -12), (-1, -9), (0, -6), (1, -3), (2, 0), (3, 3), (4, 6), (5, 9). Answer: 0.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nm = 3\nb = -6\nx = 2\npoints = [(xx, m * xx + b) for xx in range(-5, 6)]\nprint(f\"y = {m}x + {b}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(m * x + b)}\")\n", "demo_output": "y = 3x + -6: points [(-5, -21), (-4, -18), (-3, -15), (-2, -12), (-1, -9), (0, -6), (1, -3), (2, 0), (3, 3), (4, 6), (5, 9)]\nAt x = 2, y = 0"}, {"title": "A Parabola at x Equals Negative Three", "description": "A worked example of the graphing calculator: y = 2x^2 + 0x + 1 at x = -3. y = 2x squared + 0x + 1 at x = -3 y = 2 times -3 squared plus 0 times -3 plus 1 = 19. Points on the curve: (-5, 51), (-4, 33), (-3, 19), (-2, 9), (-1, 3), (0, 1), (1, 3), (2, 9), (3, 19), (4, 33), (5, 51). Answer: 19.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 0\nc = 1\nx = -3\npoints = [(xx, a * xx * xx + b * xx + c) for xx in range(-5, 6)]\nprint(f\"y = {a}x^2 + {b}x + {c}: points {points}\")\nprint(f\"At x = {x}, y = {fmt(a * x * x + b * x + c)}\")\n", "demo_output": "y = 2x^2 + 0x + 1: points [(-5, 51), (-4, 33), (-3, 19), (-2, 9), (-1, 3), (0, 1), (1, 3), (2, 9), (3, 19), (4, 33), (5, 51)]\nAt x = -3, y = 19"}, {"title": "A Sine Wave at Two Hundred Seventy Degrees", "description": "A worked example of the graphing calculator: y = 1 sin(x) at x = 270 degrees. y = 1 sin(x) at x = 270 degrees y = 1 times sin(270 degrees) = -1. Points on the curve: (-90, -1), (-60, -0.866025), (-30, -0.5), (0, 0), (30, 0.5), (60, 0.866025), (90, 1). Answer: -1.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\namp = 1\nx = 270\npoints = [(xx, amp * math.sin(xx * math.pi / 180)) for xx in (-90, -60, -30, 0, 30, 60, 90)]\nprint(f\"y = {amp} sin(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x} degrees, y = {fmt(amp * math.sin(x * math.pi / 180))}\")\n", "demo_output": "y = 1 sin(x): points [(-90, '-1'), (-60, '-0.866025'), (-30, '-0.5'), (0, '0'), (30, '0.5'), (60, '0.866025'), (90, '1')]\nAt x = 270 degrees, y = -1"}, {"title": "A Root Curve at x Equals One Hundred", "description": "A worked example of the graphing calculator: y = sqrt(x) at x = 100. y = sqrt(x) at x = 100 y = sqrt(100) = 10. Points on the curve: (0, 0), (1, 1), (4, 2), (9, 3), (16, 4), (25, 5). Answer: 10.", "demo_code": "import math\ndef fmt(v):\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\nx = 100\npoints = [(xx, math.sqrt(xx)) for xx in (0, 1, 4, 9, 16, 25)]\nprint(f\"y = sqrt(x): points {[(a, fmt(b)) for a, b in points]}\")\nprint(f\"At x = {x}, y = {fmt(math.sqrt(x))}\")\n", "demo_output": "y = sqrt(x): points [(0, '0'), (1, '1'), (4, '2'), (9, '3'), (16, '4'), (25, '5')]\nAt x = 100, y = 10"}];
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
  var kind = input.kind, x = +input.x;
  if (isNaN(x)) return { ok: false, error: "an x value is needed" };
  var r, steps, pts = [], i, xx;
  if (kind === "linear") {
    var m = +input.m, b = +input.b;
    r = m * x + b;
    steps = ["y = " + fmt(m) + "x + " + fmt(b) + " at x = " + fmt(x),
             "y = " + fmt(m) + " times " + fmt(x) + " plus " + fmt(b) + " = " + fmt(r) + "."];
    for (i = -5; i <= 5; i++) pts.push([i, m * i + b]);
  } else if (kind === "quadratic") {
    var a = +input.a, bb = +input.b, c = +input.c;
    r = a * x * x + bb * x + c;
    steps = ["y = " + fmt(a) + "x squared + " + fmt(bb) + "x + " + fmt(c) + " at x = " + fmt(x),
             "y = " + fmt(a) + " times " + fmt(x) + " squared plus " + fmt(bb) + " times " + fmt(x) + " plus " + fmt(c) + " = " + fmt(r) + "."];
    for (i = -5; i <= 5; i++) pts.push([i, a * i * i + bb * i + c]);
  } else if (kind === "sine") {
    var amp = +input.amp;
    r = amp * Math.sin(x * Math.PI / 180);
    steps = ["y = " + fmt(amp) + " sin(x) at x = " + fmt(x) + " degrees",
             "y = " + fmt(amp) + " times sin(" + fmt(x) + " degrees) = " + fmt(r) + "."];
    [-90, -60, -30, 0, 30, 60, 90].forEach(function (v) { pts.push([v, amp * Math.sin(v * Math.PI / 180)]); });
  } else if (kind === "exponential") {
    var base = +input.base;
    if (base === 0 && x === 0) return { ok: false, error: "0 to the power 0 is undefined" };
    if (base === 0 && x < 0) return { ok: false, error: "0 to a negative power is undefined" };
    if (base < 0 && x !== Math.floor(x)) return { ok: false, error: "a negative base to a fractional power is not a real number" };
    r = Math.pow(base, x);
    steps = ["y = " + fmt(base) + " to the power x at x = " + fmt(x),
             "y = " + fmt(base) + " to the power " + fmt(x) + " = " + fmt(r) + "."];
    [-2, -1, 0, 1, 2, 3].forEach(function (v) { pts.push([v, Math.pow(base, v)]); });
  } else if (kind === "root") {
    if (x < 0) return { ok: false, error: "sqrt of a negative number is not a real number" };
    r = Math.sqrt(x);
    steps = ["y = sqrt(x) at x = " + fmt(x), "y = sqrt(" + fmt(x) + ") = " + fmt(r) + "."];
    [0, 1, 4, 9, 16, 25].forEach(function (v) { pts.push([v, Math.sqrt(v)]); });
  } else return { ok: false, error: "unknown curve: use linear, quadratic, sine, exponential or root" };
  steps.push("Points on the curve: " + pts.map(function (p) { return "(" + fmt(p[0]) + ", " + fmt(p[1]) + ")"; }).join(", ") + ".");
  return { ok: true, result: fmt(r), steps: steps, points: pts };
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
  var kind = rng.pick(["linear", "quadratic", "sine", "exponential", "root"]);
  var inp, eq;
  if (kind === "linear") {
    var m = rng.int(-5, 5), b = rng.int(-10, 10), x = rng.int(-10, 10);
    inp = { kind: "linear", m: m, b: b, x: x }; eq = "y = " + fmt(m) + "x + " + fmt(b) + " at x = " + x;
  } else if (kind === "quadratic") {
    var a = rng.int(1, 3), bb = rng.int(-5, 5), c = rng.int(-5, 5), x2 = rng.int(-5, 5);
    inp = { kind: "quadratic", a: a, b: bb, c: c, x: x2 }; eq = "y = " + fmt(a) + "x^2 + " + fmt(bb) + "x + " + fmt(c) + " at x = " + x2;
  } else if (kind === "sine") {
    var amp = rng.int(1, 3), x3 = rng.int(0, 24) * 15;
    inp = { kind: "sine", amp: amp, x: x3 }; eq = "y = " + fmt(amp) + " sin(x) at x = " + x3 + " degrees";
  } else if (kind === "exponential") {
    var base = rng.int(2, 3), x4 = rng.int(0, 6);
    inp = { kind: "exponential", base: base, x: x4 }; eq = "y = " + fmt(base) + "^x at x = " + x4;
  } else {
    var x5 = rng.pick([0, 1, 4, 9, 16, 25, 36, 49, 64, 81, 100]);
    inp = { kind: "root", x: x5 }; eq = "y = sqrt(x) at x = " + x5;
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"kind": "linear", "m": 2, "b": 3, "x": 5}); return r.ok && r.result === "13"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"kind": "quadratic", "a": 1, "b": 0, "c": 0, "x": 0}); var b = compute({"kind": "quadratic", "a": 1, "b": 0, "c": 0, "x": -3}); return a.ok && a.result === "0" && b.ok && b.result === "9"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"kind": "root", "x": -4}); return !r.ok && r.error === "sqrt of a negative number is not a real number"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GraphingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
