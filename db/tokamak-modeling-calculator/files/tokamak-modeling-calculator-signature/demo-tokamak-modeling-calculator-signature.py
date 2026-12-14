"""Demo program for the Tokamak Modeling Calculator Database (tokamak-modeling-calculator-signature).
Run: python3 demo-tokamak-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# tokamak-modeling-calculator-signature record 1: What A Tokamak Modeling Calculator Is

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
    current_ma = inp.get("current_ma")
    field_t = inp.get("field_t")
    radius_m = inp.get("radius_m")
    if not _is_num(current_ma) or current_ma < 0.1 or current_ma > 20:
        return {"error": "The current must be a number from one tenth to twenty."}
    if not _is_num(field_t) or field_t < 0.1 or field_t > 20:
        return {"error": "The field must be a number from one tenth to twenty."}
    if not _is_num(radius_m) or radius_m < 0.5 or radius_m > 10:
        return {"error": "The radius must be a number from one half to ten."}
    q_factor = _r5(radius_m * field_t / current_ma)
    plasma_volume_m3 = _r5(2 * math.pi * math.pi * radius_m * 0.5 * 0.5)
    aspect_ratio = _r5(radius_m / 0.5)
    beta_limit_pct = _r5(2.5 * current_ma / (radius_m * field_t))
    return {"current_ma": current_ma, "field_t": field_t, "radius_m": radius_m, "q_factor": q_factor, "plasma_volume_m3": plasma_volume_m3, "aspect_ratio": aspect_ratio, "beta_limit_pct": beta_limit_pct}
def _inputs_phrase(inp):
    return f"A tokamak modeling calculator with current {_fmt(inp.get('current_ma'))} megaamperes, field {_fmt(inp.get('field_t'))} teslas, radius {_fmt(inp.get('radius_m'))} metres"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The safety factor is {_fmt(inp.get('radius_m'))} times {_fmt(inp.get('field_t'))} over {_fmt(inp.get('current_ma'))}, which is {_fmt(res['q_factor'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The safety factor is {_fmt(inp.get('radius_m'))} times {_fmt(inp.get('field_t'))} over {_fmt(inp.get('current_ma'))}, which is {_fmt(res['q_factor'])}.", f"The plasma volume is two times pi squared times {_fmt(inp.get('radius_m'))} times one half squared, which is {_fmt(res['plasma_volume_m3'])}.", f"The aspect ratio is {_fmt(inp.get('radius_m'))} over one half, which is {_fmt(res['aspect_ratio'])}."]
def alt_line(inp, res):
    return f"Check the safety factor the other way: the radius times the field over the current is {_fmt(_r5(res['radius_m'] * res['field_t'] / res['current_ma']))}, which is the safety factor."
def alt_agrees(inp, res):
    return abs(res['q_factor'] - (res['radius_m'] * res['field_t'] / res['current_ma'])) <= 0.00001 * max(1, abs(res['q_factor']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"safety factor {_fmt(res['q_factor'])}", f"plasma volume {_fmt(res['plasma_volume_m3'])}", f"aspect ratio {_fmt(res['aspect_ratio'])}", f"beta limit {_fmt(res['beta_limit_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"current_ma": rng.randrange(10, 2001) / 100, "field_t": rng.randrange(10, 2001) / 100, "radius_m": rng.randrange(50, 1001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['q_factor'] > 2:
            over += 1
    return f'100 seeded tokamak modeling calculators: {over} with safety factor over 2 and {100 - over} at or under it.'

inputs = {'current_ma': 5, 'field_t': 5, 'radius_m': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

