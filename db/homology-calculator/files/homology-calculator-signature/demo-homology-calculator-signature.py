"""Demo program for the Homology Calculator Database (homology-calculator-signature).
Run: python3 demo-homology-calculator-signature.py
The calculator computes from the numbers given.
"""
# homology-calculator-signature record 1: What A Homology Calculator Is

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
    cycles = inp.get('cycles')
    if not _is_whole(cycles) or cycles < 0 or cycles > 100:
        return {"error": 'The cycles must be a whole number from zero to one hundred.'}
    boundaries = inp.get('boundaries')
    if not _is_whole(boundaries) or boundaries < 0 or boundaries > 100:
        return {"error": 'The boundaries must be a whole number from zero to one hundred.'}
    simplices = inp.get('simplices')
    if not _is_whole(simplices) or simplices < 1 or simplices > 1000:
        return {"error": 'The simplices must be a whole number from one to one thousand.'}
    betti = max(0, cycles - boundaries)
    euler = simplices - cycles + boundaries
    share = _r5(boundaries / simplices * 100)
    per = _r5(cycles / simplices)
    return {"cycles": int(cycles), "boundaries": int(boundaries),
            "simplices": int(simplices), "betti_number": betti,
            "euler_sum": euler, "boundary_share_pct": share,
            "cycles_per_simplex": per}
def _inputs_phrase(inp):
    return f"a homology of {_fmt(inp.get('cycles'))} cycles, {_fmt(inp.get('boundaries'))} boundaries, and {_fmt(inp.get('simplices'))} simplices" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The betti number is {_fmt(inp.get('cycles'))} minus {_fmt(inp.get('boundaries'))}, floored at zero, which is {_fmt(res['betti_number'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The betti number is {_fmt(inp.get('cycles'))} minus {_fmt(inp.get('boundaries'))}, floored at zero, which is {_fmt(res['betti_number'])}." , f"The euler sum is {_fmt(inp.get('simplices'))} minus {_fmt(inp.get('cycles'))} plus {_fmt(inp.get('boundaries'))}, which is {_fmt(res['euler_sum'])}." , f"The boundary share is {_fmt(inp.get('boundaries'))} over {_fmt(inp.get('simplices'))} times one hundred, which is {_fmt(res['boundary_share_pct'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the euler sum plus the cycles minus the boundaries is {_fmt(_r5(res['euler_sum'] + inp.get('cycles') - inp.get('boundaries')))}, which is the simplices." 
def alt_agrees(inp, res):
    return abs((res["euler_sum"] + inp.get("cycles") - inp.get("boundaries")) - res["simplices"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"betti number {_fmt(res['betti_number'])}", f"euler sum {_fmt(res['euler_sum'])}", f"boundary share {_fmt(res['boundary_share_pct'])}", f"cycles per simplex {_fmt(res['cycles_per_simplex'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        cycles = rng.randrange(0, 101)
        boundaries = rng.randrange(0, 101)
        simplices = rng.randrange(1, 1001)
        r = calc_compute(dict(cycles=cycles, boundaries=boundaries, simplices=simplices))
        if r.get('betti_number', 0) > 6:
            over += 1
    return f'100 seeded homology Calculators: {over} with a betti number over {_fmt(6)} and {100 - over} at or under it.'

inputs = {'cycles': 8, 'boundaries': 2, 'simplices': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

