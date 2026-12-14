"""Demo program for the Computational Geophysics Calculator Database (computational-geophysics-calculator-signature).
Run: python3 demo-computational-geophysics-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-geophysics-calculator-signature record 1: What A Computational Geophysics Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    K = inp.get("K")
    mu = inp.get("mu")
    rho = inp.get("rho")
    if not _is_num(K):
        return {"error": "The bulk modulus must be a number."}
    if not _is_num(mu):
        return {"error": "The shear modulus must be a number."}
    if not _is_num(rho):
        return {"error": "The density must be a number."}
    if K < 0:
        return {"error": "The bulk modulus cannot be negative."}
    if mu <= 0 or rho <= 0:
        return {"error": "The shear modulus and the density must both be larger than zero."}
    vp = _r5(math.sqrt((K + 4 * mu / 3) / rho))
    vs = _r5(math.sqrt(mu / rho))
    return {"K": K, "mu": mu, "rho": rho, "vp": vp, "vs": vs,
            "ratio": _r5(vp / vs) if vs != 0 else 0.0,
            "modulus_sum": _r5(K + 4 * mu / 3)}

def _inputs_phrase(inp):
    return (f"A bulk modulus of {_fmt(inp.get('K'))}, a shear modulus of {_fmt(inp.get('mu'))}, "
            f"and a density of {_fmt(inp.get('rho'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The p velocity is the square root of the bulk modulus plus four thirds of the shear modulus "
            f"over the density, which is {_fmt(res['vp'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The modulus sum is the bulk modulus plus four thirds of the shear modulus, which is {_fmt(res['modulus_sum'])}.",
            f"The p velocity is {_fmt(res['vp'])} and the s velocity is {_fmt(res['vs'])}.",
            f"The ratio of the two velocities is {_fmt(res['ratio'])}."]

def alt_line(inp, res):
    return (f"Work the ratio from the two velocities: {_fmt(res['vp'])} over {_fmt(res['vs'])} "
            f"is {_fmt(res['ratio'])}, the ratio.")

def alt_agrees(inp, res):
    return _r5(res["vp"] / res["vs"]) == res["ratio"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"p velocity {_fmt(res['vp'])}",
            f"s velocity {_fmt(res['vs'])}",
            f"ratio {_fmt(res['ratio'])}",
            f"modulus sum {_fmt(res['modulus_sum'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        K = rng.randrange(10, 100)
        mu = rng.randrange(10, 60)
        rho = rng.randrange(1, 4)
        vp = math.sqrt((K + 4 * mu / 3) / rho)
        if vp > 5:
            over += 1
    return f"100 seeded rocks: {over} with a p velocity above five and {100 - over} at or under it."

inputs = {'K': 50.0, 'mu': 30.0, 'rho': 2.5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

