"""Demo program for the Audit Materiality Calculator Database (audit-materiality-calculator-signature).
Run: python3 demo-audit-materiality-calculator-signature.py
The calculator computes from the numbers given.
"""
# audit-materiality-calculator-signature record 1: What An Audit Materiality Calculator Is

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
    base_amount = inp.get("base_amount")
    if not _is_num(base_amount) or base_amount < 1 or base_amount > 100000000:
        return {"error": "The base amount must be a number from one to one hundred million."}
    materiality_pct = inp.get("materiality_pct")
    if not _is_num(materiality_pct) or materiality_pct < 0.1 or materiality_pct > 10:
        return {"error": "The materiality in percent must be a number from one tenth to ten."}
    performance_pct = inp.get("performance_pct")
    if not _is_num(performance_pct) or performance_pct < 0.1 or performance_pct > 100:
        return {"error": "The performance in percent must be a number from one tenth to one hundred."}
    materiality = _r5(base_amount * materiality_pct / 100)
    performance_materiality = _r5(materiality * performance_pct / 100)
    trivial_threshold = _r5(materiality * 5 / 100)
    materiality_ratio = _r5(materiality / base_amount * 100)
    return {"base_amount": base_amount, "materiality_pct": materiality_pct, "performance_pct": performance_pct, "materiality": materiality, "performance_materiality": performance_materiality, "trivial_threshold": trivial_threshold, "materiality_ratio": materiality_ratio}
def _inputs_phrase(inp):
    return f"an audit with a base amount of {_fmt(inp.get('base_amount'))}, a materiality of {_fmt(inp.get('materiality_pct'))} percent and a performance level of {_fmt(inp.get('performance_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The materiality is {_fmt(inp.get('base_amount'))} times {_fmt(inp.get('materiality_pct'))} over one hundred, which is {_fmt(res['materiality'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The materiality is {_fmt(inp.get('base_amount'))} times {_fmt(inp.get('materiality_pct'))} over one hundred, which is {_fmt(res['materiality'])}." , f"The performance materiality is {_fmt(res['materiality'])} times {_fmt(inp.get('performance_pct'))} over one hundred, which is {_fmt(res['performance_materiality'])}." , f"The trivial threshold is {_fmt(res['materiality'])} times five over one hundred, which is {_fmt(res['trivial_threshold'])}." ]
def alt_line(inp, res):
    return f"Check the materiality the other way: the trivial threshold times twenty is {_fmt(_r5(res['trivial_threshold'] * 20))}, which is the materiality." 
def alt_agrees(inp, res):
    return abs(res["materiality"] - _r5(res["trivial_threshold"] * 20)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"materiality {_fmt(res['materiality'])}", f"performance materiality {_fmt(res['performance_materiality'])}", f"trivial threshold {_fmt(res['trivial_threshold'])}", f"materiality ratio {_fmt(res['materiality_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'base_amount': 1000000, 'materiality_pct': 5, 'performance_pct': 40}
        inp2['base_amount'] = rng.randrange(100, 10000000000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['materiality'] > 50000.0:
            over += 1
    return f'100 seeded audit materiality calculators: {over} above the textbook materiality and {100 - over} at or under it.'

inputs = {'base_amount': 1000000, 'materiality_pct': 5, 'performance_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

