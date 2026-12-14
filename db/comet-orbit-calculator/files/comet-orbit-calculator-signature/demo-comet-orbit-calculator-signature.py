"""Demo program for the Comet Orbit Calculator Database (comet-orbit-calculator-signature).
Run: python3 demo-comet-orbit-calculator-signature.py
The calculator computes from the numbers given.
"""
# comet-orbit-calculator-signature record 1: What A Comet Orbit Calculator Is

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
    q = inp.get("perihelion_au")
    e = inp.get("eccentricity")
    if not _is_num(q) or q < 0.1 or q > 100:
        return {"error": "The perihelion must be a number from one tenth to one hundred."}
    if not _is_num(e) or e < 0 or e > 0.99:
        return {"error": "The eccentricity must be a number from zero to ninety-nine hundredths."}
    a = _r5(q / (1 - e))
    aphelion = _r5(a * (1 + e))
    period = _r5(a * math.sqrt(a))
    return {"perihelion_au": q, "eccentricity": e, "semi_major_au": a,
            "aphelion_au": aphelion, "period_years": period}
def _inputs_phrase(inp):
    return f"a comet diving to {_fmt(inp.get('perihelion_au'))} astronomical units with eccentricity {_fmt(inp.get('eccentricity'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The semi-major axis is {_fmt(inp.get('perihelion_au'))} over one minus {_fmt(inp.get('eccentricity'))}, which is {_fmt(res['semi_major_au'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The semi-major axis is {_fmt(inp.get('perihelion_au'))} over one minus {_fmt(inp.get('eccentricity'))}, which is {_fmt(res['semi_major_au'])}." , f"The aphelion is {_fmt(res['semi_major_au'])} times one plus {_fmt(inp.get('eccentricity'))}, which is {_fmt(res['aphelion_au'])}." , f"The period is {_fmt(res['semi_major_au'])} times its square root, which is {_fmt(res['period_years'])} years." ]
def alt_line(inp, res):
    return f"Check the axis the other way: the semi-major axis times one minus the eccentricity is {_fmt(_r5(res['semi_major_au'] * (1 - res['eccentricity'])))}, which is the perihelion." 
def alt_agrees(inp, res):
    return abs(res["semi_major_au"] * (1 - res["eccentricity"]) - res["perihelion_au"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"semi-major axis {_fmt(res['semi_major_au'])}", f"aphelion {_fmt(res['aphelion_au'])}", f"period {_fmt(res['period_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(0, 100) / 100
        if e > 0.5:
            over += 1
    return f'100 seeded comets: {over} with an eccentricity over one half and {100 - over} at or under it.'

inputs = {'perihelion_au': 0.5, 'eccentricity': 0.4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

