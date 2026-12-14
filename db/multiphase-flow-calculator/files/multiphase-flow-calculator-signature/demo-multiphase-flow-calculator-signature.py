"""Demo program for the Multiphase Flow Calculator Database (multiphase-flow-calculator-signature).
Run: python3 demo-multiphase-flow-calculator-signature.py
The calculator computes from the numbers given.
"""
# multiphase-flow-calculator-signature record 1: What A Multiphase Flow Calculator Is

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
    gas_rate = inp.get("gas_rate")
    liquid_rate = inp.get("liquid_rate")
    diameter = inp.get("diameter")
    if not _is_num(gas_rate) or gas_rate < 0 or gas_rate > 1000:
        return {"error": "The gas rate must be a number in its working range."}
    if not _is_num(liquid_rate) or liquid_rate < 0 or liquid_rate > 1000:
        return {"error": "The liquid rate must be a number in its working range."}
    if not _is_num(diameter) or diameter < 0.1 or diameter > 100:
        return {"error": "The diameter must be a number in its working range."}
    total_rate = _r5(gas_rate + liquid_rate)
    gas_fraction = _r5(gas_rate / (gas_rate + liquid_rate + 0.001))
    velocity = _r5(total_rate / (math.pi * pow(diameter / 2, 2)))
    slip = _r5(gas_fraction * velocity)
    return {"gas_rate": gas_rate, "liquid_rate": liquid_rate, "diameter": diameter, "total_rate": total_rate, "gas_fraction": gas_fraction, "velocity": velocity, "slip": slip}
def _inputs_phrase(inp):
    return f"a multiphase flow of {_fmt(inp.get('gas_rate'))} units, {_fmt(inp.get('liquid_rate'))} units and {_fmt(inp.get('diameter'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The slip velocity from these inputs is {_fmt(res['slip'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total rate is {_fmt(inp.get('gas_rate'))} plus {_fmt(inp.get('liquid_rate'))}, which is {_fmt(res['total_rate'])}." , f"The gas fraction is {_fmt(inp.get('gas_rate'))} over {_fmt(inp.get('gas_rate'))} plus {_fmt(inp.get('liquid_rate'))} plus a tiny guard, which is {_fmt(res['gas_fraction'])}." , f"The velocity is {_fmt(res['total_rate'])} over the pipe area, which is {_fmt(res['velocity'])}." ]
def alt_line(inp, res):
    return f"Check the slip velocity the other way: {_fmt(_r5(res['gas_fraction'] * res['velocity']))} from the rounded measures, which is the slip velocity." 
def alt_agrees(inp, res):
    return abs(res["slip"] - _r5(res['gas_fraction'] * res['velocity'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total rate {_fmt(res['total_rate'])}", f"gas fraction {_fmt(res['gas_fraction'])}", f"velocity {_fmt(res['velocity'])}", f"slip velocity {_fmt(res['slip'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(0, 100001) / 100
        v1 = rng.randrange(0, 100001) / 100
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"gas_rate": v0, "liquid_rate": v1, "diameter": v2})
        if 'total_rate' in r and r['total_rate'] > 50:
            over += 1
    return f'100 seeded multiphase flow calculators: {over} with a total rate over fifty and {100 - over} at or under it.'

inputs = {'gas_rate': 60, 'liquid_rate': 40, 'diameter': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

