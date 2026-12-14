"""Demo program for the System Dynamics Calculator Database (system-dynamics-calculator-signature).
Run: python3 demo-system-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# system-dynamics-calculator-signature record 1: What A System Dynamics Calculator Is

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
    mass_kg = inp.get("mass_kg")
    if not _is_num(mass_kg) or mass_kg < 1 or mass_kg > 1000:
        return {"error": "The mass in kilograms must be a number from one to one thousand."}
    damping = inp.get("damping")
    if not _is_num(damping) or damping < 0.1 or damping > 100:
        return {"error": "The damping must be a number from one tenth to one hundred."}
    stiffness = inp.get("stiffness")
    if not _is_num(stiffness) or stiffness < 1 or stiffness > 10000:
        return {"error": "The stiffness must be a number from one to ten thousand."}
    natural_frequency = _r5(math.sqrt(stiffness / mass_kg) / (2 * math.pi))
    damping_ratio = _r5(damping / (2 * math.sqrt(stiffness * mass_kg)))
    settling_time = _r5(4 / (damping_ratio * 2 * math.pi * natural_frequency))
    period = _r5(1 / natural_frequency)
    return {"mass_kg": mass_kg, "damping": damping, "stiffness": stiffness, "natural_frequency": natural_frequency, "damping_ratio": damping_ratio, "settling_time": settling_time, "period": period}
def _inputs_phrase(inp):
    return f"a system of {_fmt(inp.get('mass_kg'))} kilograms with damping {_fmt(inp.get('damping'))} and stiffness {_fmt(inp.get('stiffness'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The natural frequency is the square root of the stiffness over the mass, over two times pi, which is {_fmt(res['natural_frequency'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The natural frequency is the square root of {_fmt(inp.get('stiffness'))} over {_fmt(inp.get('mass_kg'))}, over two times pi, which is {_fmt(res['natural_frequency'])}." , f"The damping ratio is {_fmt(inp.get('damping'))} over twice the square root of {_fmt(inp.get('stiffness'))} times {_fmt(inp.get('mass_kg'))}, which is {_fmt(res['damping_ratio'])}." , f"The settling time is four over the damping ratio times two times pi times the natural frequency, which is {_fmt(res['settling_time'])}." ]
def alt_line(inp, res):
    return f"Check the natural frequency the other way: one over the period is {_fmt(_r5(1 / res['period']))}, which is the natural frequency." 
def alt_agrees(inp, res):
    return abs(res["natural_frequency"] - _r5(1 / res["period"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"natural frequency {_fmt(res['natural_frequency'])}", f"damping ratio {_fmt(res['damping_ratio'])}", f"settling time {_fmt(res['settling_time'])}", f"period {_fmt(res['period'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'mass_kg': 10, 'damping': 2, 'stiffness': 100}
        inp2['mass_kg'] = rng.randrange(100, 100000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['natural_frequency'] > 0.50329:
            over += 1
    return f'100 seeded system dynamics calculators: {over} above the textbook natural frequency and {100 - over} at or under it.'

inputs = {'mass_kg': 10, 'damping': 2, 'stiffness': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

