"""Demo program for the Carmichael Function Calculator Database (carmichael-function-calculator-signature).
Run: python3 demo-carmichael-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# carmichael-function-calculator-signature record 1: What A Carmichael Function Calculator Is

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

def _lcm(a, b):
    return a * b // math.gcd(a, b)

def _alt_carmichael(n):
    if n == 1:
        return 1
    t = 1
    while True:
        ok = True
        for a in range(1, n):
            if math.gcd(a, n) == 1 and pow(a, t, n) != 1:
                ok = False
                break
        if ok:
            return t
        t += 1

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The number must be a whole number from one to one million."}
    n = int(n)
    if n == 1:
        return {"n": 1, "carmichael": 1, "totient": 1, "prime_powers": 0}
    fac = _factorize(n)
    lam = 1
    for p, e in fac.items():
        if p == 2 and e >= 3:
            part = 2 ** (e - 2)
        else:
            part = (p - 1) * (p ** (e - 1))
        lam = _lcm(lam, part)
    phi = n
    for p in fac:
        phi -= phi // p
    return {"n": n, "carmichael": lam, "totient": phi,
            "prime_powers": len(fac)}

def _inputs_phrase(inp):
    return (f"Counting the Carmichael value of {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the Carmichael value of {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['carmichael'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The number splits into {_fmt(res['prime_powers'])} prime powers.",
            f"Each prime power gives its own exponent, and the least common multiple of those exponents is {_fmt(res['carmichael'])}.",
            f"The totient is {_fmt(res['totient'])}, and the Carmichael value divides it."]

def alt_line(inp, res):
    return (f"Try the exponents one by one: "
            f"{_fmt(_alt_carmichael(int(inp.get('n'))))} is the first that works.")

def alt_agrees(inp, res):
    return _alt_carmichael(int(inp.get("n"))) == res["carmichael"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Carmichael value {_fmt(res['carmichael'])}",
            f"totient {_fmt(res['totient'])}",
            f"prime powers {_fmt(res['prime_powers'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 101)
        if calc_compute({"n": n})["carmichael"] > 10:
            over += 1
    return f"100 seeded numbers: {over} with a Carmichael value over 10 and {100 - over} at or under it."

inputs = {'n': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

