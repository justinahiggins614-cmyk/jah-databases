"""Demo program for the Compositional Data Analysis Calculator Database (compositional-data-analysis-calculator-signature).
Run: python3 demo-compositional-data-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# compositional-data-analysis-calculator-signature record 1: What A Compositional Data Analysis Calculator Is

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
    part_a = inp.get("part_a")
    part_b = inp.get("part_b")
    part_c = inp.get("part_c")
    if not _is_num(part_a) or part_a < 0.1 or part_a > 100:
        return {"error": "The first part must be a number in its working range."}
    if not _is_num(part_b) or part_b < 0.1 or part_b > 100:
        return {"error": "The second part must be a number in its working range."}
    if not _is_num(part_c) or part_c < 0.1 or part_c > 100:
        return {"error": "The third part must be a number in its working range."}
    total = _r5(part_a + part_b + part_c)
    share_a = _r5(part_a / total)
    share_b = _r5(part_b / total)
    geometric_mean = _r5(pow(part_a * part_b * part_c, 1 / 3))
    return {"part_a": part_a, "part_b": part_b, "part_c": part_c, "total": total, "share_a": share_a, "share_b": share_b, "geometric_mean": geometric_mean}
def _inputs_phrase(inp):
    return f"a compositional data analysis of {_fmt(inp.get('part_a'))} units, {_fmt(inp.get('part_b'))} units and {_fmt(inp.get('part_c'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The geometric mean from these inputs is {_fmt(res['geometric_mean'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('part_a'))} plus {_fmt(inp.get('part_b'))} plus {_fmt(inp.get('part_c'))}, which is {_fmt(res['total'])}." , f"The first share is {_fmt(inp.get('part_a'))} over {_fmt(res['total'])}, which is {_fmt(res['share_a'])}." , f"The second share is {_fmt(inp.get('part_b'))} over {_fmt(res['total'])}, which is {_fmt(res['share_b'])}." ]
def alt_line(inp, res):
    return f"Check the geometric mean the other way: {_fmt(_r5(pow(res['part_a'] * res['part_b'] * res['part_c'], 1 / 3)))} from the rounded measures, which is the geometric mean." 
def alt_agrees(inp, res):
    return abs(res["geometric_mean"] - _r5(pow(res['part_a'] * res['part_b'] * res['part_c'], 1 / 3))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total {_fmt(res['total'])}", f"first share {_fmt(res['share_a'])}", f"second share {_fmt(res['share_b'])}", f"geometric mean {_fmt(res['geometric_mean'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 10001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"part_a": v0, "part_b": v1, "part_c": v2})
        if 'total' in r and r['total'] > 50:
            over += 1
    return f'100 seeded compositional data analysis calculators: {over} with a total over fifty and {100 - over} at or under it.'

inputs = {'part_a': 20, 'part_b': 30, 'part_c': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

