"""Demo program for the Training Dataset Calculator Database (training-dataset-calculator-signature).
Run: python3 demo-training-dataset-calculator-signature.py
The calculator computes from the numbers given.
"""
# training-dataset-calculator-signature record 1: What A Training Dataset Calculator Is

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

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def calc_compute(inp):
    examples = inp.get("examples")
    features = inp.get("features")
    bpp = inp.get("bytes_per_value")
    if not _is_num(examples) or examples < 0:
        return {"error": "The examples must be a number that is not negative."}
    if not _is_num(features) or features < 0:
        return {"error": "The features must be a number that is not negative."}
    if not _is_num(bpp) or bpp <= 0:
        return {"error": "The bytes per value must be a number larger than zero."}
    values = examples * features
    total_bytes = values * bpp
    return {"examples": examples, "features": features, "bytes_per_value": bpp,
            "total_values": _r5(values), "total_bytes": _r5(total_bytes),
            "total_mb": _r5(total_bytes / 1048576.0),
            "total_gb": _r5(total_bytes / 1073741824.0)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('examples'))} examples with {_fmt(inp.get('features'))} features each "
            f"at {_fmt(inp.get('bytes_per_value'))} bytes per value")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('examples'))} examples times {_fmt(inp.get('features'))} features times "
            f"{_fmt(inp.get('bytes_per_value'))} bytes is {_fmt(res['total_bytes'])} bytes.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    e = inp.get("examples")
    f = inp.get("features")
    b = inp.get("bytes_per_value")
    return [f"The values are {_fmt(e)} times {_fmt(f)}, which is {_fmt(res['total_values'])} values.",
            f"The bytes are {_fmt(res['total_values'])} times {_fmt(b)}, which is {_fmt(res['total_bytes'])} bytes.",
            f"The megabytes are {_fmt(res['total_bytes'])} over one million forty-eight thousand five hundred seventy-six, which is {_fmt(res['total_mb'])} megabytes.",
            f"The gigabytes are {_fmt(res['total_bytes'])} over one billion seventy-three million seven hundred forty-one thousand eight hundred twenty-four, which is {_fmt(res['total_gb'])} gigabytes."]

def alt_line(inp, res):
    return (f"Work it the other way: the megabytes are {_fmt(res['total_bytes'])} bytes over one million "
            f"forty-eight thousand five hundred seventy-six, which is {_fmt(res['total_mb'])} megabytes, the same size.")

def alt_agrees(inp, res):
    return abs(_r5(res["total_bytes"] / 1048576.0) - res["total_mb"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total values {_fmt(res['total_values'])}",
            f"total bytes {_fmt(res['total_bytes'])}",
            f"total {_fmt(res['total_mb'])} megabytes",
            f"total {_fmt(res['total_gb'])} gigabytes"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = 100 + rng.randrange(0, 99901)
        f = 2 + rng.randrange(0, 1023)
        b = rng.choice([1, 2, 4, 8])
        if e * f * b / 1048576.0 > 10:
            over += 1
    return f"100 seeded training datasets: {over} larger than 10 megabytes and {100 - over} at or under it."

inputs = {'examples': 10000, 'features': 784, 'bytes_per_value': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

