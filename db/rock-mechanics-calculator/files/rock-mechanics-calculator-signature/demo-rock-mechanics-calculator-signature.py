"""Demo program for the Rock Mechanics Calculator Database (rock-mechanics-calculator-signature).
Run: python3 demo-rock-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# rock-mechanics-calculator-signature record 1: What A Rock Mechanics Calculator Is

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
    c = inp.get("c")
    sn = inp.get("sigma_n")
    phi = inp.get("phi")
    ap = inp.get("applied")
    if not _is_num(c):
        return {"error": "The cohesion must be a number."}
    if not _is_num(sn):
        return {"error": "The normal stress must be a number."}
    if not _is_num(phi):
        return {"error": "The friction angle must be a number."}
    if not _is_num(ap):
        return {"error": "The applied stress must be a number."}
    if c < 0 or sn < 0:
        return {"error": "The cohesion and the normal stress cannot be negative."}
    if phi < 0 or phi >= 90:
        return {"error": "The friction angle must lie between zero and ninety degrees."}
    if ap <= 0:
        return {"error": "The applied stress must be larger than zero."}
    st = _r5(c + sn * math.tan(math.radians(phi)))
    return {"c": c, "sigma_n": sn, "phi": phi, "applied": ap,
            "strength": st, "factor": _r5(st / ap),
            "friction": _r5(sn * math.tan(math.radians(phi))),
            "margin": _r5(st - ap)}

def _inputs_phrase(inp):
    return (f"A cohesion of {_fmt(inp.get('c'))}, a normal stress of {_fmt(inp.get('sigma_n'))}, "
            f"a friction angle of {_fmt(inp.get('phi'))}, and an applied stress of {_fmt(inp.get('applied'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The strength is the cohesion plus the normal stress times the tangent of the friction angle, "
            f"which is {_fmt(res['strength'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The friction is the normal stress times the tangent of the angle, which is {_fmt(res['friction'])}.",
            f"The strength is {_fmt(res['strength'])} and the safety factor is {_fmt(res['factor'])}.",
            f"The margin is the strength minus the applied stress, which is {_fmt(res['margin'])}."]

def alt_line(inp, res):
    return (f"Work the safety factor straight from the strength: {_fmt(res['strength'])} over "
            f"{_fmt(inp.get('applied'))} is {_fmt(res['factor'])}, the safety factor.")

def alt_agrees(inp, res):
    return _r5(res["strength"] / res["applied"]) == res["factor"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"strength {_fmt(res['strength'])}",
            f"safety factor {_fmt(res['factor'])}",
            f"friction {_fmt(res['friction'])}",
            f"margin {_fmt(res['margin'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 20)
        sn = rng.randrange(10, 200)
        phi = rng.randrange(10, 50)
        ap = rng.randrange(10, 100)
        if c + sn * math.tan(math.radians(phi)) > ap:
            over += 1
    return f"100 seeded rocks: {over} with a strength above the applied stress and {100 - over} at or under it."

inputs = {'c': 10.0, 'sigma_n': 100.0, 'phi': 30.0, 'applied': 50.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

