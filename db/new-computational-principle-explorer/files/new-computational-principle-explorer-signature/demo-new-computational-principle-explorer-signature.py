"""Demo program for the New Computational Principle Explorer Database (new-computational-principle-explorer-signature).
Run: python3 demo-new-computational-principle-explorer-signature.py
The calculator computes from the numbers given.
"""
# new-computational-principle-explorer-signature record 1: What A New Computational Principle Explorer Is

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
    pri = inp.get("principles")
    gat = inp.get("gates")
    ops = inp.get("operations")
    if not _is_whole(pri) or pri < 5 or pri > 100:
        return {"error": "The principles must be a whole number from five to one hundred."}
    if not _is_whole(gat) or gat < 10 or gat > 1000:
        return {"error": "The gates must be a whole number from ten to one thousand."}
    if not _is_whole(ops) or ops < 100 or ops > 10000:
        return {"error": "The operations must be a whole number from one hundred to ten thousand."}
    per_gate = _r5(ops / gat)
    per_principle = _r5(gat / pri)
    total = pri * gat
    eff = _r5(ops / total * 100)
    return {"principles": pri, "gates": gat, "operations": ops,
            "operations_per_gate": per_gate, "gates_per_principle": per_principle,
            "total_paths": total, "efficiency_pct": eff}
def _inputs_phrase(inp):
    return f"an exploration of {_fmt(inp.get('principles'))} principles with {_fmt(inp.get('gates'))} gates and {_fmt(inp.get('operations'))} operations" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations per gate are {_fmt(inp.get('operations'))} over {_fmt(inp.get('gates'))}, which is {_fmt(res['operations_per_gate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations per gate are {_fmt(inp.get('operations'))} over {_fmt(inp.get('gates'))}, which is {_fmt(res['operations_per_gate'])}." , f"The gates per principle are {_fmt(inp.get('gates'))} over {_fmt(inp.get('principles'))}, which is {_fmt(res['gates_per_principle'])}." , f"The total paths are {_fmt(inp.get('principles'))} times {_fmt(inp.get('gates'))}, which is {_fmt(res['total_paths'])}." ]
def alt_line(inp, res):
    return f"Check the operations the other way: the operations per gate times the gates are {_fmt(_r5(res['operations_per_gate'] * res['gates']))}, which is the operations." 
def alt_agrees(inp, res):
    return abs(res["operations"] - res["operations_per_gate"] * res["gates"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations per gate {_fmt(res['operations_per_gate'])}", f"gates per principle {_fmt(res['gates_per_principle'])}", f"total paths {_fmt(res['total_paths'])}", f"efficiency {_fmt(res['efficiency_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"principles": rng.randrange(5, 101), "gates": rng.randrange(10, 1001), "operations": rng.randrange(100, 10001)}
        res = calc_compute(inp)
        if res["total_paths"] > 1000:
            over += 1
    return f'100 seeded new computational principle explorers: {over} over one thousand paths in total and {100 - over} at or under one thousand paths in total.'

inputs = {'principles': 10, 'gates': 100, 'operations': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

