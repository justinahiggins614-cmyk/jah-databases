"""Demo program for the Biological Process Optimization Engine Database (biological-process-optimization-engine-signature).
Run: python3 demo-biological-process-optimization-engine-signature.py
The calculator computes from the numbers given.
"""
# biological-process-optimization-engine-signature record 1: What A Biological Process Optimization Engine Is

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
    batches = inp.get("batches")
    yield_units = inp.get("yield_units")
    inputs = inp.get("inputs")
    hours = inp.get("hours")
    if not _is_whole(batches) or batches < 2 or batches > 1000:
        return {"error": "The batch count must be a whole number from two to one thousand."}
    if not _is_whole(yield_units) or yield_units < 2 or yield_units > 100000:
        return {"error": "The yield must be a whole number from two to one hundred thousand."}
    if not _is_whole(inputs) or inputs < 2 or inputs > 100000:
        return {"error": "The input count must be a whole number from two to one hundred thousand."}
    if not _is_whole(hours) or hours < 2 or hours > 1000:
        return {"error": "The hour count must be a whole number from two to one thousand."}
    yield_per_batch = _r5(inp.get("yield_units") / inp.get("batches") if inp.get("batches") > 0 else 0)
    inputs_per_batch = _r5(inp.get("inputs") / inp.get("batches") if inp.get("batches") > 0 else 0)
    yield_per_hour = _r5(inp.get("yield_units") / inp.get("hours") if inp.get("hours") > 0 else 0)
    total_units = _r5(inp.get("yield_units") + inp.get("inputs"))
    return {"batches": batches, "yield_units": yield_units, "inputs": inputs, "hours": hours, "yield_per_batch": yield_per_batch, "inputs_per_batch": inputs_per_batch, "yield_per_hour": yield_per_hour, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('batches'))}, {_fmt(inp.get('yield_units'))}, {_fmt(inp.get('inputs'))}, and {_fmt(inp.get('hours'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The yield per batch is {_fmt(res['yield_per_batch'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The yield per batch is the yield over the batches, which is {_fmt(res['yield_per_batch'])}." , f"The inputs per batch are the inputs over the batches, which is {_fmt(res['inputs_per_batch'])}." , f"The yield per hour is the yield over the hours, which is {_fmt(res['yield_per_hour'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the yield per batch times the batches gives {_fmt(_r5(res['yield_per_batch'] * (inp.get('batches'))))} which is the yield." 
def alt_agrees(inp, res):
    return abs(_r5(res['yield_per_batch'] * (inp.get('batches'))) - (inp.get('yield_units'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"yield per batch {_fmt(res['yield_per_batch'])}", f"inputs per batch {_fmt(res['inputs_per_batch'])}", f"yield per hour {_fmt(res['yield_per_hour'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'batches': rng.randrange(2, 1001), 'yield_units': rng.randrange(2, 100001), 'inputs': rng.randrange(2, 100001), 'hours': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["yield_per_batch"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a yield per batch above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'batches': 20, 'yield_units': 1000, 'inputs': 400, 'hours': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

