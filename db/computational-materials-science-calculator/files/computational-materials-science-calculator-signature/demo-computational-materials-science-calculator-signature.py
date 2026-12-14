"""Demo program for the Computational Materials Science Calculator Database (computational-materials-science-calculator-signature).
Run: python3 demo-computational-materials-science-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-materials-science-calculator-signature record 1: What A Computational Materials Science Calculator Is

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
    n = inp.get("n")
    lam = inp.get("lambda")
    theta = inp.get("theta")
    if not _is_num(n) or (isinstance(n, float) and not n.is_integer()):
        return {"error": "The order must be a whole number of at least one."}
    if n < 1:
        return {"error": "The order must be a whole number of at least one."}
    if not _is_num(lam):
        return {"error": "The wavelength must be a number."}
    if not _is_num(theta):
        return {"error": "The angle must be a number."}
    if lam <= 0:
        return {"error": "The wavelength must be larger than zero."}
    if theta <= 0 or theta > 90:
        return {"error": "The angle must lie between zero and ninety degrees."}
    s = math.sin(math.radians(theta))
    d = _r5(n * lam / (2 * s))
    return {"n": n, "lambda": lam, "theta": theta, "spacing": d, "sin_theta": _r5(s),
            "twice_spacing": _r5(2 * d), "path_difference": _r5(n * lam)}

def _inputs_phrase(inp):
    return (f"An order of {_fmt(inp.get('n'))}, a wavelength of {_fmt(inp.get('lambda'))}, "
            f"and an angle of {_fmt(inp.get('theta'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The lattice spacing is the order times the wavelength over twice the sine of the angle, "
            f"which is {_fmt(res['spacing'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sine of the angle is {_fmt(res['sin_theta'])}.",
            f"The spacing is {_fmt(res['spacing'])} and twice the spacing is {_fmt(res['twice_spacing'])}.",
            f"The path difference is the order times the wavelength, which is {_fmt(res['path_difference'])}."]

def alt_line(inp, res):
    return (f"Work the path difference straight from the inputs: {_fmt(inp.get('n'))} times "
            f"{_fmt(inp.get('lambda'))} is {_fmt(res['path_difference'])}, the path difference.")

def alt_agrees(inp, res):
    return _r5(res["n"] * res["lambda"]) == res["path_difference"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"spacing {_fmt(res['spacing'])}",
            f"sine of angle {_fmt(res['sin_theta'])}",
            f"twice spacing {_fmt(res['twice_spacing'])}",
            f"path difference {_fmt(res['path_difference'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 4)
        lam = rng.randrange(1, 4)
        theta = rng.randrange(10, 80)
        s = math.sin(math.radians(theta))
        if n * lam / (2 * s) > 2:
            over += 1
    return f"100 seeded crystals: {over} with a spacing above two and {100 - over} at or under it."

inputs = {'n': 2, 'lambda': 1.54, 'theta': 30.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

