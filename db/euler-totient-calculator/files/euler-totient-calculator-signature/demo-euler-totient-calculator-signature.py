"""Demo program for the Euler Totient Calculator Database (euler-totient-calculator-signature).
Run: python3 demo-euler-totient-calculator-signature.py
The calculator computes from the numbers given.
"""
# euler-totient-calculator-signature record 1: What An Euler Totient Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def _factorize(n):
    fac = {}
    m = n
    d = 2
    while d * d <= m:
        while m % d == 0:
            fac[d] = fac.get(d, 0) + 1
            m //= d
        d += 1 if d == 2 else 2
    if m > 1:
        fac[m] = fac.get(m, 0) + 1
    return fac

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The number must be a whole number from one to one million."}
    n = int(n)
    fac = _factorize(n)
    phi = n
    for p in fac:
        phi -= phi // p
    return {"n": n, "totient": phi, "distinct_primes": len(fac),
            "non_coprime": n - phi}

def _inputs_phrase(inp):
    return (f"Counting the totient of {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the totient of {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['totient'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The number has {_fmt(res['distinct_primes'])} distinct prime factors.",
            f"Each prime factor removes its share of the numbers below {_fmt(inp.get('n'))}.",
            f"What is left is {_fmt(res['totient'])} numbers with no common factor, and {_fmt(res['non_coprime'])} share a factor."]

def alt_line(inp, res):
    n = int(inp.get("n"))
    alt = sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1)
    return f"Count again one number at a time: {alt} numbers share no factor."

def alt_agrees(inp, res):
    n = int(inp.get("n"))
    return sum(1 for k in range(1, n + 1) if math.gcd(k, n) == 1) == res["totient"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"totient {_fmt(res['totient'])}",
            f"distinct primes {_fmt(res['distinct_primes'])}",
            f"non-coprime count {_fmt(res['non_coprime'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 101)
        if calc_compute({"n": n})["totient"] > 10:
            over += 1
    return f"100 seeded numbers: {over} with a totient over 10 and {100 - over} at or under it."

inputs = {'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

