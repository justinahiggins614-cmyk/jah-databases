"""Demo program for the Lubrication Film Calculator Database (lubrication-film-calculator-signature).
Run: python3 demo-lubrication-film-calculator-signature.py
The calculator computes from the numbers given.
"""
# lubrication-film-calculator-signature record 1: What A Lubrication Film Calculator Is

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
    h = inp.get("film_thickness_um")
    r1 = inp.get("roughness_1_um")
    r2 = inp.get("roughness_2_um")
    if not _is_num(h) or h < 0.1 or h > 100:
        return {"error": "The film thickness must be a number from one tenth to one hundred."}
    if not _is_num(r1) or r1 < 0.1 or r1 > 100:
        return {"error": "The first roughness must be a number from one tenth to one hundred."}
    if not _is_num(r2) or r2 < 0 or r2 > 100:
        return {"error": "The second roughness must be a number from zero to one hundred."}
    sig = _r5(math.sqrt(r1 * r1 + r2 * r2))
    lam = _r5(h / sig)
    fr = _r5(h / r1)
    return {"film_thickness_um": h, "roughness_1_um": r1, "roughness_2_um": r2,
            "composite_roughness": sig, "lambda_ratio": lam, "film_roughness_ratio": fr}
def _inputs_phrase(inp):
    return f"a film {_fmt(inp.get('film_thickness_um'))} thick over surfaces of roughness {_fmt(inp.get('roughness_1_um'))} and {_fmt(inp.get('roughness_2_um'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The composite roughness is the square root of the first roughness squared plus the second roughness squared, which is {_fmt(res['composite_roughness'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The composite roughness is the square root of the first roughness {_fmt(inp.get('roughness_1_um'))} squared plus the second roughness {_fmt(inp.get('roughness_2_um'))} squared, which is {_fmt(res['composite_roughness'])}." , f"The lambda ratio is the film thickness {_fmt(inp.get('film_thickness_um'))} over the composite roughness {_fmt(res['composite_roughness'])}, which is {_fmt(res['lambda_ratio'])}." , f"The film roughness ratio is the film thickness {_fmt(inp.get('film_thickness_um'))} over the first roughness {_fmt(inp.get('roughness_1_um'))}, which is {_fmt(res['film_roughness_ratio'])}." ]
def alt_line(inp, res):
    return f"Check the composite roughness the other way: the composite roughness squared is {_fmt(_r5(res['composite_roughness'] * res['composite_roughness']))}, which is the first roughness squared plus the second roughness squared." 
def alt_agrees(inp, res):
    return abs(_r5(res["roughness_1_um"] * res["roughness_1_um"] + res["roughness_2_um"] * res["roughness_2_um"]) - _r5(res["composite_roughness"] * res["composite_roughness"])) <= 0.00002
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"composite roughness {_fmt(res['composite_roughness'])}", f"lambda ratio {_fmt(res['lambda_ratio'])}", f"film roughness ratio {_fmt(res['film_roughness_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        h = rng.randrange(10, 10001) / 100
        r1 = rng.randrange(10, 10001) / 100
        r2 = rng.randrange(0, 10001) / 100
        sig = _r5(math.sqrt(r1 * r1 + r2 * r2))
        lam = _r5(h / sig)
        if lam > 3:
            over += 1
    return f'100 seeded samples: {over} over three lambda and {100 - over} at or under three.'

inputs = {'film_thickness_um': 2, 'roughness_1_um': 0.4, 'roughness_2_um': 0.3}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

