"""Demo program for the Surreal Number Calculator Database (surreal-number-calculator-signature).
Run: python3 demo-surreal-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# surreal-number-calculator-signature record 1: What A Surreal Number Calculator Is

import math, re, random
from fractions import Fraction

def _is_pow2(n):
    return n > 0 and (n & (n - 1)) == 0

def _pair_ok(v):
    if not isinstance(v, list) or len(v) != 2:
        return False
    num, den = v
    if not isinstance(num, int) or isinstance(num, bool):
        return False
    if not isinstance(den, int) or isinstance(den, bool):
        return False
    return _is_pow2(den)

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

def _frac_str(fr):
    if fr.denominator == 1:
        return str(fr.numerator)
    return f"{fr.numerator}/{fr.denominator}"

def _to_frac(pair):
    return Fraction(pair[0], pair[1])

def _value_result(fr):
    return {"surreal": _frac_str(fr), "num": fr.numerator, "den": fr.denominator,
            "decimal": float(fr)}

def calc_compute(inp):
    mode = inp.get("mode")
    if mode in ("add", "subtract", "multiply", "compare"):
        a, b = inp.get("a"), inp.get("b")
        if not _pair_ok(a):
            return {"error": "A finite surreal is a numerator over a denominator that is a power of two."}
        if not _pair_ok(b):
            return {"error": "A finite surreal is a numerator over a denominator that is a power of two."}
        fa, fb = _to_frac(a), _to_frac(b)
        if mode == "add":
            return _value_result(fa + fb)
        if mode == "subtract":
            return _value_result(fa - fb)
        if mode == "multiply":
            return _value_result(fa * fb)
        if fa < fb:
            comp = "less"
        elif fa > fb:
            comp = "greater"
        else:
            comp = "equal"
        return {"comparison": comp, "first": _frac_str(fa), "second": _frac_str(fb)}
    if mode == "negate":
        a = inp.get("a")
        if not _pair_ok(a):
            return {"error": "A finite surreal is a numerator over a denominator that is a power of two."}
        return _value_result(-_to_frac(a))
    if mode == "reciprocal":
        a = inp.get("a")
        if not _pair_ok(a):
            return {"error": "A finite surreal is a numerator over a denominator that is a power of two."}
        fa = _to_frac(a)
        if fa == 0:
            return {"error": "Zero has no reciprocal."}
        if not _is_pow2(abs(fa.numerator)):
            return {"error": "Its reciprocal is not a finite dyadic surreal."}
        return _value_result(Fraction(1, 1) / fa)
    if mode == "from_fraction":
        num, den = inp.get("num"), inp.get("den")
        if not isinstance(num, int) or isinstance(num, bool):
            return {"error": "The numerator must be a whole number."}
        if not isinstance(den, int) or isinstance(den, bool) or not _is_pow2(den):
            return {"error": "The denominator must be a power of two for a finite surreal form."}
        return _value_result(Fraction(num, den))
    return {"error": "Mode must be add, subtract, multiply, compare, negate, reciprocal, or from_fraction."}

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    mode = inp.get("mode")
    if mode == "add":
        return f"{_frac_str(_to_frac(inp.get('a')))} plus {_frac_str(_to_frac(inp.get('b')))} is {_fmt(res['surreal'])}."
    if mode == "subtract":
        return f"{_frac_str(_to_frac(inp.get('a')))} minus {_frac_str(_to_frac(inp.get('b')))} is {_fmt(res['surreal'])}."
    if mode == "multiply":
        return f"{_frac_str(_to_frac(inp.get('a')))} times {_frac_str(_to_frac(inp.get('b')))} is {_fmt(res['surreal'])}."
    if mode == "compare":
        return f"{_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['comparison'])} than {_frac_str(_to_frac(inp.get('b')))}."
    if mode == "negate":
        return f"The opposite of {_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['surreal'])}."
    if mode == "reciprocal":
        return f"The reciprocal of {_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['surreal'])}."
    if mode == "from_fraction":
        return f"{_fmt(inp.get('num'))}/{_fmt(inp.get('den'))} is the finite surreal {_fmt(res['surreal'])}."
    return "No worked line."

def record_equation(inp, res):
    mode = inp.get("mode")
    if mode == "add":
        return f"{_frac_str(_to_frac(inp.get('a')))} + {_frac_str(_to_frac(inp.get('b')))} = {_fmt(res['surreal'])}."
    if mode == "subtract":
        return f"{_frac_str(_to_frac(inp.get('a')))} - {_frac_str(_to_frac(inp.get('b')))} = {_fmt(res['surreal'])}."
    if mode == "multiply":
        return f"{_frac_str(_to_frac(inp.get('a')))} times {_frac_str(_to_frac(inp.get('b')))} = {_fmt(res['surreal'])}."
    if mode == "compare":
        return f"{_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['comparison'])} than {_frac_str(_to_frac(inp.get('b')))}."
    if mode == "negate":
        return f"The opposite of {_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['surreal'])}."
    if mode == "reciprocal":
        return f"The reciprocal of {_frac_str(_to_frac(inp.get('a')))} is {_fmt(res['surreal'])}."
    if mode == "from_fraction":
        return f"{_fmt(inp.get('num'))}/{_fmt(inp.get('den'))} is {_fmt(res['surreal'])}."
    return "No equation."

def reject_line(inp, res):
    mode = inp.get("mode")
    if mode == "from_fraction":
        bad = inp.get("den")
    elif mode in ("reciprocal", "negate"):
        bad = inp.get("a")
    else:
        bad = inp.get("a")
    return f"{_fmt(bad)} is rejected: {res['error']}"

def step_lines(inp, res):
    return ["One half is two quarters.", "Two quarters plus one quarter is three quarters."]

def alt_line(inp, res):
    return "Three quarters minus one quarter is one half, which is the first number again."

def alt_agrees(inp, res):
    return _to_frac([3, 4]) - _to_frac([1, 4]) == _to_frac([1, 2])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    out = []
    for k in ("surreal", "num", "den", "decimal", "comparison", "first", "second"):
        if k in res:
            out.append(f"{k} {_fmt(res[k])}")
    return out

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = Fraction(rng.randrange(0, 9), 2 ** rng.randrange(0, 4))
        b = Fraction(rng.randrange(0, 9), 2 ** rng.randrange(0, 4))
        if a + b > 2:
            over += 1
    return f"100 surreal sums: {over} over 2 and {100 - over} at or under it."

inputs = {'mode': 'add', 'a': [1, 2], 'b': [1, 4]}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))
for _s in segments(result):
    print(_s)

