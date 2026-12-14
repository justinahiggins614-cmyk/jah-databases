"""Demo program for the Diffraction Calculator Database (diffraction-calculator-signature).
Run: python3 demo-diffraction-calculator-signature.py
The calculator computes from the numbers given.
"""
# diffraction-calculator-signature record 1: What A Diffraction Calculator Is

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
    lam = inp.get("wavelength_nm")
    d = inp.get("spacing_nm")
    n = inp.get("order")
    if not _is_num(lam) or lam < 0:
        return {"error": "The wavelength must be a number that is not negative."}
    if not _is_num(d) or d <= 0:
        return {"error": "The spacing must be a number greater than zero."}
    if not _is_whole(n) or n < 1 or n > 10:
        return {"error": "The order must be a whole number from one to ten."}
    n = int(n)
    s = _r5(n * lam / (2 * d))
    if s > 1:
        return {"error": "The order times the wavelength cannot be more than twice the spacing."}
    return {"wavelength_nm": lam, "spacing_nm": d, "order": n,
            "sine_theta": s,
            "theta_degrees": _r5(math.degrees(math.asin(s))),
            "spacing_ratio": _r5(lam / d)}

def _inputs_phrase(inp):
    return (f"A wavelength of {_fmt(inp.get('wavelength_nm'))} nanometres on a spacing of "
            f"{_fmt(inp.get('spacing_nm'))} nanometres at order {_fmt(inp.get('order'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The sine of the angle is the order times the wavelength over twice the spacing, "
            f"which is {_fmt(res['sine_theta'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The sine of the angle is {_fmt(inp.get('order'))} times {_fmt(inp.get('wavelength_nm'))} over twice {_fmt(inp.get('spacing_nm'))}, which is {_fmt(res['sine_theta'])}.",
            f"The angle is the inverse sine of {_fmt(res['sine_theta'])}, which is {_fmt(res['theta_degrees'])} degrees.",
            f"The spacing ratio is {_fmt(inp.get('wavelength_nm'))} over {_fmt(inp.get('spacing_nm'))}, which is {_fmt(res['spacing_ratio'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: twice the spacing times the sine is "
            f"twice {_fmt(inp.get('spacing_nm'))} times {_fmt(res['sine_theta'])}, which is "
            f"{_fmt(_r5(2 * inp.get('spacing_nm') * res['sine_theta']))}, the order times the wavelength.")

def alt_agrees(inp, res):
    return _r5(2 * inp.get("spacing_nm") * res["sine_theta"]) == _r5(inp.get("order") * inp.get("wavelength_nm"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"sine of the angle {_fmt(res['sine_theta'])}",
            f"angle {_fmt(res['theta_degrees'])} degrees",
            f"spacing ratio {_fmt(res['spacing_ratio'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lam = rng.randrange(1, 11) / 100
        d = rng.randrange(10, 50) / 100
        n = rng.randrange(1, 3)
        if n * lam / (2 * d) > 0.25:
            over += 1
    return f"100 seeded diffractions: {over} with a sine above a quarter and {100 - over} at or under it."

inputs = {'wavelength_nm': 0.05, 'spacing_nm': 0.2, 'order': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

