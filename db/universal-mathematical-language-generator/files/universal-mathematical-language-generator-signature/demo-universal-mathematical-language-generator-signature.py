"""Demo program for the Universal Mathematical Language Generator Database (universal-mathematical-language-generator-signature).
Run: python3 demo-universal-mathematical-language-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-mathematical-language-generator-signature record 1: What A Universal Mathematical Language Generator Is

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
    sym = inp.get("symbols")
    rul = inp.get("rules")
    exp = inp.get("expressions")
    if not _is_whole(sym) or sym < 10 or sym > 200:
        return {"error": "The symbols must be a whole number from ten to two hundred."}
    if not _is_whole(rul) or rul < 5 or rul > 100:
        return {"error": "The rules must be a whole number from five to one hundred."}
    if not _is_whole(exp) or exp < 100 or exp > 10000:
        return {"error": "The expressions must be a whole number from one hundred to ten thousand."}
    pairs = sym * (sym - 1) // 2
    combos = sym * rul
    per_rule = _r5(exp / rul)
    per_symbol = _r5(exp / sym)
    return {"symbols": sym, "rules": rul, "expressions": exp,
            "symbol_pairs": pairs, "combinations": combos,
            "expressions_per_rule": per_rule, "expressions_per_symbol": per_symbol}
def _inputs_phrase(inp):
    return f"a language of {_fmt(inp.get('symbols'))} symbols with {_fmt(inp.get('rules'))} rules and {_fmt(inp.get('expressions'))} expressions" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The symbol pairs are {_fmt(inp.get('symbols'))} times one less than the symbols, over two, which is {_fmt(res['symbol_pairs'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The symbol pairs are {_fmt(inp.get('symbols'))} times {_fmt(inp.get('symbols') - 1)} over two, which is {_fmt(res['symbol_pairs'])}." , f"The combinations are {_fmt(inp.get('symbols'))} times {_fmt(inp.get('rules'))}, which is {_fmt(res['combinations'])}." , f"The expressions per rule are {_fmt(inp.get('expressions'))} over {_fmt(inp.get('rules'))}, which is {_fmt(res['expressions_per_rule'])}." ]
def alt_line(inp, res):
    return f"Check the expressions the other way: the expressions per rule times the rules are {_fmt(_r5(res['expressions_per_rule'] * res['rules']))}, which is the expressions." 
def alt_agrees(inp, res):
    return abs(res["expressions"] - res["expressions_per_rule"] * res["rules"]) <= 0.5
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"symbol pairs {_fmt(res['symbol_pairs'])}", f"combinations {_fmt(res['combinations'])}", f"expressions per rule {_fmt(res['expressions_per_rule'])}", f"expressions per symbol {_fmt(res['expressions_per_symbol'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"symbols": rng.randrange(10, 201), "rules": rng.randrange(5, 101), "expressions": rng.randrange(100, 10001)}
        res = calc_compute(inp)
        if res["combinations"] > 1000:
            over += 1
    return f'100 seeded universal mathematical language generators: {over} over one thousand combinations in total and {100 - over} at or under one thousand combinations in total.'

inputs = {'symbols': 20, 'rules': 10, 'expressions': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

