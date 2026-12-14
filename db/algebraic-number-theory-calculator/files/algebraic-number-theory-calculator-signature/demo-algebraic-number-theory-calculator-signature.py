"""Demo program for the Algebraic Number Theory Calculator Database (algebraic-number-theory-calculator-signature).
Run: python3 demo-algebraic-number-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# algebraic-number-theory-calculator-signature record 1: What An Algebraic Number Theory Calculator Is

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
    discriminant = inp.get('discriminant')
    if not _is_whole(discriminant) or discriminant < 1 or discriminant > 1000:
        return {"error": 'The discriminant must be a whole number from one to one thousand.'}
    degree = inp.get('degree')
    if not _is_whole(degree) or degree < 1 or degree > 20:
        return {"error": 'The degree must be a whole number from one to twenty.'}
    primes = inp.get('primes')
    if not _is_whole(primes) or primes < 1 or primes > 100:
        return {"error": 'The primes must be a whole number from one to one hundred.'}
    mink = _r5(math.sqrt(discriminant))
    norm = discriminant * degree
    dens = _r5(primes / discriminant)
    return {"discriminant": int(discriminant), "degree": int(degree),
            "primes": int(primes), "minkowski_bound": mink,
            "field_discriminant": int(discriminant),
            "norm_bound": norm, "prime_density": dens}
def _inputs_phrase(inp):
    return f"an algebraic number theory of discriminant {_fmt(inp.get('discriminant'))}, degree {_fmt(inp.get('degree'))}, and {_fmt(inp.get('primes'))} primes" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The minkowski bound is the square root of {_fmt(inp.get('discriminant'))}, which is {_fmt(res['minkowski_bound'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The minkowski bound is the square root of {_fmt(inp.get('discriminant'))}, which is {_fmt(res['minkowski_bound'])}." , f"The norm bound is {_fmt(inp.get('discriminant'))} times {_fmt(inp.get('degree'))}, which is {_fmt(res['norm_bound'])}." , f"The prime density is {_fmt(inp.get('primes'))} over {_fmt(inp.get('discriminant'))}, which is {_fmt(res['prime_density'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the minkowski bound squared is {_fmt(_r5(res['minkowski_bound'] * res['minkowski_bound']))}, which is the discriminant." 
def alt_agrees(inp, res):
    return abs(res["minkowski_bound"] * res["minkowski_bound"] - res["discriminant"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"minkowski bound {_fmt(res['minkowski_bound'])}", f"field discriminant {_fmt(res['field_discriminant'])}", f"norm bound {_fmt(res['norm_bound'])}", f"prime density {_fmt(res['prime_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        discriminant = rng.randrange(1, 1001)
        degree = rng.randrange(1, 21)
        primes = rng.randrange(1, 101)
        r = calc_compute(dict(discriminant=discriminant, degree=degree, primes=primes))
        if r.get('minkowski_bound', 0) > 8.94427:
            over += 1
    return f'100 seeded algebraic Number Theory Calculators: {over} with a minkowski bound over {_fmt(8.94427)} and {100 - over} at or under it.'

inputs = {'discriminant': 80, 'degree': 2, 'primes': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

