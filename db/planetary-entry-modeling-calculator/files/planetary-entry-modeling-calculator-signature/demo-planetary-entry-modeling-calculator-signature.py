"""Demo program for the Planetary Entry Modeling Calculator Database (planetary-entry-modeling-calculator-signature).
Run: python3 demo-planetary-entry-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-entry-modeling-calculator-signature record 1: What A Planetary Entry Modeling Calculator Is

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
    v = inp.get("entry_velocity")
    ang = inp.get("entry_angle")
    alt = inp.get("altitude")
    beta = inp.get("ballistic_coeff")
    for k, val, lo, hi in (("entry velocity", v, 1000, 20000), ("entry angle", ang, 1, 90), ("altitude", alt, 10, 200), ("ballistic coefficient", beta, 10, 1000)):
        if not _is_num(val) or val < lo or val > hi:
            return {"error": "The " + k + " must be a number from " + str(lo) + " to " + str(hi) + "."}
    rho = _r5(1.225 * math.exp(-alt / 8.5))
    q = _r5(0.5 * rho * v * v)
    decel = _r5(q / (beta * 9.81))
    heat = _r5(1.83e-4 * math.sqrt(rho) * v * v * v / 1000000)
    return {"entry_velocity": v, "entry_angle": ang, "altitude": alt, "ballistic_coeff": beta,
            "density": rho, "dynamic_pressure": q, "peak_decel": decel, "heat_rate": heat}
def _inputs_phrase(inp):
    return f"speed {_fmt(inp.get('entry_velocity'))}, angle {_fmt(inp.get('entry_angle'))}, altitude {_fmt(inp.get('altitude'))}, and ballistic {_fmt(inp.get('ballistic_coeff'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The air is one point two two five times the falling height over eight point five, which is {_fmt(res['density'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The air is one point two two five times the falling height over eight point five, which is {_fmt(res['density'])}." , f"The push is half the air times the speed squared, which is {_fmt(res['dynamic_pressure'])}." , f"The slowing is the push over the ballistic times nine point eight one, which is {_fmt(res['peak_decel'])}." ]
def alt_line(inp, res):
    return f"Check the slowing the other way: the push over the ballistic times nine point eight one is {_fmt(res['peak_decel'])}." 
def alt_agrees(inp, res):
    return abs(_r5(res["dynamic_pressure"] / (res["ballistic_coeff"] * 9.81)) - res["peak_decel"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"air {_fmt(res['density'])}", f"push {_fmt(res['dynamic_pressure'])}", f"slowing {_fmt(res['peak_decel'])}", f"heat {_fmt(res['heat_rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v = rng.randrange(100000, 2000001) / 100
        alt = rng.randrange(1000, 20001) / 100
        beta = rng.randrange(1000, 100001) / 100
        rho = 1.225 * math.exp(-alt / 8.5)
        q = 0.5 * rho * v * v
        if q / (beta * 9.81) > 100:
            over += 1
    return f'100 seeded entries: {over} slow harder than a hundred and {100 - over} slow a hundred or less.'

inputs = {'entry_velocity': 10000, 'entry_angle': 10, 'altitude': 100, 'ballistic_coeff': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

