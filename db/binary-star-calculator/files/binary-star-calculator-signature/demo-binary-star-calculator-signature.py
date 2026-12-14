"""Demo program for the Binary Star Calculator Database (binary-star-calculator-signature).
Run: python3 demo-binary-star-calculator-signature.py
The calculator computes from the numbers given.
"""
# binary-star-calculator-signature record 1: What A Binary Star Calculator Is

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
    m1 = inp.get("mass1_solar")
    m2 = inp.get("mass2_solar")
    sep = inp.get("separation_au")
    if not _is_num(m1) or m1 < 0.1 or m1 > 100:
        return {"error": "The first mass must be a number from one tenth to one hundred."}
    if not _is_num(m2) or m2 < 0.1 or m2 > 100:
        return {"error": "The second mass must be a number from one tenth to one hundred."}
    if not _is_num(sep) or sep < 0.1 or sep > 10000:
        return {"error": "The separation must be a number from one tenth to ten thousand."}
    total = _r5(m1 + m2)
    period = _r5(math.sqrt(sep * sep * sep / total))
    velocity = _r5(2 * math.pi * sep / period)
    r1 = _r5(sep * m2 / total)
    r2 = _r5(sep * m1 / total)
    return {"mass1_solar": m1, "mass2_solar": m2, "separation_au": sep,
            "total_mass_solar": total, "period_years": period,
            "velocity_au_yr": velocity, "r1_au": r1, "r2_au": r2}
def _inputs_phrase(inp):
    return f"two stars of {_fmt(inp.get('mass1_solar'))} and {_fmt(inp.get('mass2_solar'))} Sun masses, {_fmt(inp.get('separation_au'))} astronomical units apart" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total mass is {_fmt(inp.get('mass1_solar'))} plus {_fmt(inp.get('mass2_solar'))}, which is {_fmt(res['total_mass_solar'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total mass is {_fmt(inp.get('mass1_solar'))} plus {_fmt(inp.get('mass2_solar'))}, which is {_fmt(res['total_mass_solar'])}." , f"The period is the square root of {_fmt(inp.get('separation_au'))} cubed over {_fmt(res['total_mass_solar'])}, which is {_fmt(res['period_years'])} years." , f"The first distance is {_fmt(inp.get('separation_au'))} times {_fmt(inp.get('mass2_solar'))} over {_fmt(res['total_mass_solar'])}, which is {_fmt(res['r1_au'])}." ]
def alt_line(inp, res):
    return f"Check the distances the other way: the first distance plus the second distance is {_fmt(_r5(res['r1_au'] + res['r2_au']))}, which is the separation." 
def alt_agrees(inp, res):
    return abs((res["r1_au"] + res["r2_au"]) - res["separation_au"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total mass {_fmt(res['total_mass_solar'])}", f"period {_fmt(res['period_years'])}", f"velocity {_fmt(res['velocity_au_yr'])}", f"first distance {_fmt(res['r1_au'])}", f"second distance {_fmt(res['r2_au'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = rng.randrange(10, 1000001) / 100
        if s > 10:
            over += 1
    return f'100 seeded pairs: {over} with a separation over ten astronomical units and {100 - over} at or under it.'

inputs = {'mass1_solar': 1, 'mass2_solar': 1, 'separation_au': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

