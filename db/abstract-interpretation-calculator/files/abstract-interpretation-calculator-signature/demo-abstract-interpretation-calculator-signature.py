"""Demo program for the Abstract Interpretation Calculator Database (abstract-interpretation-calculator-signature).
Run: python3 demo-abstract-interpretation-calculator-signature.py
The calculator computes from the numbers given.
"""
# abstract-interpretation-calculator-signature record 1: What An Abstract Interpretation Calculator Is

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
    variables = inp.get("variables")
    domains = inp.get("domains")
    joins = inp.get("joins")
    widenings = inp.get("widenings")
    if not _is_whole(variables) or variables < 1 or variables > 1000:
        return {"error": "The variable count must be a whole number from one to one thousand."}
    if not _is_whole(domains) or domains < 1 or domains > 100:
        return {"error": "The domain count must be a whole number from one to one hundred."}
    if not _is_whole(joins) or joins < 1 or joins > 100000:
        return {"error": "The join count must be a whole number from one to one hundred thousand."}
    if not _is_whole(widenings) or widenings < 0 or widenings > 100000:
        return {"error": "The widening count must be a whole number from zero to one hundred thousand."}
    joins_per_var = _r5(inp.get("joins") / inp.get("variables") if inp.get("variables") > 0 else 0)
    widenings_per_join = _r5(inp.get("widenings") / inp.get("joins") if inp.get("joins") > 0 else 0)
    domains_per_var = _r5(inp.get("domains") / inp.get("variables") if inp.get("variables") > 0 else 0)
    total_ops = _r5(inp.get("joins") + inp.get("widenings"))
    return {"variables": variables, "domains": domains, "joins": joins, "widenings": widenings, "joins_per_var": joins_per_var, "widenings_per_join": widenings_per_join, "domains_per_var": domains_per_var, "total_ops": total_ops}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('variables'))}, {_fmt(inp.get('domains'))}, {_fmt(inp.get('joins'))}, and {_fmt(inp.get('widenings'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The joins per variable is {_fmt(res['joins_per_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The joins per variable are the joins over the variables, which is {_fmt(res['joins_per_var'])}." , f"The widenings per join are the widenings over the joins, which is {_fmt(res['widenings_per_join'])}." , f"The domains per variable are the domains over the variables, which is {_fmt(res['domains_per_var'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the joins per variable times the variables gives {_fmt(_r5(res['joins_per_var'] * (inp.get('variables'))))} which is the join count." 
def alt_agrees(inp, res):
    return abs(_r5(res['joins_per_var'] * (inp.get('variables'))) - (inp.get('joins'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"joins per variable {_fmt(res['joins_per_var'])}", f"widenings per join {_fmt(res['widenings_per_join'])}", f"domains per variable {_fmt(res['domains_per_var'])}", f"total operations {_fmt(res['total_ops'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'variables': rng.randrange(1, 1001), 'domains': rng.randrange(1, 101), 'joins': rng.randrange(1, 100001), 'widenings': rng.randrange(0, 100001)}
        res = calc_compute(vs)
        if "error" not in res and res["joins_per_var"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a joins per variable above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'variables': 10, 'domains': 4, 'joins': 100, 'widenings': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

