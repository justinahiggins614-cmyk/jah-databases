"""Demo program for the Möbius Function Calculator Database (m-bius-function-calculator-signature).
Run: python3 demo-m-bius-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# m-bius-function-calculator-signature record 1: What A Möbius Function Calculator Is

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

def _alt_mobius(n):
    if n == 1:
        return 1
    m = n
    primes = []
    d = 2
    while d * d <= m:
        if m % d == 0:
            primes.append(d)
            m //= d
            if m % d == 0:
                return 0
        d += 1
    if m > 1:
        primes.append(m)
    return -1 if len(primes) % 2 else 1

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The number must be a whole number from one to one million."}
    n = int(n)
    fac = _factorize(n)
    if any(e >= 2 for e in fac.values()):
        mu = 0
    else:
        mu = -1 if len(fac) % 2 else 1
    return {"n": n, "mobius": mu, "distinct_primes": len(fac),
            "squarefree": all(e == 1 for e in fac.values())}

def _inputs_phrase(inp):
    return (f"Counting the Mobius value of {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the Mobius value of {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['mobius'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The number has {_fmt(res['distinct_primes'])} distinct prime factors.",
            f"A squared prime factor would make the value zero; here the number is squarefree: {_fmt(res['squarefree'])}.",
            f"With {_fmt(res['distinct_primes'])} distinct primes the Mobius value is {_fmt(res['mobius'])}."]

def alt_line(inp, res):
    return (f"Count again by dividing by every whole number in turn: "
            f"{_fmt(_alt_mobius(int(inp.get('n'))))}.")

def alt_agrees(inp, res):
    return _alt_mobius(int(inp.get("n"))) == res["mobius"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Mobius value {_fmt(res['mobius'])}",
            f"distinct primes {_fmt(res['distinct_primes'])}",
            f"squarefree {_fmt(res['squarefree'])}"]

def seeded_hundred():
    rng = random.Random(7)
    zero = 0
    for _ in range(100):
        n = rng.randrange(1, 51)
        if calc_compute({"n": n})["mobius"] == 0:
            zero += 1
    return f"100 seeded numbers: {zero} with a Mobius value of zero and {100 - zero} not zero."

inputs = {'n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

