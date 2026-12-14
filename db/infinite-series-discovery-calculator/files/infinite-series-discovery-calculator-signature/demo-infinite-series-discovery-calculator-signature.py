"""Demo program for the Infinite Series Discovery Calculator Database (infinite-series-discovery-calculator-signature).
Run: python3 demo-infinite-series-discovery-calculator-signature.py
The calculator computes from the numbers given.
"""
# infinite-series-discovery-calculator-signature record 1: What An Infinite Series Discovery Calculator Is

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
    terms = inp.get("terms")
    first = inp.get("first")
    ratio_pct = inp.get("ratio_pct")
    partial = inp.get("partial")
    if not _is_whole(terms) or terms < 1 or terms > 10000:
        return {"error": "The term count must be a whole number from one to ten thousand."}
    if not _is_num(first) or first < 1 or first > 1000:
        return {"error": "The first term must be a number from one to one thousand."}
    if not _is_whole(ratio_pct) or ratio_pct < 0 or ratio_pct > 99:
        return {"error": "The ratio share must be a whole number from zero to ninety-nine."}
    if not _is_num(partial) or partial < 0 or partial > 1000000:
        return {"error": "The partial sum must be a number from zero to one million."}
    sum_inf = _r5(inp.get("first") / (1 - inp.get("ratio_pct") / 100) if inp.get("ratio_pct") < 100 else 0)
    second_term = _r5(inp.get("first") * inp.get("ratio_pct") / 100)
    ratio = _r5(inp.get("ratio_pct") / 100)
    partial_ratio = _r5(inp.get("partial") / sum_inf if sum_inf > 0 else 0)
    return {"terms": terms, "first": first, "ratio_pct": ratio_pct, "partial": partial, "sum_inf": sum_inf, "second_term": second_term, "ratio": ratio, "partial_ratio": partial_ratio}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('terms'))}, {_fmt(inp.get('first'))}, {_fmt(inp.get('ratio_pct'))}, and {_fmt(inp.get('partial'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The endless sum is {_fmt(res['sum_inf'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The endless sum is the first term over one less the ratio, which is {_fmt(res['sum_inf'])}." , f"The second term is the first term times the ratio share, over one hundred, which is {_fmt(res['second_term'])}." , f"The ratio is the ratio share over one hundred, which is {_fmt(res['ratio'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the endless sum times one less the ratio gives {_fmt(_r5(res['sum_inf'] * ((1 - inp.get('ratio_pct') / 100))))} which is the first term." 
def alt_agrees(inp, res):
    return abs(_r5(res['sum_inf'] * ((1 - inp.get('ratio_pct') / 100))) - (inp.get('first'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"endless sum {_fmt(res['sum_inf'])}", f"second term {_fmt(res['second_term'])}", f"ratio {_fmt(res['ratio'])}", f"partial share {_fmt(res['partial_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'terms': rng.randrange(1, 10001), 'first': rng.randrange(100, 100001) / 100, 'ratio_pct': rng.randrange(0, 100), 'partial': rng.randrange(0, 100000001) / 100}
        res = calc_compute(vs)
        if "error" not in res and res["sum_inf"] > 166.66667:
            over += 1
    return f'100 seeded sets: {over} have a endless sum above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'terms': 10, 'first': 100, 'ratio_pct': 40, 'partial': 150}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

