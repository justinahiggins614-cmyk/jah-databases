"""Demo program for the Planetary Defense Risk Modeling Calculator Database (planetary-defense-risk-modeling-calculator-signature).
Run: python3 demo-planetary-defense-risk-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# planetary-defense-risk-modeling-calculator-signature record 1: What A Planetary Defense Risk Modeling Calculator Is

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
    objects = inp.get("objects")
    tracked = inp.get("tracked")
    risks = inp.get("risks")
    deflections = inp.get("deflections")
    if not _is_whole(objects) or objects < 2 or objects > 100000:
        return {"error": "The object count must be a whole number from two to one hundred thousand."}
    if not _is_whole(tracked) or tracked < 2 or tracked > 100000:
        return {"error": "The tracked count must be a whole number from two to one hundred thousand."}
    if not _is_whole(risks) or risks < 0 or risks > 10000:
        return {"error": "The risk count must be a whole number from zero to ten thousand."}
    if not _is_whole(deflections) or deflections < 0 or deflections > 1000:
        return {"error": "The deflection count must be a whole number from zero to one thousand."}
    risks_per_object = _r5(inp.get("risks") / inp.get("objects") if inp.get("objects") > 0 else 0)
    tracked_share = _r5(inp.get("tracked") / inp.get("objects") * 100 if inp.get("objects") > 0 else 0)
    deflection_rate = _r5(inp.get("deflections") / inp.get("risks") * 100 if inp.get("risks") > 0 else 0)
    total_watched = _r5(inp.get("objects") + inp.get("tracked"))
    return {"objects": objects, "tracked": tracked, "risks": risks, "deflections": deflections, "risks_per_object": risks_per_object, "tracked_share": tracked_share, "deflection_rate": deflection_rate, "total_watched": total_watched}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('objects'))}, {_fmt(inp.get('tracked'))}, {_fmt(inp.get('risks'))}, and {_fmt(inp.get('deflections'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The risks per object is {_fmt(res['risks_per_object'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The risks per object are the risks over the objects, which is {_fmt(res['risks_per_object'])}." , f"The tracked share is the tracked over the objects, times one hundred, which is {_fmt(res['tracked_share'])}." , f"The deflection rate is the deflections over the risks, times one hundred, which is {_fmt(res['deflection_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the risks per object times the objects gives {_fmt(_r5(res['risks_per_object'] * (inp.get('objects'))))} which is the risk count." 
def alt_agrees(inp, res):
    return abs(_r5(res['risks_per_object'] * (inp.get('objects'))) - (inp.get('risks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"risks per object {_fmt(res['risks_per_object'])}", f"tracked share {_fmt(res['tracked_share'])}", f"deflection rate {_fmt(res['deflection_rate'])}", f"total watched {_fmt(res['total_watched'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'objects': rng.randrange(2, 100001), 'tracked': rng.randrange(2, 100001), 'risks': rng.randrange(0, 10001), 'deflections': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["risks_per_object"] > 0.2:
            over += 1
    return f'100 seeded sets: {over} have a risks per object above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'objects': 100, 'tracked': 80, 'risks': 20, 'deflections': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

