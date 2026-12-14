"""Demo program for the Architectural Scale Calculator Database (architectural-scale-calculator-signature).
Run: python3 demo-architectural-scale-calculator-signature.py
The calculator computes from the numbers given.
"""
# architectural-scale-calculator-signature record 1: What An Architectural Scale Calculator Is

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


def calc_compute(inp):
    v = inp.get("drawing_length_cm")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The drawing length must be a number zero or larger."}
    drawing_length_cm = v
    v = inp.get("drawing_width_cm")
    if not _is_num(v) or v < 0 or v > 100000:
        return {"error": "The drawing width must be a number zero or larger."}
    drawing_width_cm = v
    v = inp.get("scale_denominator")
    if not _is_num(v) or v < 0.01 or v > 10000:
        return {"error": "The scale must be a number from one hundredth to ten thousand."}
    scale_denominator = v

    real_length_m = drawing_length_cm * scale_denominator / 100.0
    real_width_m = drawing_width_cm * scale_denominator / 100.0
    real_area_m2 = real_length_m * real_width_m
    drawing_area_cm2 = drawing_length_cm * drawing_width_cm

    res = {"drawing_length_cm": drawing_length_cm, "drawing_width_cm": drawing_width_cm, "scale_denominator": scale_denominator}
    res["real_length_m"] = _r5(real_length_m)
    res["real_width_m"] = _r5(real_width_m)
    res["real_area_m2"] = _r5(real_area_m2)
    res["drawing_area_cm2"] = _r5(drawing_area_cm2)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("drawing length " + _fmt(res["drawing_length_cm"]) + " centimetres")
    parts.append("drawing width " + _fmt(res["drawing_width_cm"]) + " centimetres")
    parts.append("scale " + _fmt(res["scale_denominator"]) + " to one")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("drawing length " + _fmt(inp.get("drawing_length_cm")) + " centimetres")
    parts.append("drawing width " + _fmt(inp.get("drawing_width_cm")) + " centimetres")
    parts.append("scale " + _fmt(inp.get("scale_denominator")) + " to one")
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
    return [f"real length {_fmt(res['real_length_m'])} metres", f"real width {_fmt(res['real_width_m'])} metres", f"real area {_fmt(res['real_area_m2'])} square metres", f"drawing area {_fmt(res['drawing_area_cm2'])} square centimetres"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["real_length_m"] > 25:
            over += 1
    return f"100 seeded architectural scales: {over} with real length over 25 and {100 - over} at or under it."

TABLES = {'drawing_length_cm': [0, 10, 20, 50], 'drawing_width_cm': [0, 10, 20], 'scale_denominator': [1, 10, 50, 100]}

inputs = {'drawing_length_cm': 20, 'drawing_width_cm': 10, 'scale_denominator': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

