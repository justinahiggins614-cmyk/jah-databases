"""Demo program for the Impact Crater Modeling Calculator Database (impact-crater-modeling-calculator-signature).
Run: python3 demo-impact-crater-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# impact-crater-modeling-calculator-signature record 1: What An Impact Crater Modeling Calculator Is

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
    L = inp.get("impactor_m")
    v = inp.get("velocity_km_s")
    td = inp.get("target_density")
    iden = inp.get("impactor_density")
    if not _is_num(L) or L <= 0 or L > 10000:
        return {"error": "The impactor diameter must be a number greater than zero and no more than ten thousand."}
    if not _is_num(v) or v <= 0 or v > 100:
        return {"error": "The velocity must be a number greater than zero and no more than one hundred."}
    if not _is_num(td) or td < 500 or td > 5000:
        return {"error": "The target density must be a number from five hundred to five thousand."}
    if not _is_num(iden) or iden < 500 or iden > 10000:
        return {"error": "The impactor density must be a number from five hundred to ten thousand."}
    ratio = _r5(iden / td)
    transient = _r5(1.8 * ((iden / td) ** (1 / 3)) * (L ** 0.78) * (v ** 0.44) * (9.8 ** (-0.22)))
    final = _r5(transient * 1.25)
    depth = _r5(transient * 0.2)
    mass = 4 / 3 * math.pi * (L / 2) * (L / 2) * (L / 2) * iden
    energy = _r5(0.5 * mass * (v * 1000) * (v * 1000) / 4184000000000000)
    return {"impactor_m": L, "velocity_km_s": v, "target_density": td,
            "impactor_density": iden, "density_ratio": ratio,
            "transient_diameter_m": transient, "final_diameter_m": final,
            "depth_m": depth, "energy_mt": energy}
def _inputs_phrase(inp):
    return f"an impactor {_fmt(inp.get('impactor_m'))} metres across at {_fmt(inp.get('velocity_km_s'))} kilometres per second into rock of density {_fmt(inp.get('target_density'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The transient diameter is one point eight times the cube root of the density ratio times the powers, which is {_fmt(res['transient_diameter_m'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The density ratio is {_fmt(inp.get('impactor_density'))} over {_fmt(inp.get('target_density'))}, which is {_fmt(res['density_ratio'])}." , f"The transient diameter is one point eight times the cube root of the density ratio times the powers, which is {_fmt(res['transient_diameter_m'])}." , f"The final diameter is {_fmt(res['transient_diameter_m'])} times one point two five, which is {_fmt(res['final_diameter_m'])}." ]
def alt_line(inp, res):
    return f"Check the final diameter the other way: the final diameter over the transient diameter is {_fmt(_r5(res['final_diameter_m'] / res['transient_diameter_m']))}, which is one point two five." 
def alt_agrees(inp, res):
    return abs(res["final_diameter_m"] / res["transient_diameter_m"] - 1.25) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"density ratio {_fmt(res['density_ratio'])}", f"transient diameter {_fmt(res['transient_diameter_m'])}", f"final diameter {_fmt(res['final_diameter_m'])}", f"depth {_fmt(res['depth_m'])}", f"energy {_fmt(res['energy_mt'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(1, 10001)
        if L > 100:
            over += 1
    return f'100 seeded impactors: {over} over one hundred metres across and {100 - over} at or under it.'

inputs = {'impactor_m': 100, 'velocity_km_s': 20, 'target_density': 2500, 'impactor_density': 3000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

