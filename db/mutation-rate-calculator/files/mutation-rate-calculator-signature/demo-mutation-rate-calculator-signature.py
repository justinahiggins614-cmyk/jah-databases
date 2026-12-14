"""Demo program for the Mutation Rate Calculator Database (mutation-rate-calculator-signature).
Run: python3 demo-mutation-rate-calculator-signature.py
The calculator computes from the numbers given.
"""
# mutation-rate-calculator-signature record 1: What A Mutation Rate Calculator Is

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
    m = inp.get("mutations")
    g = inp.get("generations")
    b = inp.get("bases")
    if not _is_whole(m) or m < 0 or m > 100000:
        return {"error": "The mutations must be a whole number from zero to one hundred thousand."}
    if not _is_whole(g) or g < 1 or g > 10000:
        return {"error": "The generations must be a whole number from one to ten thousand."}
    if not _is_whole(b) or b < 1 or b > 100000000:
        return {"error": "The bases must be a whole number from one to one hundred million."}
    m, g, b = int(m), int(g), int(b)
    return {"mutations": m, "generations": g, "bases": b,
            "mutations_per_generation": _r5(m / g),
            "mutations_per_million_bases": _r5(m / (b / 1000000)),
            "rate": _r5(m / (g * (b / 1000000)))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('mutations'))} mutations over {_fmt(inp.get('generations'))} generations "
            f"across {_fmt(inp.get('bases'))} bases")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The mutations per generation are {_fmt(inp.get('mutations'))} over "
            f"{_fmt(inp.get('generations'))}, which is {_fmt(res['mutations_per_generation'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The mutations per generation are {_fmt(inp.get('mutations'))} over {_fmt(inp.get('generations'))}, which is {_fmt(res['mutations_per_generation'])}.",
            f"The mutations per million bases are {_fmt(inp.get('mutations'))} over {_fmt(inp.get('bases'))} bases in millions, which is {_fmt(res['mutations_per_million_bases'])}.",
            f"The rate is {_fmt(inp.get('mutations'))} over the generations times the bases in millions, which is {_fmt(res['rate'])}."]

def alt_line(inp, res):
    return (f"Work it the other way: the mutations per generation times the generations are "
            f"{_fmt(res['mutations_per_generation'])} times {_fmt(inp.get('generations'))}, which is "
            f"{_fmt(_r5(res['mutations_per_generation'] * inp.get('generations')))}, the mutations.")

def alt_agrees(inp, res):
    return _r5(res["mutations_per_generation"] * inp.get("generations")) == inp.get("mutations")

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mutations per generation {_fmt(res['mutations_per_generation'])}",
            f"mutations per million bases {_fmt(res['mutations_per_million_bases'])}",
            f"rate {_fmt(res['rate'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        m = rng.randrange(10, 110)
        g = rng.randrange(1, 10)
        if m / g > 10:
            over += 1
    return f"100 seeded rates: {over} with more than ten mutations per generation and {100 - over} at or under it."

inputs = {'mutations': 50, 'generations': 10, 'bases': 1000000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

