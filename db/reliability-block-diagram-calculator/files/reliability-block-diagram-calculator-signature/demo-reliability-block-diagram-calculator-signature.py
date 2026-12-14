"""Demo program for the Reliability Block Diagram Calculator Database (reliability-block-diagram-calculator-signature).
Run: python3 demo-reliability-block-diagram-calculator-signature.py
The calculator computes from the numbers given.
"""
# reliability-block-diagram-calculator-signature record 1: What A Reliability Block Diagram Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    a = inp.get("rel_a")
    b = inp.get("rel_b")
    c = inp.get("rel_c")
    d = inp.get("rel_d")
    for k, val in (("reliability A", a), ("reliability B", b), ("reliability C", c), ("reliability D", d)):
        if not _is_num(val) or val < 0.01 or val > 0.999:
            return {"error": "The " + k + " must be a number from 0.01 to 0.999."}
    series = _r5(a * b * c * d)
    parallel = _r5(1 - (1 - a) * (1 - b) * (1 - c) * (1 - d))
    system = _r5((series + parallel) / 2)
    unrel = _r5(1 - series)
    return {"rel_a": a, "rel_b": b, "rel_c": c, "rel_d": d,
            "series_reliability": series, "parallel_reliability": parallel, "system_reliability": system, "unreliability": unrel}
def _inputs_phrase(inp):
    return f"holds {_fmt(inp.get('rel_a'))}, {_fmt(inp.get('rel_b'))}, {_fmt(inp.get('rel_c'))}, and {_fmt(inp.get('rel_d'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The row is the four holds multiplied, which is {_fmt(res['series_reliability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The row is the four holds multiplied, which is {_fmt(res['series_reliability'])}." , f"The side by side is one less the four falls multiplied, which is {_fmt(res['parallel_reliability'])}." , f"The whole is the row plus the side by side over two, which is {_fmt(res['system_reliability'])}." ]
def alt_line(inp, res):
    return f"Check the fall the other way: one less the row is {_fmt(res['unreliability'])}." 
def alt_agrees(inp, res):
    return abs(_r5(1 - res["series_reliability"]) - res["unreliability"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"row {_fmt(res['series_reliability'])}", f"side by side {_fmt(res['parallel_reliability'])}", f"whole {_fmt(res['system_reliability'])}", f"fall {_fmt(res['unreliability'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(10, 1000) / 1000
        b = rng.randrange(10, 1000) / 1000
        c = rng.randrange(10, 1000) / 1000
        d = rng.randrange(10, 1000) / 1000
        if a * b * c * d > 0.5:
            over += 1
    return f'100 seeded chains: {over} hold better than a half and {100 - over} hold a half or less.'

inputs = {'rel_a': 0.45, 'rel_b': 0.48, 'rel_c': 0.49, 'rel_d': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

