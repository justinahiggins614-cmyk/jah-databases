"""Demo program for the Knot Theory Calculator Database (knot-theory-calculator-signature).
Run: python3 demo-knot-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# knot-theory-calculator-signature record 1: What A Knot Theory Calculator Is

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
    c = inp.get("crossings")
    s = inp.get("seifert_circles")
    mu = inp.get("components")
    if not _is_whole(c) or c < 0:
        return {"error": "The crossings must be a whole number that is not negative."}
    if not _is_whole(s) or s < 1:
        return {"error": "The Seifert circles must be a whole number of one or more."}
    if not _is_whole(mu) or mu < 1:
        return {"error": "The components must be a whole number of one or more."}
    c, s, mu = int(c), int(s), int(mu)
    top = 2 - mu - s + c
    if top < 0 or top % 2 != 0:
        return {"error": "The crossings, circles and components must give a whole genus that is not negative."}
    return {"crossings": c, "seifert_circles": s, "components": mu,
            "seifert_genus": top // 2, "diagram_regions": c + 2,
            "crossings_per_component": _r5(c / mu)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('crossings'))} crossings with "
            f"{_fmt(inp.get('seifert_circles'))} Seifert circles and "
            f"{_fmt(inp.get('components'))} components")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Seifert genus is two minus {_fmt(inp.get('components'))} minus "
            f"{_fmt(inp.get('seifert_circles'))} plus {_fmt(inp.get('crossings'))}, over two, "
            f"which is {_fmt(res['seifert_genus'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"Two minus {_fmt(inp.get('components'))} minus {_fmt(inp.get('seifert_circles'))} plus {_fmt(inp.get('crossings'))} is {_fmt(2 - int(inp.get('components')) - int(inp.get('seifert_circles')) + int(inp.get('crossings')))}.",
            f"Half of that is the Seifert genus, which is {_fmt(res['seifert_genus'])}.",
            f"The diagram regions are {_fmt(inp.get('crossings'))} plus two, which is {_fmt(res['diagram_regions'])}."]

def alt_line(inp, res):
    return (f"Work it back: twice the genus plus the circles plus the components minus two is "
            f"{_fmt(2 * res['seifert_genus'] + res['seifert_circles'] + res['components'] - 2)}, the crossings.")

def alt_agrees(inp, res):
    return 2 * res["seifert_genus"] + res["seifert_circles"] + res["components"] - 2 == res["crossings"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Seifert genus {_fmt(res['seifert_genus'])}",
            f"diagram regions {_fmt(res['diagram_regions'])}",
            f"crossings per component {_fmt(res['crossings_per_component'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(0, 13)
        mu = rng.randrange(1, 3)
        g = rng.randrange(0, 4)
        if 2 - mu + c < 1:
            mu = 1
        s = 2 - mu + c - 2 * g
        if s < 1:
            s = 1 if (2 - mu + c) % 2 == 1 else 2
            g = (2 - mu + c - s) // 2
        if g > 1:
            over += 1
    return f"100 seeded knots: {over} with a Seifert genus over one and {100 - over} at or under it."

inputs = {'crossings': 6, 'seifert_circles': 4, 'components': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

