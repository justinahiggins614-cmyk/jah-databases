"""Demo program for the Comparative Anatomy Calculator Database (comparative-anatomy-calculator-signature).
Run: python3 demo-comparative-anatomy-calculator-signature.py
The calculator computes from the numbers given.
"""
# comparative-anatomy-calculator-signature record 1: What A Comparative Anatomy Calculator Is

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
    mass = inp.get("body_mass_kg")
    brain = inp.get("brain_mass_g")
    if not _is_num(mass) or mass <= 0 or mass > 10000:
        return {"error": "The body mass must be a number greater than zero and no more than ten thousand."}
    if not _is_num(brain) or brain <= 0 or brain > 10000:
        return {"error": "The brain mass must be a number greater than zero and no more than ten thousand."}
    mass_g = _r5(mass * 1000)
    pct = _r5(brain / mass_g * 100)
    per_kg = _r5(brain / mass)
    return {"body_mass_kg": mass, "brain_mass_g": brain, "mass_g": mass_g,
            "brain_body_pct": pct, "brain_per_kg": per_kg}
def _inputs_phrase(inp):
    return f"a body of {_fmt(inp.get('body_mass_kg'))} kilograms with a brain of {_fmt(inp.get('brain_mass_g'))} grams" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The brain share is {_fmt(inp.get('brain_mass_g'))} over {_fmt(res['mass_g'])} times one hundred, which is {_fmt(res['brain_body_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The body mass in grams is {_fmt(inp.get('body_mass_kg'))} times one thousand, which is {_fmt(res['mass_g'])}." , f"The brain share is {_fmt(inp.get('brain_mass_g'))} over {_fmt(res['mass_g'])} times one hundred, which is {_fmt(res['brain_body_pct'])}." , f"The brain per kilogram is {_fmt(inp.get('brain_mass_g'))} over {_fmt(inp.get('body_mass_kg'))}, which is {_fmt(res['brain_per_kg'])}." ]
def alt_line(inp, res):
    return f"Check the brain per kilogram the other way: the brain per kilogram times the body mass is {_fmt(_r5(res['brain_per_kg'] * res['body_mass_kg']))}, which is the brain mass." 
def alt_agrees(inp, res):
    return abs(res["brain_per_kg"] * res["body_mass_kg"] - res["brain_mass_g"]) <= 0.1
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"mass in grams {_fmt(res['mass_g'])}", f"brain share {_fmt(res['brain_body_pct'])}", f"brain per kilogram {_fmt(res['brain_per_kg'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(1, 10001) / 10
        b = rng.randrange(1, 10001) / 10
        if b / (m * 1000) * 100 > 2:
            over += 1
    return f'100 seeded animals: {over} with a brain share over two percent and {100 - over} at or under it.'

inputs = {'body_mass_kg': 70, 'brain_mass_g': 1400}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

