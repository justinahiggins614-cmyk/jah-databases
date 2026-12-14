"""Demo program for the Image Compression Calculator Database (image-compression-calculator-signature).
Run: python3 demo-image-compression-calculator-signature.py
The calculator computes from the numbers given.
"""
# image-compression-calculator-signature record 1: What An Image Compression Calculator Is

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
    v = inp.get("width_px")
    if not _is_whole(v) or v < 1 or v > 20000:
        return {"error": "The width must be a whole number from one to twenty thousand pixels."}
    width_px = int(v)
    v = inp.get("height_px")
    if not _is_whole(v) or v < 1 or v > 20000:
        return {"error": "The height must be a whole number from one to twenty thousand pixels."}
    height_px = int(v)
    v = inp.get("bits_per_pixel")
    if not _is_whole(v) or v < 1 or v > 48:
        return {"error": "The bits per pixel must be a whole number from one to forty-eight."}
    bits_per_pixel = int(v)
    v = inp.get("compression_ratio")
    if not _is_num(v) or v < 1 or v > 100:
        return {"error": "The compression ratio must be a number from one to one hundred."}
    compression_ratio = v

    original_size_mb = width_px * height_px * bits_per_pixel / 8.0 / 1000000.0
    compressed_size_mb = original_size_mb / compression_ratio
    saved_mb = original_size_mb - compressed_size_mb
    saved_percent = saved_mb / original_size_mb * 100.0

    res = {"width_px": width_px, "height_px": height_px, "bits_per_pixel": bits_per_pixel, "compression_ratio": compression_ratio}
    res["original_size_mb"] = _r5(original_size_mb)
    res["compressed_size_mb"] = _r5(compressed_size_mb)
    res["saved_mb"] = _r5(saved_mb)
    res["saved_percent"] = _r5(saved_percent)

    for _k, _v in res.items():
        if isinstance(_v, float) and not math.isfinite(_v):
            return {"error": "The result is too large to show."}
    return res

def _inphrase(res):
    parts = []
    parts.append("width " + _fmt(res["width_px"]) + " pixels")
    parts.append("height " + _fmt(res["height_px"]) + " pixels")
    parts.append("bits per pixel " + _fmt(res["bits_per_pixel"]) + " bits")
    parts.append("compression ratio " + _fmt(res["compression_ratio"]) + " to one")
    return ", ".join(parts)

def _inphrase_inp(inp):
    parts = []
    parts.append("width " + _fmt(inp.get("width_px")) + " pixels")
    parts.append("height " + _fmt(inp.get("height_px")) + " pixels")
    parts.append("bits per pixel " + _fmt(inp.get("bits_per_pixel")) + " bits")
    parts.append("compression ratio " + _fmt(inp.get("compression_ratio")) + " to one")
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
    return [f"original size {_fmt(res['original_size_mb'])} megabytes", f"compressed size {_fmt(res['compressed_size_mb'])} megabytes", f"space saved {_fmt(res['saved_mb'])} megabytes", f"space saved {_fmt(res['saved_percent'])} percent"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = {k: rng.choice(v) for k, v in TABLES.items()}
        r = calc_compute(d)
        if "error" not in r and r["original_size_mb"] > 10:
            over += 1
    return f"100 seeded image compression sizes: {over} with original size over 10 and {100 - over} at or under it."

TABLES = {'width_px': [100, 1000, 4000, 8000], 'height_px': [100, 1000, 3000, 6000], 'bits_per_pixel': [8, 16, 24, 32], 'compression_ratio': [1, 5, 10, 50]}

inputs = {'width_px': 4000, 'height_px': 3000, 'bits_per_pixel': 24, 'compression_ratio': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

