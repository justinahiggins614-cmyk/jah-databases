"""Demo program for the Bioengineering Modeling Calculator Database (bioengineering-modeling-calculator-signature).
Run: python3 demo-bioengineering-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# bioengineering-modeling-calculator-signature record 1: What A Bioengineering Modeling Calculator Is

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
    c = inp.get("cells")
    r = inp.get("rate")
    d = inp.get("days")
    v = inp.get("volume")
    if not _is_whole(c) or c < 1 or c > 100000:
        return {"error": "The cells must be a whole number from one to one hundred thousand."}
    if not _is_num(r) or r <= 0 or r > 2:
        return {"error": "The growth rate must be a number greater than zero and no more than two."}
    if not _is_num(d) or d <= 0 or d > 10:
        return {"error": "The days must be a number greater than zero and no more than ten."}
    if not _is_num(v) or v <= 0 or v > 100:
        return {"error": "The volume must be a number greater than zero and no more than one hundred."}
    pop = _r5(c * math.exp(r * d))
    dbl = _r5(r * d / math.log(2))
    dens = _r5(pop / v)
    fac = _r5(math.exp(r * d))
    return {"cells": int(c), "rate": r, "days": d, "volume": v,
            "population": pop, "doublings": dbl,
            "density": dens, "growth_factor": fac}
def _inputs_phrase(inp):
    return f"a culture of {_fmt(inp.get('cells'))} cells growing at {_fmt(inp.get('rate'))} for {_fmt(inp.get('days'))} days in a volume of {_fmt(inp.get('volume'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The population is {_fmt(inp.get('cells'))} times e to the {_fmt(inp.get('rate'))} times {_fmt(inp.get('days'))}, which is {_fmt(res['population'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The population is {_fmt(inp.get('cells'))} times e to the {_fmt(inp.get('rate'))} times {_fmt(inp.get('days'))}, which is {_fmt(res['population'])}." , f"The doublings are {_fmt(inp.get('rate'))} times {_fmt(inp.get('days'))} over the log of two, which is {_fmt(res['doublings'])}." , f"The density is {_fmt(res['population'])} over {_fmt(inp.get('volume'))}, which is {_fmt(res['density'])}." ]
def alt_line(inp, res):
    return f"Check the growth factor the other way: e to the rate times the days is {_fmt(_r5(math.exp(res['rate'] * res['days'])))}, which is the growth factor." 
def alt_agrees(inp, res):
    return abs(res["growth_factor"] - math.exp(res["rate"] * res["days"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"population {_fmt(res['population'])}", f"doublings {_fmt(res['doublings'])}", f"density {_fmt(res['density'])}", f"growth factor {_fmt(res['growth_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(1, 201) / 100
        d = rng.randrange(1, 11)
        if math.exp(r * d) > 10:
            over += 1
    return f'100 seeded cultures: {over} with a growth factor over ten and {100 - over} at or under it.'

inputs = {'cells': 1000, 'rate': 0.5, 'days': 4, 'volume': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

