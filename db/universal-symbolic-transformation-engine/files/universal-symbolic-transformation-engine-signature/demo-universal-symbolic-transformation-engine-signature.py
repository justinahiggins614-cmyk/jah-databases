"""Demo program for the Universal Symbolic Transformation Engine Database (universal-symbolic-transformation-engine-signature).
Run: python3 demo-universal-symbolic-transformation-engine-signature.py
The calculator computes from the numbers given.
"""
# universal-symbolic-transformation-engine-signature record 1: What An Universal Symbolic Transformation Engine Is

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
    rules = inp.get("rules")
    transforms = inp.get("transforms")
    simplified = inp.get("simplified")
    if not _is_whole(symbols) or symbols < 2 or symbols > 1000:
        return {"error": "The symbol count must be a whole number from two to one thousand."}
    if not _is_whole(rules) or rules < 2 or rules > 10000:
        return {"error": "The rule count must be a whole number from two to ten thousand."}
    if not _is_whole(transforms) or transforms < 0 or transforms > 100000:
        return {"error": "The transform count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(simplified) or simplified < 0 or simplified > 10000:
        return {"error": "The simplified count must be a whole number from zero to ten thousand."}
    rules_per_symbol = _r5(inp.get("rules") / inp.get("symbols") if inp.get("symbols") > 0 else 0)
    transforms_per_rule = _r5(inp.get("transforms") / inp.get("rules") if inp.get("rules") > 0 else 0)
    simplify_rate = _r5(inp.get("simplified") / inp.get("transforms") * 100 if inp.get("transforms") > 0 else 0)
    total_steps = _r5(inp.get("rules") + inp.get("transforms"))
    return {"symbols": symbols, "rules": rules, "transforms": transforms, "simplified": simplified, "rules_per_symbol": rules_per_symbol, "transforms_per_rule": transforms_per_rule, "simplify_rate": simplify_rate, "total_steps": total_steps}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('symbols'))}, {_fmt(inp.get('rules'))}, {_fmt(inp.get('transforms'))}, and {_fmt(inp.get('simplified'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The rules per symbol is {_fmt(res['rules_per_symbol'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The rules per symbol are the rules over the symbols, which is {_fmt(res['rules_per_symbol'])}." , f"The transforms per rule are the transforms over the rules, which is {_fmt(res['transforms_per_rule'])}." , f"The simplify rate is the simplified over the transforms, times one hundred, which is {_fmt(res['simplify_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the rules per symbol times the symbols gives {_fmt(_r5(res['rules_per_symbol'] * (inp.get('symbols'))))} which is the rule count." 
def alt_agrees(inp, res):
    return abs(_r5(res['rules_per_symbol'] * (inp.get('symbols'))) - (inp.get('rules'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"rules per symbol {_fmt(res['rules_per_symbol'])}", f"transforms per rule {_fmt(res['transforms_per_rule'])}", f"simplify rate {_fmt(res['simplify_rate'])}", f"total steps {_fmt(res['total_steps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'symbols': rng.randrange(2, 1001), 'rules': rng.randrange(2, 10001), 'transforms': rng.randrange(0, 100001), 'simplified': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["rules_per_symbol"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a rules per symbol above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'symbols': 10, 'rules': 200, 'transforms': 2000, 'simplified': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

