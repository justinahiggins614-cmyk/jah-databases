"""Demo program for the Multiscale Simulation Calculator Database (multiscale-simulation-calculator-signature).
Run: python3 demo-multiscale-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiscale-simulation-calculator-signature record 1: What A Multiscale Simulation Calculator Is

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
    coarse_scale = inp.get("coarse_scale")
    if not _is_num(coarse_scale) or coarse_scale < 1 or coarse_scale > 1000:
        return {"error": "The coarse scale must be a number from one to one thousand."}
    fine_scale = inp.get("fine_scale")
    if not _is_num(fine_scale) or fine_scale < 0.01 or fine_scale > 10:
        return {"error": "The fine scale must be a number from one hundredth to ten."}
    levels = inp.get("levels")
    if not _is_whole(levels) or levels < 2 or levels > 10:
        return {"error": "The levels must be a whole number from two to ten."}
    scale_ratio = _r5(coarse_scale / fine_scale)
    refinement_factor = _r5(scale_ratio ** (1 / (levels - 1)))
    elements_per_level = _r5(scale_ratio / levels)
    finest_step = _r5(fine_scale / levels)
    return {"coarse_scale": coarse_scale, "fine_scale": fine_scale, "levels": int(levels), "scale_ratio": scale_ratio, "refinement_factor": refinement_factor, "elements_per_level": elements_per_level, "finest_step": finest_step}
def _inputs_phrase(inp):
    return f"a multiscale run from a coarse scale of {_fmt(inp.get('coarse_scale'))} to a fine scale of {_fmt(inp.get('fine_scale'))} over {_fmt(inp.get('levels'))} levels" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The scale ratio is {_fmt(inp.get('coarse_scale'))} over {_fmt(inp.get('fine_scale'))}, which is {_fmt(res['scale_ratio'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The scale ratio is {_fmt(inp.get('coarse_scale'))} over {_fmt(inp.get('fine_scale'))}, which is {_fmt(res['scale_ratio'])}." , f"The refinement factor is the scale ratio to the power of one over one less than {_fmt(inp.get('levels'))}, which is {_fmt(res['refinement_factor'])}." , f"The elements per level are {_fmt(res['scale_ratio'])} over {_fmt(inp.get('levels'))}, which is {_fmt(res['elements_per_level'])}." ]
def alt_line(inp, res):
    return f"Check the scale ratio the other way: the elements per level times the levels is {_fmt(_r5(res['elements_per_level'] * res['levels']))}, which is the scale ratio." 
def alt_agrees(inp, res):
    return abs(res["scale_ratio"] - _r5(res["elements_per_level"] * res["levels"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"scale ratio {_fmt(res['scale_ratio'])}", f"refinement factor {_fmt(res['refinement_factor'])}", f"elements per level {_fmt(res['elements_per_level'])}", f"finest step {_fmt(res['finest_step'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp2 = {'coarse_scale': 10, 'fine_scale': 0.1, 'levels': 4}
        inp2['coarse_scale'] = rng.randrange(100, 100000 + 1) / 100
        r = calc_compute(inp2)
        if "error" not in r and r['scale_ratio'] > 100.0:
            over += 1
    return f'100 seeded multiscale simulation calculators: {over} above the textbook scale ratio and {100 - over} at or under it.'

inputs = {'coarse_scale': 10, 'fine_scale': 0.1, 'levels': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

