"""Demo program for the Stochastic Computing Calculator Database (stochastic-computing-calculator-signature).
Run: python3 demo-stochastic-computing-calculator-signature.py
The calculator computes from the numbers given.
"""
# stochastic-computing-calculator-signature record 1: What A Stochastic Computing Calculator Is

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
    l = inp.get("length")
    p = inp.get("probability")
    s = inp.get("streams")
    if not _is_whole(l) or l < 1 or l > 100000:
        return {"error": "The length must be a whole number from one to one hundred thousand."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The probability must be a number more than zero and less than one."}
    if not _is_whole(s) or s < 1 or s > 1000:
        return {"error": "The streams must be a whole number from one to one thousand."}
    l = int(l)
    p = float(p)
    s = int(s)
    var = _r5(l * p * (1 - p))
    return {"length": l, "probability": p, "streams": s,
            "expected_ones": _r5(l * p),
            "variance": var,
            "error_rate": _r5(math.sqrt(var) / l),
            "total_bits": l * s}

def _inputs_phrase(inp):
    return (f"length {_fmt(inp.get('length'))} with probability {_fmt(inp.get('probability'))} "
            f"over {_fmt(inp.get('streams'))} streams")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The expected ones are {_fmt(inp.get('length'))} times "
            f"{_fmt(inp.get('probability'))}, which is {_fmt(res['expected_ones'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The expected ones are {_fmt(inp.get('length'))} times {_fmt(inp.get('probability'))}, which is {_fmt(res['expected_ones'])}.",
            f"The variance is {_fmt(inp.get('length'))} times {_fmt(inp.get('probability'))} times one minus {_fmt(inp.get('probability'))}, which is {_fmt(res['variance'])}.",
            f"The total bits are {_fmt(inp.get('length'))} times {_fmt(inp.get('streams'))}, which is {_fmt(res['total_bits'])}."]

def alt_line(inp, res):
    return (f"Divide back: the total bits over the streams are "
            f"{_fmt(res['total_bits'])} over {_fmt(inp.get('streams'))}, which is "
            f"{_fmt(res['total_bits'] // int(inp.get('streams')))}, the length.")

def alt_agrees(inp, res):
    return res["total_bits"] // int(inp.get("streams")) == int(inp.get("length"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"expected ones {_fmt(res['expected_ones'])}",
            f"variance {_fmt(res['variance'])}",
            f"error rate {_fmt(res['error_rate'])}",
            f"total bits {_fmt(res['total_bits'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        l = rng.randrange(1, 10001)
        p = rng.randrange(1, 100) / 100.0
        if l * p > 1000:
            over += 1
    return f"100 seeded stochastic runs: {over} with expected ones over a thousand and {100 - over} at or under it."

inputs = {'length': 1000, 'probability': 0.4, 'streams': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

