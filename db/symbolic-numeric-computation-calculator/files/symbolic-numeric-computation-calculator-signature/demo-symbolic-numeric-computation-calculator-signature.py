"""Demo program for the Symbolic-Numeric Computation Calculator Database (symbolic-numeric-computation-calculator-signature).
Run: python3 demo-symbolic-numeric-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# symbolic-numeric-computation-calculator-signature record 1: What A Symbolic-Numeric Computation Calculator Is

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
    symbols = inp.get("symbols")
    terms = inp.get("terms")
    digits = inp.get("digits")
    iterations = inp.get("iterations")
    if not _is_whole(symbols) or symbols < 1 or symbols > 1000:
        return {"error": "The symbol count must be a whole number from one to one thousand."}
    if not _is_whole(terms) or terms < 1 or terms > 100000:
        return {"error": "The term count must be a whole number from one to one hundred thousand."}
    if not _is_whole(digits) or digits < 1 or digits > 50:
        return {"error": "The digit count must be a whole number from one to fifty."}
    if not _is_whole(iterations) or iterations < 1 or iterations > 1000:
        return {"error": "The iteration count must be a whole number from one to one thousand."}
    terms_per_symbol = _r5(inp.get("terms") / inp.get("symbols") if inp.get("symbols") > 0 else 0)
    total_digits = _r5(inp.get("terms") * inp.get("digits"))
    iterations_per_symbol = _r5(inp.get("iterations") / inp.get("symbols") if inp.get("symbols") > 0 else 0)
    work = _r5(inp.get("terms") * inp.get("iterations"))
    return {"symbols": symbols, "terms": terms, "digits": digits, "iterations": iterations, "terms_per_symbol": terms_per_symbol, "total_digits": total_digits, "iterations_per_symbol": iterations_per_symbol, "work": work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('symbols'))}, {_fmt(inp.get('terms'))}, {_fmt(inp.get('digits'))}, and {_fmt(inp.get('iterations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The terms per symbol is {_fmt(res['terms_per_symbol'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The terms per symbol are the terms over the symbols, which is {_fmt(res['terms_per_symbol'])}." , f"The total digits are the terms times the digits, which is {_fmt(res['total_digits'])}." , f"The iterations per symbol are the iterations over the symbols, which is {_fmt(res['iterations_per_symbol'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the terms per symbol times the symbols gives {_fmt(_r5(res['terms_per_symbol'] * (inp.get('symbols'))))} which is the term count." 
def alt_agrees(inp, res):
    return abs(_r5(res['terms_per_symbol'] * (inp.get('symbols'))) - (inp.get('terms'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"terms per symbol {_fmt(res['terms_per_symbol'])}", f"total digits {_fmt(res['total_digits'])}", f"iterations per symbol {_fmt(res['iterations_per_symbol'])}", f"work {_fmt(res['work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'symbols': rng.randrange(1, 1001), 'terms': rng.randrange(1, 100001), 'digits': rng.randrange(1, 51), 'iterations': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["terms_per_symbol"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a terms per symbol above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'symbols': 10, 'terms': 200, 'digits': 4, 'iterations': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

