"""Demo program for the Epigenetics Calculator Database (epigenetics-calculator-signature).
Run: python3 demo-epigenetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# epigenetics-calculator-signature record 1: What An Epigenetics Calculator Is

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
    m = inp.get("methylated")
    u = inp.get("unmethylated")
    if not _is_whole(m) or m < 0 or m > 10000:
        return {"error": "Each count must be a whole number from zero to ten thousand."}
    if not _is_whole(u) or u < 0 or u > 10000:
        return {"error": "Each count must be a whole number from zero to ten thousand."}
    m, u = int(m), int(u)
    total = m + u
    if total == 0:
        return {"error": "The two counts must add to more than zero."}
    return {"methylated": m, "unmethylated": u, "total": total,
            "methylation_fraction": _r5(m / total),
            "beta": _r5(m / (total + 100))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('methylated'))} methylated and {_fmt(inp.get('unmethylated'))} unmethylated")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The methylation fraction is {_fmt(inp.get('methylated'))} over "
            f"{_fmt(res['total'])}, which is {_fmt(res['methylation_fraction'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('methylated'))} plus {_fmt(inp.get('unmethylated'))}, which is {_fmt(res['total'])}.",
            f"The methylation fraction is {_fmt(inp.get('methylated'))} over {_fmt(res['total'])}, which is {_fmt(res['methylation_fraction'])}.",
            f"The beta value is {_fmt(inp.get('methylated'))} over {_fmt(res['total'])} plus one hundred, which is {_fmt(res['beta'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the methylation fraction times the total is "
            f"{_fmt(res['methylation_fraction'])} times {_fmt(res['total'])}, which is "
            f"{_fmt(_r5(res['methylation_fraction'] * res['total']))}, the methylated count.")

def alt_agrees(inp, res):
    return _r5(res["methylation_fraction"] * res["total"]) == inp.get("methylated")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total {_fmt(res['total'])}",
            f"methylation fraction {_fmt(res['methylation_fraction'])}",
            f"beta value {_fmt(res['beta'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(10, 100)
        u = rng.randrange(10, 100)
        if m / (m + u) > 0.5:
            over += 1
    return f"100 seeded sites: {over} with a methylation fraction above one half and {100 - over} at or under it."

inputs = {'methylated': 80, 'unmethylated': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

