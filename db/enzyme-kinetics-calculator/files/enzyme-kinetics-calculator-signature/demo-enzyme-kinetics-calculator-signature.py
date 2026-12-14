"""Demo program for the Enzyme Kinetics Calculator Database (enzyme-kinetics-calculator-signature).
Run: python3 demo-enzyme-kinetics-calculator-signature.py
The calculator computes from the numbers given.
"""
# enzyme-kinetics-calculator-signature record 1: What An Enzyme Kinetics Calculator Is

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
    s = inp.get("substrate")
    vmax = inp.get("vmax")
    km = inp.get("km")
    if not _is_num(s) or s < 0:
        return {"error": "The substrate must be a number that is not negative."}
    if not _is_num(vmax) or vmax <= 0:
        return {"error": "The maximum velocity must be a number greater than zero."}
    if not _is_num(km) or km <= 0:
        return {"error": "The Michaelis constant must be a number greater than zero."}
    frac = _r5(s / (km + s))
    return {"substrate": s, "vmax": vmax, "km": km,
            "velocity": _r5(vmax * s / (km + s)),
            "fraction": frac}

def _inputs_phrase(inp):
    return (f"A substrate of {_fmt(inp.get('substrate'))} with a maximum velocity of "
            f"{_fmt(inp.get('vmax'))} and a Michaelis constant of {_fmt(inp.get('km'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The velocity is {_fmt(inp.get('vmax'))} times {_fmt(inp.get('substrate'))} over "
            f"{_fmt(inp.get('km'))} plus {_fmt(inp.get('substrate'))}, which is {_fmt(res['velocity'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The fraction is {_fmt(inp.get('substrate'))} over {_fmt(inp.get('km'))} plus {_fmt(inp.get('substrate'))}, which is {_fmt(res['fraction'])}.",
            f"The velocity is {_fmt(inp.get('vmax'))} times {_fmt(inp.get('substrate'))} over {_fmt(inp.get('km'))} plus {_fmt(inp.get('substrate'))}, which is {_fmt(res['velocity'])}.",
            f"The maximum velocity is {_fmt(inp.get('vmax'))} and the Michaelis constant is {_fmt(inp.get('km'))}."]

def alt_line(inp, res):
    return (f"Work it the other way: the fraction times the maximum velocity is "
            f"{_fmt(res['fraction'])} times {_fmt(inp.get('vmax'))}, which is "
            f"{_fmt(_r5(res['fraction'] * inp.get('vmax')))}, the velocity.")

def alt_agrees(inp, res):
    return _r5(res["fraction"] * inp.get("vmax")) == res["velocity"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"velocity {_fmt(res['velocity'])}",
            f"fraction {_fmt(res['fraction'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        s = (rng.randrange(1, 101)) / 10
        vmax = rng.randrange(10, 100)
        km = (rng.randrange(1, 101)) / 10
        if vmax * s / (km + s) > 50:
            over += 1
    return f"100 seeded enzymes: {over} with a velocity above fifty and {100 - over} at or under it."

inputs = {'substrate': 5, 'vmax': 100, 'km': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

