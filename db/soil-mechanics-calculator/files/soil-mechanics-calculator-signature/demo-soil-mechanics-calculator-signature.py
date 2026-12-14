"""Demo program for the Soil Mechanics Calculator Database (soil-mechanics-calculator-signature).
Run: python3 demo-soil-mechanics-calculator-signature.py
The calculator computes from the numbers given.
"""
# soil-mechanics-calculator-signature record 1: What A Soil Mechanics Calculator Is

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
    gamma = inp.get("gamma")
    z = inp.get("z")
    gw = inp.get("gamma_w")
    hw = inp.get("hw")
    if not _is_num(gamma):
        return {"error": "The unit weight must be a number."}
    if not _is_num(z):
        return {"error": "The depth must be a number."}
    if not _is_num(gw):
        return {"error": "The water weight must be a number."}
    if not _is_num(hw):
        return {"error": "The water depth must be a number."}
    if gamma < 0 or z < 0 or gw < 0 or hw < 0:
        return {"error": "The unit weight, the depth, the water weight, and the water depth cannot be negative."}
    sigma = _r5(gamma * z)
    u = _r5(gw * hw)
    eff = _r5(sigma - u)
    return {"gamma": gamma, "z": z, "gamma_w": gw, "hw": hw,
            "sigma": sigma, "pore": u, "effective": eff,
            "ratio": _r5(eff / sigma) if sigma != 0 else 0.0}

def _inputs_phrase(inp):
    return (f"A unit weight of {_fmt(inp.get('gamma'))}, a depth of {_fmt(inp.get('z'))}, "
            f"a water weight of {_fmt(inp.get('gamma_w'))}, and a water depth of {_fmt(inp.get('hw'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total stress is the unit weight times the depth, "
            f"which is {_fmt(res['sigma'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total stress is {_fmt(res['sigma'])} and the pore pressure is {_fmt(res['pore'])}.",
            f"The effective stress is the total stress minus the pore pressure, which is {_fmt(res['effective'])}.",
            f"The ratio of the effective stress to the total stress is {_fmt(res['ratio'])}."]

def alt_line(inp, res):
    return (f"Work the ratio straight from the stresses: {_fmt(res['effective'])} over "
            f"{_fmt(res['sigma'])} is {_fmt(res['ratio'])}, the ratio.")

def alt_agrees(inp, res):
    if res["sigma"] == 0:
        return res["ratio"] == 0.0
    return _r5(res["effective"] / res["sigma"]) == res["ratio"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total stress {_fmt(res['sigma'])}",
            f"pore pressure {_fmt(res['pore'])}",
            f"effective stress {_fmt(res['effective'])}",
            f"ratio {_fmt(res['ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        gamma = rng.randrange(10, 30)
        z = rng.randrange(1, 10)
        gw = rng.randrange(9, 12)
        hw = rng.randrange(0, 5)
        if gamma * z - gw * hw > 50:
            over += 1
    return f"100 seeded soils: {over} with an effective stress above fifty and {100 - over} at or under it."

inputs = {'gamma': 18.0, 'z': 5.0, 'gamma_w': 10.0, 'hw': 2.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

