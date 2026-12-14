"""Demo program for the Atmospheric Chemistry Calculator Database (atmospheric-chemistry-calculator-signature).
Run: python3 demo-atmospheric-chemistry-calculator-signature.py
The calculator computes from the numbers given.
"""
# atmospheric-chemistry-calculator-signature record 1: What An Atmospheric Chemistry Calculator Is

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
    T = inp.get("T")
    M = inp.get("M")
    z = inp.get("z")
    if not _is_num(T):
        return {"error": "The temperature must be a number."}
    if not _is_num(M):
        return {"error": "The molar mass must be a number."}
    if not _is_num(z):
        return {"error": "The altitude must be a number."}
    if T <= 0 or M <= 0:
        return {"error": "The temperature and the molar mass must both be larger than zero."}
    if z < 0:
        return {"error": "The altitude cannot be negative."}
    H = _r5(8.314 * T / ((M / 1000) * 9.81))
    return {"T": T, "M": M, "z": z, "scale_height": H,
            "ratio": _r5(math.exp(-z / H)), "half_height": _r5(H * math.log(2))}

def _inputs_phrase(inp):
    return (f"A temperature of {_fmt(inp.get('T'))}, a molar mass of {_fmt(inp.get('M'))}, "
            f"and an altitude of {_fmt(inp.get('z'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The scale height is the gas constant times the temperature over the molar mass times gravity, "
            f"which is {_fmt(res['scale_height'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The scale height is {_fmt(res['scale_height'])}.",
            f"The ratio at this altitude is {_fmt(res['ratio'])}.",
            f"The half height is the scale height times the natural log of two, which is {_fmt(res['half_height'])}."]

def alt_line(inp, res):
    return (f"Work the ratio straight from the inputs: the exponential of minus {_fmt(inp.get('z'))} "
            f"over {_fmt(res['scale_height'])} is {_fmt(res['ratio'])}, the ratio.")

def alt_agrees(inp, res):
    return _r5(math.exp(-res["z"] / res["scale_height"])) == res["ratio"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"scale height {_fmt(res['scale_height'])}",
            f"ratio {_fmt(res['ratio'])}",
            f"half height {_fmt(res['half_height'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        T = rng.randrange(200, 300)
        M = rng.randrange(20, 45)
        if 8.314 * T / ((M / 1000) * 9.81) > 8000:
            over += 1
    return f"100 seeded skies: {over} with a scale height above eight thousand and {100 - over} at or under it."

inputs = {'T': 288.0, 'M': 29.0, 'z': 1000.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

