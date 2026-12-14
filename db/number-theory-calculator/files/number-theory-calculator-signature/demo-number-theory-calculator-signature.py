"""Demo program for the Number Theory Calculator Database (number-theory-calculator-signature).
Run: python3 demo-number-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# number-theory-calculator-signature record 25: A Greater Common Factor

import math, re, random

def _int_ok(v):
    return isinstance(v, int) and not isinstance(v, bool)

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v)
    return str(v)

def _is_prime(n):
    if n < 2:
        return False
    d = 2
    while d * d <= n:
        if n % d == 0:
            return False
        d += 1
    return True

def _totient(n):
    out, x = n, n
    p = 2
    while p * p <= x:
        if x % p == 0:
            while x % p == 0:
                x //= p
            out -= out // p
        p += 1
    if x > 1:
        out -= out // x
    return out

def _divisors(n):
    ds = []
    d = 1
    while d * d <= n:
        if n % d == 0:
            ds.append(d)
            if d * d != n:
                ds.append(n // d)
        d += 1
    return sorted(ds)

def _prime_factors(n):
    fs = []
    d = 2
    while d * d <= n:
        while n % d == 0:
            fs.append(d)
            n //= d
        d += 1
    if n > 1:
        fs.append(n)
    return fs

def calc_compute(inp):
    mode = inp.get("mode")
    a = inp.get("a")
    b = inp.get("b")
    m = inp.get("m")
    if mode == "gcd":
        if not _int_ok(a) or not _int_ok(b) or a < 0 or b < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        if a == 0 and b == 0:
            return {"error": "The greatest common divisor of zero and zero is not defined."}
        g = math.gcd(a, b)
        return {"gcd": g, "answer": g}
    if mode == "lcm":
        if not _int_ok(a) or not _int_ok(b) or a < 0 or b < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        if a == 0 or b == 0:
            return {"lcm": 0, "answer": 0}
        l = a // math.gcd(a, b) * b
        return {"lcm": l, "answer": l}
    if mode == "mod":
        if not _int_ok(a) or not _int_ok(b) or a < 0:
            return {"error": "The number must be a whole number that is not negative."}
        if not _int_ok(b) or b <= 0:
            return {"error": "Division by zero is not allowed."}
        r = a % b
        return {"remainder": r, "answer": r}
    if mode == "powmod":
        if not _int_ok(a) or not _int_ok(b) or not _int_ok(m) or a < 0 or b < 0:
            return {"error": "The base, the power, and the modulus must be whole numbers that are not negative."}
        if m <= 0:
            return {"error": "The modulus must be above zero."}
        r = pow(a, b, m)
        return {"remainder": r, "answer": r}
    if mode == "totient":
        if not _int_ok(a) or a < 1:
            return {"error": "The totient needs a whole number above zero."}
        t = _totient(a)
        return {"totient": t, "answer": t}
    if mode == "is_prime":
        if not _int_ok(a) or a < 0:
            return {"error": "A prime check needs a whole number that is not negative."}
        p = _is_prime(a)
        return {"prime": p, "answer": p}
    if mode == "divisors":
        if not _int_ok(a) or a < 1:
            return {"error": "Divisors need a whole number above zero."}
        ds = _divisors(a)
        return {"divisors": ds, "count": len(ds), "answer": len(ds)}
    if mode == "factorial":
        if not _int_ok(a) or a < 0:
            return {"error": "A factorial needs a whole number that is not negative."}
        if a > 20:
            return {"error": "A factorial above twenty is too large to show."}
        f = math.factorial(a)
        return {"factorial": f, "answer": f}
    if mode == "prime_factors":
        if not _int_ok(a) or a < 2:
            return {"error": "Prime factors need a whole number above one."}
        fs = _prime_factors(a)
        return {"factors": fs, "count": len(fs), "answer": len(fs)}
    if mode == "coprime":
        if not _int_ok(a) or not _int_ok(b) or a < 0 or b < 0:
            return {"error": "Both numbers must be whole numbers that are not negative."}
        g = math.gcd(a, b)
        return {"coprime": g == 1, "gcd": g}
    if mode == "perfect":
        if not _int_ok(a) or a < 1:
            return {"error": "A perfect check needs a whole number above zero."}
        s = sum(_divisors(a)[:-1]) if a > 1 else 0
        return {"perfect": s == a, "divisor_sum": s, "answer": s}
    if mode == "inverse":
        if not _int_ok(a) or not _int_ok(m) or a < 0:
            return {"error": "The number and the modulus must be whole numbers that are not negative."}
        if m <= 1:
            return {"error": "The modulus must be above one."}
        if math.gcd(a, m) != 1:
            return {"error": "No modular inverse exists: the number and the modulus share a factor."}
        x = pow(a, -1, m)
        return {"inverse": x, "answer": x}
    return {"error": "Mode must be gcd, lcm, mod, powmod, totient, is_prime, divisors, factorial, prime_factors, coprime, perfect, or inverse."}

def _set_str(vals):
    return "{" + ", ".join(_fmt(v) for v in vals) + "}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    a, b, m = inp.get("a"), inp.get("b"), inp.get("m")
    if mode == "gcd":
        return f"The greatest common divisor of {_fmt(a)} and {_fmt(b)} is {_fmt(res['gcd'])}."
    if mode == "lcm":
        return f"The least common multiple of {_fmt(a)} and {_fmt(b)} is {_fmt(res['lcm'])}."
    if mode == "mod":
        return f"{_fmt(a)} divided by {_fmt(b)} leaves {_fmt(res['remainder'])}."
    if mode == "powmod":
        return f"{_fmt(a)} to the {_fmt(b)} divided by {_fmt(m)} leaves {_fmt(res['remainder'])}."
    if mode == "totient":
        return f"Euler totient of {_fmt(a)} is {_fmt(res['totient'])}."
    if mode == "is_prime":
        return f"{_fmt(a)} is prime: {_fmt(res['prime'])}."
    if mode == "divisors":
        return f"{_fmt(a)} has {_fmt(res['count'])} divisors: {_fmt(res['divisors'])}."
    if mode == "factorial":
        return f"{_fmt(a)} factorial is {_fmt(res['factorial'])}."
    if mode == "prime_factors":
        return f"{_fmt(a)} = " + " times ".join(_fmt(f) for f in res["factors"]) + "."
    if mode == "coprime":
        if res["coprime"]:
            return f"The greatest common divisor of {_fmt(a)} and {_fmt(b)} is 1: they are coprime."
        return f"The greatest common divisor of {_fmt(a)} and {_fmt(b)} is {_fmt(res['gcd'])}: they are not coprime."
    if mode == "perfect":
        if res["perfect"]:
            return f"{_fmt(a)} is a perfect number: its proper divisors sum to {_fmt(res['divisor_sum'])}."
        return f"{_fmt(a)} is not a perfect number: its proper divisors sum to {_fmt(res['divisor_sum'])}."
    if mode == "inverse":
        return f"The modular inverse of {_fmt(a)} under {_fmt(m)} is {_fmt(res['inverse'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    a, b, m = inp.get("a"), inp.get("b"), inp.get("m")
    if mode == "gcd":
        return f"gcd({_fmt(a)}, {_fmt(b)}) = {_fmt(res['gcd'])}."
    if mode == "lcm":
        return f"lcm({_fmt(a)}, {_fmt(b)}) = {_fmt(res['lcm'])}."
    if mode == "mod":
        return f"{_fmt(a)} divided by {_fmt(b)} leaves {_fmt(res['remainder'])}."
    if mode == "powmod":
        return f"{_fmt(a)} to the {_fmt(b)} divided by {_fmt(m)} leaves {_fmt(res['remainder'])}."
    if mode == "totient":
        return f"Euler totient of {_fmt(a)} is {_fmt(res['totient'])}."
    if mode == "is_prime":
        return f"{_fmt(a)} is prime: {_fmt(res['prime'])}."
    if mode == "divisors":
        return f"{_fmt(a)} has {_fmt(res['count'])} divisors."
    if mode == "factorial":
        return f"{_fmt(a)}! = {_fmt(res['factorial'])}."
    if mode == "prime_factors":
        return f"{_fmt(a)} = " + " times ".join(_fmt(f) for f in res["factors"]) + "."
    if mode == "coprime":
        return f"gcd({_fmt(a)}, {_fmt(b)}) = {_fmt(res['gcd'])}."
    if mode == "perfect":
        return f"The proper divisors of {_fmt(a)} sum to {_fmt(res['divisor_sum'])}."
    if mode == "inverse":
        return f"{_fmt(a)} times {_fmt(res['inverse'])} leaves 1 when divided by {_fmt(m)}."
    return "No equation."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode in ("gcd", "lcm", "coprime"):
        bad = inp.get("a") if (not _int_ok(inp.get("a")) or inp.get("a") < 0) else inp.get("b")
    elif mode == "mod":
        bad = inp.get("a") if (not _int_ok(inp.get("a")) or inp.get("a") < 0) else inp.get("b")
    elif mode == "powmod":
        if not _int_ok(inp.get("a")) or inp.get("a") < 0:
            bad = inp.get("a")
        elif not _int_ok(inp.get("b")) or inp.get("b") < 0:
            bad = inp.get("b")
        else:
            bad = inp.get("m")
    elif mode == "inverse":
        bad = inp.get("a") if (not _int_ok(inp.get("a")) or inp.get("a") < 0) else inp.get("m")
    else:
        bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    a, b = inp.get("a"), inp.get("b")
    lines = []
    x, y = a, b
    while y:
        lines.append(f"{_fmt(x)} divided by {_fmt(y)} leaves {_fmt(x % y)}.")
        x, y = y, x % y
    lines.append(f"The last non-zero remainder is {_fmt(res['gcd'])}.")
    return lines

def alt_line(inp, res):
    a, b = inp.get("a"), inp.get("b")
    fa = _prime_factors(a)
    fb = _prime_factors(b)
    common = []
    ta, tb = list(fa), list(fb)
    for f in list(ta):
        if f in tb:
            common.append(f)
            tb.remove(f)
    prod = 1
    for f in common:
        prod *= f
    return f"{_fmt(a)} and {_fmt(b)} share the factors " + ", ".join(_fmt(f) for f in common) + f": their product is {_fmt(prod)}."

def alt_agrees(inp, res):
    a, b = inp.get("a"), inp.get("b")
    fa = _prime_factors(a)
    fb = _prime_factors(b)
    common = []
    tb = list(fb)
    for f in list(fa):
        if f in tb:
            common.append(f)
            tb.remove(f)
    prod = 1
    for f in common:
        prod *= f
    return prod == res["gcd"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("gcd", "lcm", "remainder", "totient", "prime", "divisors", "count",
              "factorial", "factors", "coprime", "perfect", "divisor_sum", "inverse", "answer"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 100)
        b = rng.randrange(1, 100)
        if math.gcd(a, b) > 10:
            over += 1
    return f"100 number theory pairs: {over} with a greatest common divisor over 10 and {100 - over} at or under it."

inputs = {'mode': 'gcd', 'a': 84, 'b': 120}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

