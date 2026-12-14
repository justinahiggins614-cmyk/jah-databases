"""Demo program for the Computational Fluid Dynamics Calculator Database (computational-fluid-dynamics-calculator-signature).
Run: python3 demo-computational-fluid-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-fluid-dynamics-calculator-signature record 1: What A Computational Fluid Dynamics Calculator Is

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
    rho = inp.get("rho")
    v = inp.get("v")
    L = inp.get("L")
    mu = inp.get("mu")
    if not _is_num(rho):
        return {"error": "The density must be a number."}
    if not _is_num(v):
        return {"error": "The speed must be a number."}
    if not _is_num(L):
        return {"error": "The length must be a number."}
    if not _is_num(mu):
        return {"error": "The viscosity must be a number."}
    if rho <= 0 or L <= 0 or mu <= 0:
        return {"error": "Density, length, and viscosity must all be larger than zero."}
    if v < 0:
        return {"error": "The speed cannot be negative."}
    return {"rho": rho, "v": v, "L": L, "mu": mu,
            "reynolds": _r5(rho * v * L / mu),
            "inertial": _r5(rho * v * v),
            "viscous": _r5(mu * v / L)}

def _inputs_phrase(inp):
    return (f"A density of {_fmt(inp.get('rho'))}, a speed of {_fmt(inp.get('v'))}, "
            f"a length of {_fmt(inp.get('L'))}, and a viscosity of {_fmt(inp.get('mu'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Reynolds number is the density times the speed times the length over the viscosity, "
            f"which is {_fmt(res['reynolds'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The inertial term is the density times the speed squared, which is {_fmt(res['inertial'])}.",
            f"The viscous term is the viscosity times the speed over the length, which is {_fmt(res['viscous'])}.",
            f"The Reynolds number is the inertial term over the viscous term, which is {_fmt(res['reynolds'])}."]

def alt_line(inp, res):
    return (f"Work the Reynolds number straight from the inputs: {_fmt(inp.get('rho'))} times "
            f"{_fmt(inp.get('v'))} times {_fmt(inp.get('L'))} over {_fmt(inp.get('mu'))} "
            f"is {_fmt(res['reynolds'])}, the Reynolds number.")

def alt_agrees(inp, res):
    return _r5(res["rho"] * res["v"] * res["L"] / res["mu"]) == res["reynolds"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reynolds {_fmt(res['reynolds'])}",
            f"inertial {_fmt(res['inertial'])}",
            f"viscous {_fmt(res['viscous'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        rho = rng.randrange(1, 11)
        v = rng.randrange(1, 11)
        L = rng.randrange(1, 6)
        mu = rng.randrange(1, 10) / 1000
        if rho * v * L / mu > 100000:
            over += 1
    return f"100 seeded flows: {over} with a Reynolds number above one hundred thousand and {100 - over} at or under it."

inputs = {'rho': 1000.0, 'v': 2.0, 'L': 0.5, 'mu': 0.001}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

