"""Demo program for the Pixel Density Calculator Database (pixel-density-calculator-signature).
Run: python3 demo-pixel-density-calculator-signature.py
The calculator computes from the numbers given.
"""
# pixel-density-calculator-signature record 1: What A Pixel Density Calculator Is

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
    v = inp.get("diagonal_inches")
    if not _is_num(v) or v < 1 or v > 200:
        return {"error": "The diagonal must be a number from one to two hundred inches."}
    diagonal_inches = v

    diagonal_pixels = math.sqrt(width_px * width_px + height_px * height_px)
    ppi = diagonal_pixels / diagonal_inches
    pixel_pitch_mm = 25.4 / ppi
    total_pixels = width_px * height_px

    res = {"width_px": width_px, "height_px": height_px, "diagonal_inches": diagonal_inches}
    res["diagonal_pixels"] = _r5(diagonal_pixels)
    res["ppi"] = _r5(ppi)
    res["pixel_pitch_mm"] = _r5(pixel_pitch_mm)
    res["total_pixels"] = _r5(total_pixels)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("width " + _fmt(res["width_px"]) + " pixels")
    parts.append("height " + _fmt(res["height_px"]) + " pixels")
    parts.append("diagonal " + _fmt(res["diagonal_inches"]) + " inches")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("width " + _fmt(inp.get("width_px")) + " pixels")
    parts.append("height " + _fmt(inp.get("height_px")) + " pixels")
    parts.append("diagonal " + _fmt(inp.get("diagonal_inches")) + " inches")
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
    return [_segline("diagonal", res['diagonal_pixels'], "pixels"), _segline("pixels per inch", res['ppi'], "pixels per inch"), _segline("pixel pitch", res['pixel_pitch_mm'], "millimetres"), _segline("total pixels", res['total_pixels'], "pixels")]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["diagonal_pixels"] > 2000:
            over += 1
    return f"100 seeded pixel density figures: {over} with diagonal over 2000 and {100 - over} at or under it."

TABLES = {'width_px': [0, 1920, 3840, 7680], 'height_px': [1080, 2160, 4320, 1080], 'diagonal_inches': [13.3, 24, 27, 32]}

inputs = {'width_px': 1920, 'height_px': 1080, 'diagonal_inches': 24}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

