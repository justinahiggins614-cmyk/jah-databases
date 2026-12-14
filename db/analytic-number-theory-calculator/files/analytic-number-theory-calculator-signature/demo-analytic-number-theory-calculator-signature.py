"""Demo program for the Analytic Number Theory Calculator Database (analytic-number-theory-calculator-signature).
Run: python3 demo-analytic-number-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# analytic-number-theory-calculator-signature record 1: What An Analytic Number Theory Calculator Is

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
    x = inp.get('x')
    if not _is_whole(x) or x < 10 or x > 1000000:
        return {"error": 'The number must be a whole number from ten to one million.'}
    base = inp.get('base')
    if not _is_whole(base) or base < 2 or base > 40:
        return {"error": 'The base must be a whole number from two to forty.'}
    terms = inp.get('terms')
    if not _is_whole(terms) or terms < 1 or terms > 100:
        return {"error": 'The terms must be a whole number from one to one hundred.'}
    lx = _r5(math.log(x))
    est = _r5(x / math.log(x))
    zeta = _r5(sum(1 / (k ** base) for k in range(1, terms + 1)))
    dens = _r5(1 / math.log(x))
    return {"x": int(x), "base": int(base), "terms": int(terms),
            "prime_estimate": est, "log_x": lx,
            "zeta_partial": zeta, "prime_density": dens}
def _inputs_phrase(inp):
    return f"an analytic number theory of {_fmt(inp.get('x'))}, base {_fmt(inp.get('base'))}, and {_fmt(inp.get('terms'))} terms" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The prime estimate is {_fmt(inp.get('x'))} over the natural log of {_fmt(inp.get('x'))}, which is {_fmt(res['prime_estimate'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The natural log is {_fmt(res['log_x'])}." , f"The prime estimate is {_fmt(inp.get('x'))} over {_fmt(res['log_x'])}, which is {_fmt(res['prime_estimate'])}." , f"The zeta partial sum is the sum of one over each k to the base, which is {_fmt(res['zeta_partial'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the prime estimate times the natural log is {_fmt(_r5(res['prime_estimate'] * res['log_x']))}, which is the number." 
def alt_agrees(inp, res):
    return abs(res["prime_estimate"] * res["log_x"] - res["x"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"prime estimate {_fmt(res['prime_estimate'])}", f"log x {_fmt(res['log_x'])}", f"zeta partial {_fmt(res['zeta_partial'])}", f"prime density {_fmt(res['prime_density'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(10, 1000001)
        base = rng.randrange(2, 41)
        terms = rng.randrange(1, 101)
        r = calc_compute(dict(x=x, base=base, terms=terms))
        if r.get('prime_estimate', 0) > 21.71472:
            over += 1
    return f'100 seeded analytic Number Theory Calculators: {over} with a prime estimate over {_fmt(21.71472)} and {100 - over} at or under it.'

inputs = {'x': 100, 'base': 4, 'terms': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

