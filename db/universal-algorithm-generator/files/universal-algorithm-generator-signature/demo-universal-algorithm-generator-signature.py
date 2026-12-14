"""Demo program for the Universal Algorithm Generator Database (universal-algorithm-generator-signature).
Run: python3 demo-universal-algorithm-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-algorithm-generator-signature record 1: What A Universal Algorithm Generator Is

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
    stp = inp.get("steps")
    bra = inp.get("branches")
    dat = inp.get("data")
    if not _is_whole(stp) or stp < 10 or stp > 1000:
        return {"error": "The steps must be a whole number from ten to one thousand."}
    if not _is_whole(bra) or bra < 2 or bra > 20:
        return {"error": "The branches must be a whole number from two to twenty."}
    if not _is_whole(dat) or dat < 100 or dat > 100000:
        return {"error": "The data must be a whole number from one hundred to one hundred thousand."}
    ops = stp * bra
    per_step = _r5(dat / stp)
    paths = bra * bra
    eff = _r5(ops / dat * 100)
    return {"steps": stp, "branches": bra, "data": dat,
            "operations": ops, "data_per_step": per_step,
            "total_paths": paths, "efficiency_pct": eff}
def _inputs_phrase(inp):
    return f"an algorithm of {_fmt(inp.get('steps'))} steps with {_fmt(inp.get('branches'))} branches over {_fmt(inp.get('data'))} data" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The operations are {_fmt(inp.get('steps'))} times {_fmt(inp.get('branches'))}, which is {_fmt(res['operations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The operations are {_fmt(inp.get('steps'))} times {_fmt(inp.get('branches'))}, which is {_fmt(res['operations'])}." , f"The data per step are {_fmt(inp.get('data'))} over {_fmt(inp.get('steps'))}, which is {_fmt(res['data_per_step'])}." , f"The total paths are {_fmt(inp.get('branches'))} times {_fmt(inp.get('branches'))}, which is {_fmt(res['total_paths'])}." ]
def alt_line(inp, res):
    return f"Check the data the other way: the data per step times the steps are {_fmt(_r5(res['data_per_step'] * res['steps']))}, which is the data." 
def alt_agrees(inp, res):
    return abs(res["data"] - res["data_per_step"] * res["steps"]) <= 500
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"operations {_fmt(res['operations'])}", f"data per step {_fmt(res['data_per_step'])}", f"total paths {_fmt(res['total_paths'])}", f"efficiency {_fmt(res['efficiency_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"steps": rng.randrange(10, 1001), "branches": rng.randrange(2, 21), "data": rng.randrange(100, 100001)}
        res = calc_compute(inp)
        if res["operations"] > 100:
            over += 1
    return f'100 seeded universal algorithm generators: {over} over one hundred operations in total and {100 - over} at or under one hundred operations in total.'

inputs = {'steps': 100, 'branches': 4, 'data': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

