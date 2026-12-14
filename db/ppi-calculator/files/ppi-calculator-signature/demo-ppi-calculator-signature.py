"""Demo program for the PPI Calculator Database (ppi-calculator-signature).
Run: python3 demo-ppi-calculator-signature.py
The calculator computes from the numbers given.
"""
# ppi-calculator-signature record 1: What A PPI Calculator Is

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
    v = inp.get("width_px")
    if not _is_whole(v) or v < 0 or v > 100000:
        return {"error": "The width must be a whole number from zero to one hundred thousand pixels."}
    width_px = int(v)
    v = inp.get("height_px")
    if not _is_whole(v) or v < 1 or v > 100000:
        return {"error": "The height must be a whole number from one to one hundred thousand pixels."}
    height_px = int(v)
    v = inp.get("width_inches")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The screen width must be a number from one tenth to one thousand inches."}
    width_inches = v
    v = inp.get("height_inches")
    if not _is_num(v) or v < 0.1 or v > 1000:
        return {"error": "The screen height must be a number from one tenth to one thousand inches."}
    height_inches = v

    ppi_horizontal = width_px / width_inches
    ppi_vertical = height_px / height_inches
    diagonal_ppi = math.sqrt(width_px * width_px + height_px * height_px) / math.sqrt(width_inches * width_inches + height_inches * height_inches)
    dot_pitch_mm = 0.0 if ppi_horizontal == 0 else 25.4 / ppi_horizontal

    res = {"width_px": width_px, "height_px": height_px, "width_inches": width_inches, "height_inches": height_inches}
    res["ppi_horizontal"] = _r5(ppi_horizontal)
    res["ppi_vertical"] = _r5(ppi_vertical)
    res["diagonal_ppi"] = _r5(diagonal_ppi)
    res["dot_pitch_mm"] = _r5(dot_pitch_mm)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("width " + _fmt(res["width_px"]) + " pixels")
    parts.append("height " + _fmt(res["height_px"]) + " pixels")
    parts.append("screen width " + _fmt(res["width_inches"]) + " inches")
    parts.append("screen height " + _fmt(res["height_inches"]) + " inches")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("width " + _fmt(inp.get("width_px")) + " pixels")
    parts.append("height " + _fmt(inp.get("height_px")) + " pixels")
    parts.append("screen width " + _fmt(inp.get("width_inches")) + " inches")
    parts.append("screen height " + _fmt(inp.get("height_inches")) + " inches")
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
    return [_segline("horizontal pixels per inch", res['ppi_horizontal'], "pixels per inch"), _segline("vertical pixels per inch", res['ppi_vertical'], "pixels per inch"), _segline("diagonal pixels per inch", res['diagonal_ppi'], "pixels per inch"), _segline("dot pitch", res['dot_pitch_mm'], "millimetres")]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["ppi_horizontal"] > 100:
            over += 1
    return f"100 seeded ppi figures: {over} with horizontal pixels per inch over 100 and {100 - over} at or under it."

TABLES = {'width_px': [0, 1920, 3840, 7680], 'height_px': [1080, 2160, 4320, 1080], 'width_inches': [10, 21.5, 27, 32], 'height_inches': [5.625, 12.09375, 15.1875, 18]}

inputs = {'width_px': 1920, 'height_px': 1080, 'width_inches': 21.5, 'height_inches': 12.09375}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

