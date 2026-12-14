"""Demo program for the Phase Field Modeling Calculator Database (phase-field-modeling-calculator-signature).
Run: python3 demo-phase-field-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# phase-field-modeling-calculator-signature record 1: What A Phase Field Modeling Calculator Is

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
    interface_width = inp.get("interface_width")
    mobility = inp.get("mobility")
    gradient_energy = inp.get("gradient_energy")
    if not _is_num(interface_width) or interface_width < 0.1 or interface_width > 10:
        return {"error": "The interface width must be a number in its working range."}
    if not _is_num(mobility) or mobility < 0.1 or mobility > 100:
        return {"error": "The mobility must be a number in its working range."}
    if not _is_num(gradient_energy) or gradient_energy < 0.1 or gradient_energy > 100:
        return {"error": "The gradient energy must be a number in its working range."}
    diffusion = _r5(mobility * gradient_energy)
    curvature = _r5(1 / interface_width)
    energy = _r5(gradient_energy / interface_width)
    rate = _r5(mobility / interface_width)
    return {"interface_width": interface_width, "mobility": mobility, "gradient_energy": gradient_energy, "diffusion": diffusion, "curvature": curvature, "energy": energy, "rate": rate}
def _inputs_phrase(inp):
    return f"a phase field modeling of {_fmt(inp.get('interface_width'))} units, {_fmt(inp.get('mobility'))} units and {_fmt(inp.get('gradient_energy'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rate from these inputs is {_fmt(res['rate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The diffusion is {_fmt(inp.get('mobility'))} times {_fmt(inp.get('gradient_energy'))}, which is {_fmt(res['diffusion'])}." , f"The curvature is one over {_fmt(inp.get('interface_width'))}, which is {_fmt(res['curvature'])}." , f"The energy is {_fmt(inp.get('gradient_energy'))} over {_fmt(inp.get('interface_width'))}, which is {_fmt(res['energy'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: {_fmt(_r5(res['mobility'] / res['interface_width']))} from the rounded measures, which is the rate." 
def alt_agrees(inp, res):
    return abs(res["rate"] - _r5(res['mobility'] / res['interface_width'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"diffusion {_fmt(res['diffusion'])}", f"curvature {_fmt(res['curvature'])}", f"energy {_fmt(res['energy'])}", f"rate {_fmt(res['rate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(10, 1001) / 100
        v1 = rng.randrange(10, 10001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"interface_width": v0, "mobility": v1, "gradient_energy": v2})
        if 'diffusion' in r and r['diffusion'] > 10:
            over += 1
    return f'100 seeded phase field modeling calculators: {over} with a diffusion over ten and {100 - over} at or under it.'

inputs = {'interface_width': 1, 'mobility': 10, 'gradient_energy': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

