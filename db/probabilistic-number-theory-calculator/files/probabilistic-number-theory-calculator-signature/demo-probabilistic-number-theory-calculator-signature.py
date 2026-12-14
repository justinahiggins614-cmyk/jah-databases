"""Demo program for the Probabilistic Number Theory Calculator Database (probabilistic-number-theory-calculator-signature).
Run: python3 demo-probabilistic-number-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# probabilistic-number-theory-calculator-signature record 1: What A Probabilistic Number Theory Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    trials = inp.get('trials')
    if not _is_whole(trials) or trials < 1 or trials > 1000:
        return {"error": 'The trials must be a whole number from one to one thousand.'}
    lx = math.log(x)
    est = _r5(x / lx)
    prob = _r5(1 / lx)
    hits = _r5(trials / lx)
    omega = _r5(math.log(lx))
    return {"x": int(x), "trials": int(trials),
            "expected_primes": est, "prime_probability": prob,
            "expected_hits": hits, "omega_estimate": omega}
def _inputs_phrase(inp):
    return f"a probabilistic number theory of {_fmt(inp.get('x'))} with {_fmt(inp.get('trials'))} trials" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The expected primes are {_fmt(inp.get('x'))} over the natural log of {_fmt(inp.get('x'))}, which is {_fmt(res['expected_primes'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The expected primes are {_fmt(inp.get('x'))} over the natural log, which is {_fmt(res['expected_primes'])}." , f"The prime probability is one over the natural log, which is {_fmt(res['prime_probability'])}." , f"The omega estimate is the log of the natural log, which is {_fmt(res['omega_estimate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the expected hits times the number over the trials is {_fmt(_r5(res['expected_hits'] * res['x'] / res['trials']))}, which is the expected primes." 
def alt_agrees(inp, res):
    return abs(res["expected_hits"] * res["x"] / res["trials"] - res["expected_primes"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"expected primes {_fmt(res['expected_primes'])}", f"prime probability {_fmt(res['prime_probability'])}", f"expected hits {_fmt(res['expected_hits'])}", f"omega estimate {_fmt(res['omega_estimate'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(10, 1000001)
        trials = rng.randrange(1, 1001)
        r = calc_compute(dict(x=x, trials=trials))
        if r.get('expected_primes', 0) > 21.71472:
            over += 1
    return f'100 seeded probabilistic Number Theory Calculators: {over} with a expected primes over {_fmt(21.71472)} and {100 - over} at or under it.'

inputs = {'x': 100, 'trials': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

