"""Demo program for the Machine Knowledge Consistency Calculator Database (machine-knowledge-consistency-calculator-signature).
Run: python3 demo-machine-knowledge-consistency-calculator-signature.py
The calculator computes from the numbers given.
"""
# machine-knowledge-consistency-calculator-signature record 1: What A Machine Knowledge Consistency Calculator Is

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
    statements = inp.get("statements")
    checks = inp.get("checks")
    conflicts = inp.get("conflicts")
    resolved = inp.get("resolved")
    if not _is_whole(statements) or statements < 2 or statements > 100000:
        return {"error": "The statement count must be a whole number from two to one hundred thousand."}
    if not _is_whole(checks) or checks < 2 or checks > 100000:
        return {"error": "The check count must be a whole number from two to one hundred thousand."}
    if not _is_whole(conflicts) or conflicts < 0 or conflicts > 10000:
        return {"error": "The conflict count must be a whole number from zero to ten thousand."}
    if not _is_whole(resolved) or resolved < 0 or resolved > 10000:
        return {"error": "The resolved count must be a whole number from zero to ten thousand."}
    checks_per_statement = _r5(inp.get("checks") / inp.get("statements") if inp.get("statements") > 0 else 0)
    conflicts_per_statement = _r5(inp.get("conflicts") / inp.get("statements") if inp.get("statements") > 0 else 0)
    resolve_rate = _r5(inp.get("resolved") / inp.get("conflicts") * 100 if inp.get("conflicts") > 0 else 0)
    total_reviewed = _r5(inp.get("checks") + inp.get("conflicts"))
    return {"statements": statements, "checks": checks, "conflicts": conflicts, "resolved": resolved, "checks_per_statement": checks_per_statement, "conflicts_per_statement": conflicts_per_statement, "resolve_rate": resolve_rate, "total_reviewed": total_reviewed}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('statements'))}, {_fmt(inp.get('checks'))}, {_fmt(inp.get('conflicts'))}, and {_fmt(inp.get('resolved'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The checks per statement is {_fmt(res['checks_per_statement'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The checks per statement are the checks over the statements, which is {_fmt(res['checks_per_statement'])}." , f"The conflicts per statement are the conflicts over the statements, which is {_fmt(res['conflicts_per_statement'])}." , f"The resolve rate is the resolved over the conflicts, times one hundred, which is {_fmt(res['resolve_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the checks per statement times the statements gives {_fmt(_r5(res['checks_per_statement'] * (inp.get('statements'))))} which is the check count." 
def alt_agrees(inp, res):
    return abs(_r5(res['checks_per_statement'] * (inp.get('statements'))) - (inp.get('checks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"checks per statement {_fmt(res['checks_per_statement'])}", f"conflicts per statement {_fmt(res['conflicts_per_statement'])}", f"resolve rate {_fmt(res['resolve_rate'])}", f"total reviewed {_fmt(res['total_reviewed'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'statements': rng.randrange(2, 100001), 'checks': rng.randrange(2, 100001), 'conflicts': rng.randrange(0, 10001), 'resolved': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["checks_per_statement"] > 2.0:
            over += 1
    return f'100 seeded sets: {over} have a checks per statement above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'statements': 100, 'checks': 200, 'conflicts': 10, 'resolved': 8}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

