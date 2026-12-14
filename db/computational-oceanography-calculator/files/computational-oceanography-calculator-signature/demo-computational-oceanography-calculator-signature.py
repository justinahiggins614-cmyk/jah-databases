"""Demo program for the Computational Oceanography Calculator Database (computational-oceanography-calculator-signature).
Run: python3 demo-computational-oceanography-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-oceanography-calculator-signature record 1: What A Computational Oceanography Calculator Is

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

GRAV = 9.81

def calc_compute(inp):
    L = inp.get("L")
    d = inp.get("d")
    if not _is_num(L):
        return {"error": "The wavelength must be a number."}
    if not _is_num(d):
        return {"error": "The depth must be a number."}
    if L <= 0 or d <= 0:
        return {"error": "The wavelength and the depth must both be larger than zero."}
    deep = _r5(math.sqrt(GRAV * L / (2 * math.pi)))
    return {"L": L, "d": d, "deep": deep, "shallow": _r5(math.sqrt(GRAV * d)),
            "wave_number": _r5(2 * math.pi / L), "period": _r5(L / deep)}

def _inputs_phrase(inp):
    return (f"A wavelength of {_fmt(inp.get('L'))} and a depth of {_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The deep celerity is the square root of gravity times the wavelength over two pi, "
            f"which is {_fmt(res['deep'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The wave number is two pi over the wavelength, which is {_fmt(res['wave_number'])}.",
            f"The deep celerity is {_fmt(res['deep'])} and the shallow celerity is {_fmt(res['shallow'])}.",
            f"The period is the wavelength over the deep celerity, which is {_fmt(res['period'])}."]

def alt_line(inp, res):
    return (f"Work the period straight from the inputs: {_fmt(inp.get('L'))} over "
            f"{_fmt(res['deep'])} is {_fmt(res['period'])}, the period.")

def alt_agrees(inp, res):
    return _r5(res["L"] / res["deep"]) == res["period"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"deep {_fmt(res['deep'])}",
            f"shallow {_fmt(res['shallow'])}",
            f"wave number {_fmt(res['wave_number'])}",
            f"period {_fmt(res['period'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        L = rng.randrange(10, 110)
        if math.sqrt(9.81 * L / (2 * math.pi)) > 10:
            over += 1
    return f"100 seeded waves: {over} with a deep celerity above ten and {100 - over} at or under it."

inputs = {'L': 100.0, 'd': 50.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

