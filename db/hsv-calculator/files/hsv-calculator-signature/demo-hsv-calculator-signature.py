"""Demo program for the HSV Calculator Database (hsv-calculator-signature).
Run: python3 demo-hsv-calculator-signature.py
The calculator computes from the numbers given.
"""
# hsv-calculator-signature record 1: What An HSV Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries.
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _mround(v):
    # JS Math.round as an integer: round half up, toward +infinity on a tie.
    # Never use Python round() here (banker's rounding diverges on .5).
    return int(math.floor(float(v) + 0.5))

def _sci(v):
    return f"{float(v):.3e}"

def _sci17(v):
    # 17 significant digits, exponent unpadded to match JS toExponential(16);
    # round-trips the exact double, so an equation string is exactly
    # recomputable from its printed inputs. Negative zero is normalised to
    # positive zero: JS toExponential(-0) prints no minus sign, while Python
    # %-formatting does, so the two sides must agree on "+0" here.
    if float(v) == 0:
        v = 0.0
    s = f"{float(v):.16e}"
    return s.replace("e+0", "e+").replace("e-0", "e-")

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    return _is_num(v) and float(v) == int(v)

def _segline(label, val, unit):
    s = f"{label} {_fmt(val)}"
    return s + (" " + unit if unit else "")


def calc_compute(inp):
    v = inp.get("h")
    if not _is_num(v) or v < 0 or v > 360:
        return {"error": "The hue must be a number from zero to three hundred and sixty degrees."}
    h = v
    v = inp.get("s")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The saturation must be a number from zero to one hundred percent."}
    s = v
    v = inp.get("v")
    if not _is_num(v) or v < 0 or v > 100:
        return {"error": "The value must be a number from zero to one hundred percent."}
    v = v

    h6 = (h % 360.0) / 60.0
    i = int(math.floor(h6))
    f = h6 - i
    p = v * (1.0 - s / 100.0)
    q = v * (1.0 - f * s / 100.0)
    t = v * (1.0 - (1.0 - f) * s / 100.0)
    rr, gg, bb = (v, t, p) if i == 0 else ((q, v, p) if i == 1 else ((p, v, t) if i == 2 else ((p, q, v) if i == 3 else ((t, p, v) if i == 4 else (v, p, q)))))
    r = _mround(rr * 2.55)
    g = _mround(gg * 2.55)
    b = _mround(bb * 2.55)
    hex = "#%02X%02X%02X" % (r, g, b)

    res = {"h": h, "s": s, "v": v}
    res["r"] = _mround(r)
    res["g"] = _mround(g)
    res["b"] = _mround(b)
    res["hex"] = hex

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("hue " + _fmt(res["h"]) + " degrees")
    parts.append("saturation " + _fmt(res["s"]) + " percent")
    parts.append("value " + _fmt(res["v"]) + " percent")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("hue " + _fmt(inp.get("h")) + " degrees")
    parts.append("saturation " + _fmt(inp.get("s")) + " percent")
    parts.append("value " + _fmt(inp.get("v")) + " percent")
    return ", ".join(parts)

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return ("With " + _inphrase(res) + ", the calculator gives " +
            ", ".join(segments(res)) + ".")

def record_equation(inp, res):
    return ("Working those inputs through the rule in the math proof gives " +
            ", ".join(segments(res)) + ".")

def reject_line(inp, res):
    return ("With " + _inphrase_inp(inp) + ", the input is rejected: " + res["error"])

def step_lines(inp, res):
    return ["First, take the inputs as given and check each one against its allowed range.",
            "Next, work the inputs through the rule in the math proof, one step at a time.",
            "The first answer is " + segments(res)[0] + ".",
            "The remaining answers follow the same rule: " + ", ".join(segments(res)[1:]) + "."]

def alt_line(inp, res):
    return ("Running the same inputs through the calculator a second time gives " +
            segments(res)[0] + ", the same first answer.")

def alt_agrees(inp, res):
    return calc_compute(inp) == res

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [_segline("red", res['r'], "out of two hundred and fifty-five"), _segline("green", res['g'], "out of two hundred and fifty-five"), _segline("blue", res['b'], "out of two hundred and fifty-five"), _segline("hex code", res['hex'], "")]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["r"] > 100:
            over += 1
    return f"100 seeded hsv colours: {over} with red over 100 and {100 - over} at or under it."

TABLES = {'h': [0, 30, 120, 300], 's': [0, 40, 80, 100], 'v': [0, 40, 80, 100]}

inputs = {'h': 30, 's': 40, 'v': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

