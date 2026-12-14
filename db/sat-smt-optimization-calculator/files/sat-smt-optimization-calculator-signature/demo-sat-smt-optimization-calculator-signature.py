"""Demo program for the SAT/SMT Optimization Calculator Database (sat-smt-optimization-calculator-signature).
Run: python3 demo-sat-smt-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# sat-smt-optimization-calculator-signature record 1: What A SAT/SMT Optimization Calculator Is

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
    clauses = inp.get("clauses")
    variables = inp.get("variables")
    seconds = inp.get("seconds")
    restarts = inp.get("restarts")
    if not _is_whole(clauses) or clauses < 1 or clauses > 100000:
        return {"error": "The clause count must be a whole number from one to one hundred thousand."}
    if not _is_whole(variables) or variables < 1 or variables > 10000:
        return {"error": "The variable count must be a whole number from one to ten thousand."}
    if not _is_num(seconds) or seconds < 1 or seconds > 3600:
        return {"error": "The second count must be a number from one to three thousand six hundred."}
    if not _is_whole(restarts) or restarts < 1 or restarts > 1000:
        return {"error": "The restart count must be a whole number from one to one thousand."}
    clauses_per_var = _r5(inp.get("clauses") / inp.get("variables") if inp.get("variables") > 0 else 0)
    clauses_per_second = _r5(inp.get("clauses") / inp.get("seconds") if inp.get("seconds") > 0 else 0)
    restarts_per_second = _r5(inp.get("restarts") / inp.get("seconds") if inp.get("seconds") > 0 else 0)
    total_checked = _r5(inp.get("clauses") * inp.get("restarts"))
    return {"clauses": clauses, "variables": variables, "seconds": seconds, "restarts": restarts, "clauses_per_var": clauses_per_var, "clauses_per_second": clauses_per_second, "restarts_per_second": restarts_per_second, "total_checked": total_checked}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('clauses'))}, {_fmt(inp.get('variables'))}, {_fmt(inp.get('seconds'))}, and {_fmt(inp.get('restarts'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The clauses per variable is {_fmt(res['clauses_per_var'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The clauses per variable are the clauses over the variables, which is {_fmt(res['clauses_per_var'])}." , f"The clauses per second are the clauses over the seconds, which is {_fmt(res['clauses_per_second'])}." , f"The restarts per second are the restarts over the seconds, which is {_fmt(res['restarts_per_second'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the clauses per variable times the variables gives {_fmt(_r5(res['clauses_per_var'] * (inp.get('variables'))))} which is the clause count." 
def alt_agrees(inp, res):
    return abs(_r5(res['clauses_per_var'] * (inp.get('variables'))) - (inp.get('clauses'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"clauses per variable {_fmt(res['clauses_per_var'])}", f"clauses per second {_fmt(res['clauses_per_second'])}", f"restarts per second {_fmt(res['restarts_per_second'])}", f"total checked {_fmt(res['total_checked'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'clauses': rng.randrange(1, 100001), 'variables': rng.randrange(1, 10001), 'seconds': rng.randrange(100, 360001) / 100, 'restarts': rng.randrange(1, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["clauses_per_var"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a clauses per variable above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'clauses': 1000, 'variables': 100, 'seconds': 10, 'restarts': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

