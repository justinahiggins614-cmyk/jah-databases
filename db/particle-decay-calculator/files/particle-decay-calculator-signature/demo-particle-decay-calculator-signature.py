"""Demo program for the Particle Decay Calculator Database (particle-decay-calculator-signature).
Run: python3 demo-particle-decay-calculator-signature.py
The calculator computes from the numbers given.
"""
# particle-decay-calculator-signature record 1: What A Particle Decay Calculator Is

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
    mass = inp.get("mass")
    lifetime = inp.get("lifetime")
    time = inp.get("time")
    if not _is_num(mass) or mass < 0.1 or mass > 1000:
        return {"error": "The mass must be a number in its working range."}
    if not _is_num(lifetime) or lifetime < 0.1 or lifetime > 100:
        return {"error": "The lifetime must be a number in its working range."}
    if not _is_num(time) or time < 0 or time > 1000:
        return {"error": "The time must be a number in its working range."}
    decay_constant = _r5(1 / lifetime)
    half_life = _r5(0.69315 * lifetime)
    survival = _r5(math.exp(-time / lifetime))
    decayed_pct = _r5(100 * (1 - survival))
    return {"mass": mass, "lifetime": lifetime, "time": time, "decay_constant": decay_constant, "half_life": half_life, "survival": survival, "decayed_pct": decayed_pct}
def _inputs_phrase(inp):
    return f"a particle decay of {_fmt(inp.get('mass'))} units, {_fmt(inp.get('lifetime'))} seconds and {_fmt(inp.get('time'))} seconds" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The decayed share from these inputs is {_fmt(res['decayed_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The decay constant is one over {_fmt(inp.get('lifetime'))}, which is {_fmt(res['decay_constant'])}." , f"The half life is nought point six nine three one five times {_fmt(inp.get('lifetime'))}, which is {_fmt(res['half_life'])}." , f"The survival is the exponential of minus {_fmt(inp.get('time'))} over {_fmt(inp.get('lifetime'))}, which is {_fmt(res['survival'])}." ]
def alt_line(inp, res):
    return f"Check the decayed share the other way: {_fmt(_r5(100 * (1 - res['survival'])))} from the rounded measures, which is the decayed share." 
def alt_agrees(inp, res):
    return abs(res["decayed_pct"] - _r5(100 * (1 - res['survival']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"decay constant {_fmt(res['decay_constant'])}", f"half life {_fmt(res['half_life'])}", f"survival {_fmt(res['survival'])}", f"decayed share {_fmt(res['decayed_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 100001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(0, 100001) / 100
        r = calc_compute({"mass": v0, "lifetime": v1, "time": v2})
        if 'decay_constant' in r and r['decay_constant'] > 0.1:
            over += 1
    return f'100 seeded particle decay calculators: {over} with a decay constant over one tenth and {100 - over} at or under it.'

inputs = {'mass': 10, 'lifetime': 5, 'time': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

