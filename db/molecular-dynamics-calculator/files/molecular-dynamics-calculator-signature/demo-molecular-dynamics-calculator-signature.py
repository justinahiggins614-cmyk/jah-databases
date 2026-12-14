"""Demo program for the Molecular Dynamics Calculator Database (molecular-dynamics-calculator-signature).
Run: python3 demo-molecular-dynamics-calculator-signature.py
The calculator computes from the numbers given.
"""
# molecular-dynamics-calculator-signature record 1: What A Molecular Dynamics Calculator Is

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
    e = inp.get("epsilon")
    s = inp.get("sigma")
    r = inp.get("r")
    if not _is_num(e):
        return {"error": "The epsilon must be a number."}
    if not _is_num(s):
        return {"error": "The sigma must be a number."}
    if not _is_num(r):
        return {"error": "The distance must be a number."}
    if e <= 0 or s <= 0 or r <= 0:
        return {"error": "Epsilon, sigma, and the distance must all be larger than zero."}
    sr6 = (s / r) ** 6
    sr12 = sr6 * sr6
    rep = _r5(4 * e * sr12)
    att = _r5(-4 * e * sr6)
    return {"epsilon": e, "sigma": s, "r": r,
            "potential": _r5(4 * e * (sr12 - sr6)),
            "force": _r5(24 * e * (2 * sr12 - sr6) / r),
            "repulsive": rep, "attractive": att}

def _inputs_phrase(inp):
    return (f"An epsilon of {_fmt(inp.get('epsilon'))}, a sigma of {_fmt(inp.get('sigma'))}, "
            f"and a distance of {_fmt(inp.get('r'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The potential is four times epsilon times the twelfth power minus the sixth power, "
            f"which is {_fmt(res['potential'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The repulsive part is {_fmt(res['repulsive'])} and the attractive part is {_fmt(res['attractive'])}.",
            f"The potential is the two parts added, which is {_fmt(res['potential'])}.",
            f"The force is {_fmt(res['force'])} at this distance."]

def alt_line(inp, res):
    return (f"Work the potential straight from the distance: four times {_fmt(inp.get('epsilon'))} times "
            f"the twelfth power minus the sixth power of {_fmt(inp.get('sigma'))} over {_fmt(inp.get('r'))} "
            f"is {_fmt(res['potential'])}, the potential.")

def alt_agrees(inp, res):
    sr6 = (res["sigma"] / res["r"]) ** 6
    return _r5(4 * res["epsilon"] * (sr6 * sr6 - sr6)) == res["potential"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"potential {_fmt(res['potential'])}",
            f"force {_fmt(res['force'])}",
            f"repulsive {_fmt(res['repulsive'])}",
            f"attractive {_fmt(res['attractive'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(1, 4)
        s = rng.randrange(1, 3)
        r = rng.randrange(1, 4)
        sr6 = (s / r) ** 6
        if 4 * e * (sr6 * sr6 - sr6) > 0:
            over += 1
    return f"100 seeded pairs: {over} with a potential above zero and {100 - over} at or under it."

inputs = {'epsilon': 1.0, 'sigma': 1.0, 'r': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

