"""Demo program for the Analog Computing Calculator Database (analog-computing-calculator-signature).
Run: python3 demo-analog-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# analog-computing-calculator-signature record 1: What An Analog Computing Calculator Is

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
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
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

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    s = inp.get("samples")
    b = inp.get("bits")
    v = inp.get("voltage")
    if not _is_whole(s) or s < 1 or s > 100000:
        return {"error": "The samples must be a whole number from one to one hundred thousand."}
    if not _is_whole(b) or b < 1 or b > 16:
        return {"error": "The bits must be a whole number from one to sixteen."}
    if not _is_num(v) or v <= 0 or v > 10:
        return {"error": "The voltage must be a number more than zero and no more than ten."}
    s = int(s)
    b = int(b)
    v = float(v)
    levels = 2 ** b
    return {"samples": s, "bits": b, "voltage": v,
            "levels": levels,
            "step_voltage": _r5(v / levels),
            "dynamic_range_db": _r5(20 * math.log10(levels)),
            "total_values": s * levels}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('samples'))} samples with {_fmt(inp.get('bits'))} bits "
            f"at voltage {_fmt(inp.get('voltage'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The levels are two to the power of {_fmt(inp.get('bits'))}, "
            f"which is {_fmt(res['levels'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The levels are two to the power of {_fmt(inp.get('bits'))}, which is {_fmt(res['levels'])}.",
            f"The step voltage is {_fmt(inp.get('voltage'))} over {_fmt(res['levels'])}, which is {_fmt(res['step_voltage'])}.",
            f"The total values are {_fmt(inp.get('samples'))} times {_fmt(res['levels'])}, which is {_fmt(res['total_values'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total values over the samples are "
            f"{_fmt(res['total_values'])} over {_fmt(inp.get('samples'))}, which is "
            f"{_fmt(res['total_values'] // int(inp.get('samples')))}, the levels.")

def alt_agrees(inp, res):
    return res["total_values"] // int(inp.get("samples")) == res["levels"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"levels {_fmt(res['levels'])}",
            f"step voltage {_fmt(res['step_voltage'])}",
            f"dynamic range {_fmt(res['dynamic_range_db'])}",
            f"total values {_fmt(res['total_values'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(1, 10001)
        b = rng.randrange(1, 17)
        if s * (2 ** b) > 1000000:
            over += 1
    return f"100 seeded analog runs: {over} with total values over a million and {100 - over} at or under it."

inputs = {'samples': 100, 'bits': 8, 'voltage': 5.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

