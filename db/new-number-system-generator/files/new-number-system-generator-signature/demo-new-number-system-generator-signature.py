"""Demo program for the New Number System Generator Database (new-number-system-generator-signature).
Run: python3 demo-new-number-system-generator-signature.py
The calculator computes from the numbers given.
"""
# new-number-system-generator-signature record 1: What A New Number System Generator Is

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
    base = inp.get("base")
    digits = inp.get("digits")
    symbols = inp.get("symbols")
    numbers = inp.get("numbers")
    if not _is_whole(base) or base < 2 or base > 36:
        return {"error": "The base must be a whole number from two to thirty-six."}
    if not _is_whole(digits) or digits < 1 or digits > 6:
        return {"error": "The digit count must be a whole number from one to six."}
    if not _is_whole(symbols) or symbols < 1 or symbols > 1000:
        return {"error": "The symbol count must be a whole number from one to one thousand."}
    if not _is_whole(numbers) or numbers < 1 or numbers > 100000:
        return {"error": "The number count must be a whole number from one to one hundred thousand."}
    max_value = _r5(inp.get("base") ** inp.get("digits") - 1)
    symbols_per_digit = _r5(inp.get("symbols") / inp.get("digits") if inp.get("digits") > 0 else 0)
    numbers_per_symbol = _r5(inp.get("numbers") / inp.get("symbols") if inp.get("symbols") > 0 else 0)
    total_digits = _r5(inp.get("digits") * inp.get("numbers"))
    return {"base": base, "digits": digits, "symbols": symbols, "numbers": numbers, "max_value": max_value, "symbols_per_digit": symbols_per_digit, "numbers_per_symbol": numbers_per_symbol, "total_digits": total_digits}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('base'))}, {_fmt(inp.get('digits'))}, {_fmt(inp.get('symbols'))}, and {_fmt(inp.get('numbers'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The greatest value is {_fmt(res['max_value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The greatest value is the base raised to the digits, less one, which is {_fmt(res['max_value'])}." , f"The symbols per digit are the symbols over the digits, which is {_fmt(res['symbols_per_digit'])}." , f"The numbers per symbol are the numbers over the symbols, which is {_fmt(res['numbers_per_symbol'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the greatest value plus one over the base are {_fmt(_r5((res['max_value'] + 1) / inp.get('base')))} which is the base raised to one less than the digit count." 
def alt_agrees(inp, res):
    return abs(_r5((res['max_value'] + 1) / inp.get('base')) - inp.get('base') ** (inp.get('digits') - 1)) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"greatest value {_fmt(res['max_value'])}", f"symbols per digit {_fmt(res['symbols_per_digit'])}", f"numbers per symbol {_fmt(res['numbers_per_symbol'])}", f"total digits {_fmt(res['total_digits'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'base': rng.randrange(2, 37), 'digits': rng.randrange(1, 7), 'symbols': rng.randrange(1, 1001), 'numbers': rng.randrange(1, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["max_value"] > 99.0:
            over += 1
    return f'100 seeded sets: {over} have a greatest value above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'base': 10, 'digits': 2, 'symbols': 30, 'numbers': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

