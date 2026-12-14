"""Demo program for the Food Microbiology Calculator Database (food-microbiology-calculator-signature).
Run: python3 demo-food-microbiology-calculator-signature.py
The calculator computes from the numbers given.
"""
# food-microbiology-calculator-signature record 1: What A Food Microbiology Calculator Is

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
    initial = inp.get("initial_cfu")
    doubling = inp.get("doubling_min")
    hours = inp.get("hours")
    if not _is_whole(initial) or initial < 1 or initial > 1000000:
        return {"error": "The starting count must be a whole number from one to one million."}
    if not _is_whole(doubling) or doubling < 20 or doubling > 600:
        return {"error": "The doubling time must be a whole number from twenty to six hundred."}
    if not _is_num(hours) or hours < 0 or hours > 12:
        return {"error": "The hours must be a number from zero to twelve."}
    gen = _r5(hours * 60 / doubling)
    final = _r5(initial * (2 ** gen))
    log10 = _r5(math.log10(final))
    factor = _r5(2 ** gen)
    return {"initial_cfu": int(initial), "doubling_min": int(doubling), "hours": hours,
            "generations": gen, "final_cfu": final,
            "log10_final": log10, "growth_factor": factor}
def _inputs_phrase(inp):
    return f"{_fmt(inp.get('initial_cfu'))} germs doubling every {_fmt(inp.get('doubling_min'))} minutes for {_fmt(inp.get('hours'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The final count is the start times two to the power of the generations, which is {_fmt(res['final_cfu'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The generations are {_fmt(inp.get('hours'))} times sixty over {_fmt(inp.get('doubling_min'))}, which is {_fmt(res['generations'])}." , f"The final count is {_fmt(inp.get('initial_cfu'))} times two to the power of {_fmt(res['generations'])}, which is {_fmt(res['final_cfu'])}." , f"The growth factor is two to the power of {_fmt(res['generations'])}, which is {_fmt(res['growth_factor'])}." ]
def alt_line(inp, res):
    return f"Check the log the other way: the log of the final count is {_fmt(_r5(math.log10(res['final_cfu'])))}." 
def alt_agrees(inp, res):
    return abs(res["log10_final"] - math.log10(res["final_cfu"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"generations {_fmt(res['generations'])}", f"final count {_fmt(res['final_cfu'])}", f"log of final count {_fmt(res['log10_final'])}", f"growth factor {_fmt(res['growth_factor'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n0 = rng.randrange(1, 1000001)
        d = rng.randrange(20, 601)
        h = rng.randrange(0, 121) / 10
        if n0 * (2 ** (h * 60 / d)) > 1000000:
            over += 1
    return f'100 seeded cultures: {over} with a final count over one million and {100 - over} at or under it.'

inputs = {'initial_cfu': 1000, 'doubling_min': 40, 'hours': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

