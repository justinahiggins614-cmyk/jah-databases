"""Demo program for the Color Conversion Calculator Database (color-conversion-calculator-signature).
Run: python3 demo-color-conversion-calculator-signature.py
The calculator computes from the numbers given.
"""
# color-conversion-calculator-signature record 1: What A Color Conversion Calculator Is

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
    v = inp.get("r")
    if not _is_whole(v) or v < 0 or v > 255:
        return {"error": "The red value must be a whole number from zero to two hundred and fifty-five."}
    r = int(v)
    v = inp.get("g")
    if not _is_whole(v) or v < 0 or v > 255:
        return {"error": "The green value must be a whole number from zero to two hundred and fifty-five."}
    g = int(v)
    v = inp.get("b")
    if not _is_whole(v) or v < 0 or v > 255:
        return {"error": "The blue value must be a whole number from zero to two hundred and fifty-five."}
    b = int(v)

    rn = r / 255.0
    gn = g / 255.0
    bn = b / 255.0
    mx = max(rn, gn, bn)
    mn = min(rn, gn, bn)
    d = mx - mn
    kfrac = 1.0 - mx
    k = kfrac * 100.0
    c = 0.0 if mx == 0 else (mx - rn) / mx * 100.0
    m = 0.0 if mx == 0 else (mx - gn) / mx * 100.0
    y = 0.0 if mx == 0 else (mx - bn) / mx * 100.0
    v = mx * 100.0
    s = 0.0 if mx == 0 else d / mx * 100.0
    h = 0.0 if d == 0 else (60.0 * ((((gn - bn) / d) % 6.0 + 6.0) % 6.0) if mx == rn else (60.0 * ((bn - rn) / d + 2.0) if mx == gn else 60.0 * ((rn - gn) / d + 4.0)))
    hex = "#%02X%02X%02X" % (r, g, b)

    res = {"r": r, "g": g, "b": b}
    res["c"] = _r5(c)
    res["m"] = _r5(m)
    res["y"] = _r5(y)
    res["k"] = _r5(k)
    res["h"] = _r5(h)
    res["s"] = _r5(s)
    res["v"] = _r5(v)
    res["hex"] = hex

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("red " + _fmt(res["r"]) + " out of two hundred and fifty-five")
    parts.append("green " + _fmt(res["g"]) + " out of two hundred and fifty-five")
    parts.append("blue " + _fmt(res["b"]) + " out of two hundred and fifty-five")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("red " + _fmt(inp.get("r")) + " out of two hundred and fifty-five")
    parts.append("green " + _fmt(inp.get("g")) + " out of two hundred and fifty-five")
    parts.append("blue " + _fmt(inp.get("b")) + " out of two hundred and fifty-five")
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
    return [_segline("cyan", res['c'], "percent"), _segline("magenta", res['m'], "percent"), _segline("yellow", res['y'], "percent"), _segline("black", res['k'], "percent"), _segline("hue", res['h'], "degrees"), _segline("saturation", res['s'], "percent"), _segline("value", res['v'], "percent"), _segline("hex code", res['hex'], "")]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["c"] > 50:
            over += 1
    return f"100 seeded color conversions: {over} with cyan over 50 and {100 - over} at or under it."

TABLES = {'r': [0, 100, 200, 255], 'g': [0, 50, 128, 255], 'b': [0, 20, 64, 255]}

inputs = {'r': 100, 'g': 50, 'b': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

