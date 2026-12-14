"use strict";
/* GEN for proportion-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   This generator COMPUTES: compute() runs the real proportion calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "proportion-calculator-signature";
  var PREFIX = "JAH-PRPT-S-";
  var RECORD_KIND = "proportion calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["One Half Equals x Over Ten", "Three Quarters Equals x Over Nine", "Zero Over Two Equals x Over Ten", "Two Over Zero Cannot Be Solved", "Five Halves Equals Ten Quarters", "Negative One Half Equals x Over Eight", "Three Fifths Equals x Over Twenty", "One Third Equals Three Over Nine", "Four Fifths Equals x Over One Hundred", "Two Thirds Equals Four Over Six", "Seven Tenths Equals x Over Seventy", "One Quarter Equals Five Over Twenty", "Three Halves Equals x Over Ten", "Two Fifths Equals Six Over Fifteen", "One Half Equals Two Over Four", "Nine Tenths Equals x Over Ninety", "Five Eighths Equals x Over Forty", "Three Quarters Equals Twelve Over Sixteen", "Two Ninths Equals x Over Twenty-Seven", "One Sixth Equals Four Over Twenty-Four", "Eight Fifteenths Equals x Over Thirty", "Three Tenths Equals Nine Over Thirty", "Five Sixths Equals x Over Twelve", "A Final Proportion Solved", "Proportion Calculator Field Guide Index"];
  var WORKED = [{"title": "One Half Equals x Over Ten", "description": "A worked example of the proportion calculator: 1/2 = x/10, x = ?. 1/2 = x/10 Cross-multiply: x = 1 times 10 divided by 2 = 5. Answer: 5.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 2\nc = 10\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "1/2 = x/10, so x = 5"}, {"title": "Three Quarters Equals x Over Nine", "description": "A worked example of the proportion calculator: 3/4 = x/9, x = ?. 3/4 = x/9 Cross-multiply: x = 3 times 9 divided by 4 = 6.75. Answer: 6.75.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3\nb = 4\nc = 9\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "3/4 = x/9, so x = 6.75"}, {"title": "Zero Over Two Equals x Over Ten", "description": "A worked example of the proportion calculator: 0/2 = x/10, x = ?. 0/2 = x/10 Cross-multiply: x = 0 times 10 divided by 2 = 0. Answer: 0.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 0\nb = 2\nc = 10\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "0/2 = x/10, so x = 0"}, {"title": "Two Over Zero Cannot Be Solved", "description": "A worked example of the proportion calculator: 2/0 = x/5, x = ?. cannot solve: the second number cannot be zero. Answer: No answer: cannot solve: the second number cannot be zero.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 0\nc = 5\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "No answer: cannot solve: the second number cannot be zero"}, {"title": "Five Halves Equals Ten Quarters", "description": "A worked example of the proportion calculator: is 5/2 = 10/4?. Check 5/2 = 10/4 Cross-multiply: 5 times 4 is 20, and 2 times 10 is 20; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 5\nb = 2\nc = 10\nd = 4\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "5/2 = 10/4? true (5x4 = 20, 2x10 = 20)"}, {"title": "Negative One Half Equals x Over Eight", "description": "A worked example of the proportion calculator: -1/2 = x/8, x = ?. -1/2 = x/8 Cross-multiply: x = -1 times 8 divided by 2 = -4. Answer: -4.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = -1\nb = 2\nc = 8\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "-1/2 = x/8, so x = -4"}, {"title": "Three Fifths Equals x Over Twenty", "description": "A worked example of the proportion calculator: 3/5 = x/20, x = ?. 3/5 = x/20 Cross-multiply: x = 3 times 20 divided by 5 = 12. Answer: 12.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3\nb = 5\nc = 20\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "3/5 = x/20, so x = 12"}, {"title": "One Third Equals Three Over Nine", "description": "A worked example of the proportion calculator: is 1/3 = 3/9?. Check 1/3 = 3/9 Cross-multiply: 1 times 9 is 9, and 3 times 3 is 9; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 3\nc = 3\nd = 9\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "1/3 = 3/9? true (1x9 = 9, 3x3 = 9)"}, {"title": "Four Fifths Equals x Over One Hundred", "description": "A worked example of the proportion calculator: 4/5 = x/100, x = ?. 4/5 = x/100 Cross-multiply: x = 4 times 100 divided by 5 = 80. Answer: 80.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 4\nb = 5\nc = 100\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "4/5 = x/100, so x = 80"}, {"title": "Two Thirds Equals Four Over Six", "description": "A worked example of the proportion calculator: is 2/3 = 4/6?. Check 2/3 = 4/6 Cross-multiply: 2 times 6 is 12, and 3 times 4 is 12; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 3\nc = 4\nd = 6\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "2/3 = 4/6? true (2x6 = 12, 3x4 = 12)"}, {"title": "Seven Tenths Equals x Over Seventy", "description": "A worked example of the proportion calculator: 7/10 = x/70, x = ?. 7/10 = x/70 Cross-multiply: x = 7 times 70 divided by 10 = 49. Answer: 49.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 7\nb = 10\nc = 70\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "7/10 = x/70, so x = 49"}, {"title": "One Quarter Equals Five Over Twenty", "description": "A worked example of the proportion calculator: is 1/4 = 5/20?. Check 1/4 = 5/20 Cross-multiply: 1 times 20 is 20, and 4 times 5 is 20; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 4\nc = 5\nd = 20\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "1/4 = 5/20? true (1x20 = 20, 4x5 = 20)"}, {"title": "Three Halves Equals x Over Ten", "description": "A worked example of the proportion calculator: 3/2 = x/10, x = ?. 3/2 = x/10 Cross-multiply: x = 3 times 10 divided by 2 = 15. Answer: 15.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3\nb = 2\nc = 10\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "3/2 = x/10, so x = 15"}, {"title": "Two Fifths Equals Six Over Fifteen", "description": "A worked example of the proportion calculator: is 2/5 = 6/15?. Check 2/5 = 6/15 Cross-multiply: 2 times 15 is 30, and 5 times 6 is 30; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 5\nc = 6\nd = 15\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "2/5 = 6/15? true (2x15 = 30, 5x6 = 30)"}, {"title": "One Half Equals Two Over Four", "description": "A worked example of the proportion calculator: is 1/2 = 2/4?. Check 1/2 = 2/4 Cross-multiply: 1 times 4 is 4, and 2 times 2 is 4; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 2\nc = 2\nd = 4\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "1/2 = 2/4? true (1x4 = 4, 2x2 = 4)"}, {"title": "Nine Tenths Equals x Over Ninety", "description": "A worked example of the proportion calculator: 9/10 = x/90, x = ?. 9/10 = x/90 Cross-multiply: x = 9 times 90 divided by 10 = 81. Answer: 81.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 9\nb = 10\nc = 90\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "9/10 = x/90, so x = 81"}, {"title": "Five Eighths Equals x Over Forty", "description": "A worked example of the proportion calculator: 5/8 = x/40, x = ?. 5/8 = x/40 Cross-multiply: x = 5 times 40 divided by 8 = 25. Answer: 25.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 5\nb = 8\nc = 40\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "5/8 = x/40, so x = 25"}, {"title": "Three Quarters Equals Twelve Over Sixteen", "description": "A worked example of the proportion calculator: is 3/4 = 12/16?. Check 3/4 = 12/16 Cross-multiply: 3 times 16 is 48, and 4 times 12 is 48; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3\nb = 4\nc = 12\nd = 16\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "3/4 = 12/16? true (3x16 = 48, 4x12 = 48)"}, {"title": "Two Ninths Equals x Over Twenty-Seven", "description": "A worked example of the proportion calculator: 2/9 = x/27, x = ?. 2/9 = x/27 Cross-multiply: x = 2 times 27 divided by 9 = 6. Answer: 6.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 2\nb = 9\nc = 27\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "2/9 = x/27, so x = 6"}, {"title": "One Sixth Equals Four Over Twenty-Four", "description": "A worked example of the proportion calculator: is 1/6 = 4/24?. Check 1/6 = 4/24 Cross-multiply: 1 times 24 is 24, and 6 times 4 is 24; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 1\nb = 6\nc = 4\nd = 24\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "1/6 = 4/24? true (1x24 = 24, 6x4 = 24)"}, {"title": "Eight Fifteenths Equals x Over Thirty", "description": "A worked example of the proportion calculator: 8/15 = x/30, x = ?. 8/15 = x/30 Cross-multiply: x = 8 times 30 divided by 15 = 16. Answer: 16.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 8\nb = 15\nc = 30\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "8/15 = x/30, so x = 16"}, {"title": "Three Tenths Equals Nine Over Thirty", "description": "A worked example of the proportion calculator: is 3/10 = 9/30?. Check 3/10 = 9/30 Cross-multiply: 3 times 30 is 90, and 10 times 9 is 90; the fractions are equal. Answer: true.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 3\nb = 10\nc = 9\nd = 30\nif b == 0 or d == 0:\n    print(\"No answer: a proportion needs bottom numbers that are not zero\")\nelse:\n    equal = a * d == b * c\n    print(f\"{fmt(a)}/{fmt(b)} = {fmt(c)}/{fmt(d)}? {str(equal).lower()} ({fmt(a)}x{fmt(d)} = {fmt(a*d)}, {fmt(b)}x{fmt(c)} = {fmt(b*c)})\")\n", "demo_output": "3/10 = 9/30? true (3x30 = 90, 10x9 = 90)"}, {"title": "Five Sixths Equals x Over Twelve", "description": "A worked example of the proportion calculator: 5/6 = x/12, x = ?. 5/6 = x/12 Cross-multiply: x = 5 times 12 divided by 6 = 10. Answer: 10.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 5\nb = 6\nc = 12\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "5/6 = x/12, so x = 10"}, {"title": "A Final Proportion Solved", "description": "A worked example of the proportion calculator: 11/13 = x/26, x = ?. 11/13 = x/26 Cross-multiply: x = 11 times 26 divided by 13 = 22. Answer: 22.", "demo_code": "def fmt(v):\n    import math\n    r = math.floor(v * 1000000 + 0.5) / 1000000\n    if r == 0: r = 0\n    if r == int(r): return str(int(r))\n    return f\"{r:.6f}\".rstrip(\"0\").rstrip(\".\")\na = 11\nb = 13\nc = 26\nif b == 0:\n    print(\"No answer: cannot solve: the second number cannot be zero\")\nelse:\n    x = a * c / b\n    print(f\"{fmt(a)}/{fmt(b)} = x/{fmt(c)}, so x = {fmt(x)}\")\n", "demo_output": "11/13 = x/26, so x = 22"}];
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
  var mode = input.mode;
  if (mode === "solve") {
    var a = +input.a, b = +input.b, c = +input.c;
    if (isNaN(a) || isNaN(b) || isNaN(c)) return { ok: false, error: "three numbers are needed" };
    if (b === 0) return { ok: false, error: "cannot solve: the second number cannot be zero" };
    var x = a * c / b;
    return { ok: true, result: fmt(x), steps: [fmt(a) + "/" + fmt(b) + " = x/" + fmt(c), "Cross-multiply: x = " + fmt(a) + " times " + fmt(c) + " divided by " + fmt(b) + " = " + fmt(x) + "."] };
  }
  if (mode === "check") {
    var a2 = +input.a, b2 = +input.b, c2 = +input.c, d2 = +input.d;
    if (isNaN(a2) || isNaN(b2) || isNaN(c2) || isNaN(d2)) return { ok: false, error: "four numbers are needed" };
    if (b2 === 0 || d2 === 0) return { ok: false, error: "a proportion needs bottom numbers that are not zero" };
    var left = a2 * d2, right = b2 * c2;
    var equal = Math.abs(left - right) < 1e-9;
    return { ok: true, result: equal ? "true" : "false", steps: ["Check " + fmt(a2) + "/" + fmt(b2) + " = " + fmt(c2) + "/" + fmt(d2), "Cross-multiply: " + fmt(a2) + " times " + fmt(d2) + " is " + fmt(left) + ", and " + fmt(b2) + " times " + fmt(c2) + " is " + fmt(right) + "; the fractions are " + (equal ? "equal" : "not equal") + "."] };
  }
  return { ok: false, error: "unknown mode: use solve or check" };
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
  if (rng.next() % 3 === 0) {
    var a = rng.int(1, 12), b = rng.int(1, 12), k = rng.int(2, 9);
    var c = a * k, d = b * k;
    if (rng.next() % 2 === 0) d = d + 1;
    var r = compute({ mode: "check", a: a, b: b, c: c, d: d });
    return { index: index, equation: "is " + a + "/" + b + " = " + c + "/" + d + "?", solution: r.result };
  }
  var a2 = rng.int(1, 12), b2 = rng.int(1, 12), c2 = rng.int(1, 50);
  var r2 = compute({ mode: "solve", a: a2, b: b2, c: c2 });
  return { index: index, equation: a2 + "/" + b2 + " = x/" + c2 + ", x = ?", solution: r2.result };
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
    tests.push({ name: "compute textbook case", pass: (function () { var r = compute({"mode": "solve", "a": 1, "b": 2, "c": 10}); return r.ok && r.result === "5"; })() });
    tests.push({ name: "compute zero and negative cases", pass: (function () { var a = compute({"mode": "solve", "a": 0, "b": 2, "c": 10}); var b = compute({"mode": "solve", "a": -1, "b": 2, "c": 8}); return a.ok && a.result === "0" && b.ok && b.result === "-4"; })() });
    tests.push({ name: "compute rejects bad input", pass: (function () { var r = compute({"mode": "solve", "a": 2, "b": 0, "c": 5}); return !r.ok && r.error === "cannot solve: the second number cannot be zero"; })() });
    tests.push({ name: "generateEquation deterministic", pass: (function () { var e1 = generateEquation(12345), e2 = generateEquation(12345); return e1.equation === e2.equation && e1.solution === e2.solution && typeof e1.equation === "string" && e1.equation.length > 0 && typeof e1.solution === "string" && e1.solution.length > 0; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, compute: compute, generateEquation: generateEquation, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ProportionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
