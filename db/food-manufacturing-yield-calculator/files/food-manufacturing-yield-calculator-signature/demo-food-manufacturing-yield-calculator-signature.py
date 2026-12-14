"""Demo program for the Food Manufacturing Yield Calculator Database (food-manufacturing-yield-calculator-signature).
Run: python3 demo-food-manufacturing-yield-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-manufacturing-yield-calculator-signature record 1: What A Food Manufacturing Yield Calculator Is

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
    inp_kg = inp.get("input_kg")
    out_kg = inp.get("output_kg")
    hours = inp.get("hours")
    workers = inp.get("workers")
    if not _is_num(inp_kg) or inp_kg < 1 or inp_kg > 1000000:
        return {"error": "The input must be a number from one to one million."}
    if not _is_num(out_kg) or out_kg < 0 or out_kg > 1000000:
        return {"error": "The output must be a number from zero to one million."}
    if not _is_num(hours) or hours < 0.1 or hours > 10000:
        return {"error": "The hours must be a number from one tenth to ten thousand."}
    if not _is_whole(workers) or workers < 1 or workers > 10000:
        return {"error": "The workers must be a whole number from one to ten thousand."}
    if out_kg > inp_kg:
        return {"error": "The output must not be more than the input."}
    yld = _r5(out_kg / inp_kg * 100)
    waste = _r5(inp_kg - out_kg)
    throughput = _r5(out_kg / hours)
    per_worker = _r5(out_kg / workers)
    return {"input_kg": inp_kg, "output_kg": out_kg, "hours": hours,
            "workers": int(workers), "yield_pct": yld, "waste_kg": waste,
            "throughput_per_hour": throughput, "per_worker_kg": per_worker}
def _inputs_phrase(inp):
    return f"a line taking in {_fmt(inp.get('input_kg'))} kilograms and turning out {_fmt(inp.get('output_kg'))} kilograms over {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The yield is {_fmt(inp.get('output_kg'))} over {_fmt(inp.get('input_kg'))} times one hundred, which is {_fmt(res['yield_pct'])} percent." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The yield is {_fmt(inp.get('output_kg'))} over {_fmt(inp.get('input_kg'))} times one hundred, which is {_fmt(res['yield_pct'])} percent." , f"The waste is {_fmt(inp.get('input_kg'))} minus {_fmt(inp.get('output_kg'))}, which is {_fmt(res['waste_kg'])} kilograms." , f"The throughput is {_fmt(inp.get('output_kg'))} over {_fmt(inp.get('hours'))}, which is {_fmt(res['throughput_per_hour'])} kilograms an hour." ]
def alt_line(inp, res):
    return f"Check the yield the other way: the yield times the input over one hundred is {_fmt(_r5(res['yield_pct'] * res['input_kg'] / 100))}, which is the output." 
def alt_agrees(inp, res):
    return abs(res["yield_pct"] * res["input_kg"] / 100 - res["output_kg"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"yield {_fmt(res['yield_pct'])}", f"waste {_fmt(res['waste_kg'])}", f"throughput per hour {_fmt(res['throughput_per_hour'])}", f"per worker {_fmt(res['per_worker_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        i = rng.randrange(1, 1000001)
        if i > 1000:
            over += 1
    return f'100 seeded lines: {over} taking in over one thousand kilograms and {100 - over} at or under it.'

inputs = {'input_kg': 1000, 'output_kg': 850, 'hours': 8, 'workers': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

