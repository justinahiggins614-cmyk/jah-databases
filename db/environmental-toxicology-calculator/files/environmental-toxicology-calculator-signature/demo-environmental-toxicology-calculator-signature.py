"""Demo program for the Environmental Toxicology Calculator Database (environmental-toxicology-calculator-signature).
Run: python3 demo-environmental-toxicology-calculator-signature.py
The calculator computes from the numbers given.
"""
# environmental-toxicology-calculator-signature record 1: What An Environmental Toxicology Calculator Is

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
    cc = inp.get("conc")
    dy = inp.get("days")
    wt = inp.get("weight")
    sf = inp.get("safety")
    if not _is_num(cc) or cc < 0 or cc > 1000:
        return {"error": "The concentration must be a number from zero to one thousand."}
    if not _is_num(dy) or dy < 0 or dy > 365:
        return {"error": "The exposure days must be a number from zero to three hundred and sixty-five."}
    if not _is_num(wt) or wt < 0 or wt > 200:
        return {"error": "The body weight must be a number from zero to two hundred."}
    if not _is_num(sf) or sf < 0 or sf > 1000:
        return {"error": "The safety level must be a number from zero to one thousand."}
    if wt == 0:
        return {"conc": cc, "days": dy, "weight": wt, "safety": sf,
                "dose": 0, "hq": 0, "margin": 0}
    dose = _r5(cc * 2 / wt)
    hq = _r5(dose / 0.1)
    margin = _r5(sf / hq) if hq > 0 else 0
    return {"conc": cc, "days": dy, "weight": wt, "safety": sf,
            "dose": dose, "hq": hq, "margin": margin}
def _inputs_phrase(inp):
    return f"a concentration of {_fmt(inp.get('conc'))}, exposure days of {_fmt(inp.get('days'))}, a body weight of {_fmt(inp.get('weight'))}, and a safety level of {_fmt(inp.get('safety'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The daily dose is the concentration times two over the body weight, which is {_fmt(res['dose'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The daily dose is the concentration times two over the body weight, which is {_fmt(res['dose'])}." , f"The hazard quotient is the daily dose over nought point one, which is {_fmt(res['hq'])}." , f"The margin of safety is the safety level over the hazard quotient, which is {_fmt(res['margin'])}." ]
def alt_line(inp, res):
    return f"Check the hazard quotient the other way: the daily dose over nought point one is {_fmt(_r5(res['dose'] / 0.1))}, which is the hazard quotient." 
def alt_agrees(inp, res):
    return abs(res["hq"] - _r5(res["dose"] / 0.1)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"daily dose {_fmt(res['dose'])}", f"hazard quotient {_fmt(res['hq'])}", f"margin of safety {_fmt(res['margin'])}"]
def seeded_hundred():
    rng = random.Random(7)
    tb = {'conc': 10, 'days': 30, 'weight': 70, 'safety': 100}
    ref = calc_compute(tb)['dose']
    over = 0
    n = 0
    tries = 0
    while n < 100 and tries < 1000:
        tries += 1
        inp = {'conc': round(rng.uniform(0, 1000), 2), 'days': rng.randrange(0, 366), 'weight': round(rng.uniform(0, 200), 2), 'safety': round(rng.uniform(0, 1000), 2)}
        res = calc_compute(inp)
        if "error" in res:
            continue
        n += 1
        if res['dose'] > ref:
            over += 1
    return f'100 seeded sets: {over} give a daily dose above the textbook set and {100 - over} give one at or below it.'

inputs = {'conc': 10, 'days': 30, 'weight': 70, 'safety': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

