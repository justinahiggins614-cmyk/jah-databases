"""Demo program for the Calculator Simulation Lab Database (calculator-simulation-lab-signature).
Run: python3 demo-calculator-simulation-lab-signature.py
The calculator computes from the numbers given.
"""
# calculator-simulation-lab-signature record 1: What A Calculator Simulation Lab Is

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
    runs = inp.get("runs")
    scenarios = inp.get("scenarios")
    minutes = inp.get("minutes")
    steps = inp.get("steps")
    if not _is_whole(inp.get("runs")) or inp.get("runs") < 1 or inp.get("runs") > 1000:
        return {"error": "The run count must be a whole number from one to one thousand."}
    if not _is_whole(inp.get("scenarios")) or inp.get("scenarios") < 1 or inp.get("scenarios") > 500:
        return {"error": "The scenario count must be a whole number from one to five hundred."}
    if not _is_whole(inp.get("minutes")) or inp.get("minutes") < 1 or inp.get("minutes") > 10080:
        return {"error": "The minute count must be a whole number from one to ten thousand and eighty."}
    if not _is_whole(inp.get("steps")) or inp.get("steps") < 1 or inp.get("steps") > 100000:
        return {"error": "The step count must be a whole number from one to one hundred thousand."}
    total = _r5(runs * scenarios)
    per_c = _r5(total / minutes)
    per_d = _r5(total / steps)
    combined = _r5(minutes * steps)
    return {"runs": runs, "scenarios": scenarios, "minutes": minutes, "steps": steps, "total": total, "per_c": per_c, "per_d": per_d, "combined": combined}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('runs'))}, {_fmt(inp.get('scenarios'))}, {_fmt(inp.get('minutes'))}, and {_fmt(inp.get('steps'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The run scenarios per minute is {_fmt(res['per_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total is {_fmt(inp.get('runs'))} times {_fmt(inp.get('scenarios'))}, which is {_fmt(res['total'])}." , f"The run scenarios per minute is the total over {_fmt(inp.get('minutes'))}, which is {_fmt(res['per_c'])}." , f"The run scenarios per step is the total over {_fmt(inp.get('steps'))}, which is {_fmt(res['per_d'])}." ]
def alt_line(inp, res):
    return f"Check the run scenarios per minute the other way: the total over {_fmt(inp.get('minutes'))} is {_fmt(_r5(res['total'] / inp.get('minutes')))}, which is the run scenarios per minute." 
def alt_agrees(inp, res):
    return abs(res["per_c"] - res["total"] / res["minutes"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"run scenarios {_fmt(res['total'])}", f"run scenarios per minute {_fmt(res['per_c'])}", f"run scenarios per step {_fmt(res['per_d'])}", f"step minutes {_fmt(res['combined'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"runs": rng.randrange(1, 1001), "scenarios": rng.randrange(1, 501), "minutes": rng.randrange(1, 10081), "steps": rng.randrange(1, 100001)}
        res = calc_compute(inp)
        if res["total"] > 1000:
            over += 1
    return f'100 seeded calculator simulation labs: {over} over one thousand in total and {100 - over} at or under one thousand in total.'

inputs = {'runs': 10, 'scenarios': 4, 'minutes': 8, 'steps': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

