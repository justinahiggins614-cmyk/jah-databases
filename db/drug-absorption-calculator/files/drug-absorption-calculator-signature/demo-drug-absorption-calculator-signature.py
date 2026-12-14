"""Demo program for the Drug Absorption Calculator Database (drug-absorption-calculator-signature).
Run: python3 demo-drug-absorption-calculator-signature.py
The calculator computes from the numbers given.
"""
# drug-absorption-calculator-signature record 1: What A Drug Absorption Calculator Is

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
    dose = inp.get("dose_mg")
    ka = inp.get("absorption_rate_per_h")
    t = inp.get("time_h")
    if not _is_num(dose) or dose <= 0 or dose > 10000:
        return {"error": "The dose must be a number greater than zero and no more than ten thousand."}
    if not _is_num(ka) or ka <= 0 or ka > 10:
        return {"error": "The absorption rate must be a number greater than zero and no more than ten."}
    if not _is_num(t) or t < 0 or t > 100:
        return {"error": "The time must be a number from zero to one hundred."}
    frac = _r5(1 - math.exp(-ka * t))
    absorbed = _r5(dose * frac)
    remaining = _r5(dose - absorbed)
    rate = _r5(ka * dose * math.exp(-ka * t))
    return {"dose_mg": dose, "absorption_rate_per_h": ka, "time_h": t,
            "fraction_absorbed": frac, "amount_absorbed_mg": absorbed,
            "amount_remaining_mg": remaining, "absorption_rate_mg_h": rate}
def _inputs_phrase(inp):
    return f"a dose of {_fmt(inp.get('dose_mg'))} milligrams with an absorption rate of {_fmt(inp.get('absorption_rate_per_h'))} per hour over {_fmt(inp.get('time_h'))} hours" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The fraction absorbed is one minus the exponential of {_fmt(inp.get('absorption_rate_per_h'))} times {_fmt(inp.get('time_h'))}, which is {_fmt(res['fraction_absorbed'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The fraction absorbed is one minus the exponential of {_fmt(inp.get('absorption_rate_per_h'))} times {_fmt(inp.get('time_h'))}, which is {_fmt(res['fraction_absorbed'])}." , f"The amount absorbed is {_fmt(inp.get('dose_mg'))} times {_fmt(res['fraction_absorbed'])}, which is {_fmt(res['amount_absorbed_mg'])}." , f"The amount remaining is {_fmt(inp.get('dose_mg'))} minus {_fmt(res['amount_absorbed_mg'])}, which is {_fmt(res['amount_remaining_mg'])}." ]
def alt_line(inp, res):
    return f"Check the amounts the other way: the amount absorbed plus the amount remaining is {_fmt(_r5(res['amount_absorbed_mg'] + res['amount_remaining_mg']))}, which is the dose." 
def alt_agrees(inp, res):
    return abs((res["amount_absorbed_mg"] + res["amount_remaining_mg"]) - res["dose_mg"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"fraction absorbed {_fmt(res['fraction_absorbed'])}", f"amount absorbed {_fmt(res['amount_absorbed_mg'])}", f"amount remaining {_fmt(res['amount_remaining_mg'])}", f"absorption rate {_fmt(res['absorption_rate_mg_h'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        ka = rng.randrange(1, 1001) / 100
        t = rng.randrange(0, 10001) / 100
        if 1 - math.exp(-ka * t) > 0.5:
            over += 1
    return f'100 seeded doses: {over} more than half absorbed and {100 - over} at or under half.'

inputs = {'dose_mg': 100, 'absorption_rate_per_h': 0.5, 'time_h': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

