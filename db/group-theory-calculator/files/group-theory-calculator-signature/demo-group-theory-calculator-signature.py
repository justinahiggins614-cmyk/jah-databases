"""Demo program for the Group Theory Calculator Database (group-theory-calculator-signature).
Run: python3 demo-group-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# group-theory-calculator-signature record 1: What A Group Theory Calculator Is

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

def _phi(n):
    # Count of numbers from one to n that share no common divisor with n.
    c = 0
    for i in range(1, n + 1):
        if math.gcd(i, n) == 1:
            c += 1
    return c

def _phi_factor(n):
    # Same count, by the prime-factor product formula (a second route).
    if n <= 0:
        return 0
    m = n
    result = n
    p = 2
    while p * p <= m:
        if m % p == 0:
            while m % p == 0:
                m //= p
            result -= result // p
        p += 1 if p == 2 else 2
    if m > 1:
        result -= result // m
    return result

def _is_prime(n):
    if not _is_whole(n) or n < 2:
        return False
    n = int(n)
    if n == 2:
        return True
    if n % 2 == 0:
        return False
    d = 3
    while d * d <= n:
        if n % d == 0:
            return False
        d += 2
    return True

def _divisor_count(n):
    c = 0
    d = 1
    while d * d <= n:
        if n % d == 0:
            c += 1 if d * d == n else 2
        d += 1
    return c

def _element_order_loop(n, a):
    # Same order by repeated addition: the second way.
    if a == 0:
        return 1
    cur = 0
    for k in range(1, n + 1):
        cur = (cur + a) % n
        if cur == 0:
            return k
    return n

def calc_compute(inp):
    n = inp.get("group_order")
    a = inp.get("element")
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The group order must be a whole number from one to one hundred."}
    if not _is_whole(a) or a < 0 or a >= n:
        return {"error": "The element must be a whole number from zero to one less than the group order."}
    n = int(n)
    a = int(a)
    eo = n // math.gcd(n, a)
    return {"group_order": n, "element": a, "element_order": eo,
            "generators": _phi(n), "subgroups": _divisor_count(n),
            "inverse": (-a) % n, "is_generator": eo == n}

def _inputs_phrase(inp):
    return (f"group order {_fmt(inp.get('group_order'))} with element "
            f"{_fmt(inp.get('element'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The order of element {_fmt(inp.get('element'))} in the cyclic "
            f"group of order {_fmt(inp.get('group_order'))} is "
            f"{_fmt(res['element_order'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The generators are {_fmt(res['generators'])}.",
            f"The subgroups are {_fmt(res['subgroups'])}.",
            f"The element order is {_fmt(res['element_order'])}, and its inverse is {_fmt(res['inverse'])}."]

def alt_line(inp, res):
    return (f"Add the element to itself again and again: the first return to "
            f"zero comes after {_fmt(res['element_order'])} additions.")

def alt_agrees(inp, res):
    return _element_order_loop(int(inp.get("group_order")), int(inp.get("element"))) == res["element_order"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"group order {_fmt(res['group_order'])}",
            f"element {_fmt(res['element'])}",
            f"element order {_fmt(res['element_order'])}",
            f"generators {_fmt(res['generators'])}",
            f"subgroups {_fmt(res['subgroups'])}",
            f"inverse {_fmt(res['inverse'])}",
            f"generator {_fmt(res['is_generator'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 101)
        a = rng.randrange(0, n)
        if n // math.gcd(n, a) > 10:
            over += 1
    return f"100 seeded group elements: {over} with an element order over 10 and {100 - over} at or under it."

inputs = {'group_order': 12, 'element': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

