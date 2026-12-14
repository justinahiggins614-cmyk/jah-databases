"""Demo program for the Physical Theory Consistency Analyzer Database (physical-theory-consistency-analyzer-signature).
Run: python3 demo-physical-theory-consistency-analyzer-signature.py
The calculator computes from the numbers given.
"""
# physical-theory-consistency-analyzer-signature record 1: What A Physical Theory Consistency Analyzer Is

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
    theories = inp.get("theories")
    checks = inp.get("checks")
    passes = inp.get("passes")
    conflicts = inp.get("conflicts")
    if not _is_whole(theories) or theories < 2 or theories > 100:
        return {"error": "The theory count must be a whole number from two to one hundred."}
    if not _is_whole(checks) or checks < 2 or checks > 10000:
        return {"error": "The check count must be a whole number from two to ten thousand."}
    if not _is_whole(passes) or passes < 0 or passes > 10000:
        return {"error": "The pass count must be a whole number from zero to ten thousand."}
    if not _is_whole(conflicts) or conflicts < 0 or conflicts > 1000:
        return {"error": "The conflict count must be a whole number from zero to one thousand."}
    checks_per_theory = _r5(inp.get("checks") / inp.get("theories") if inp.get("theories") > 0 else 0)
    pass_rate = _r5(inp.get("passes") / inp.get("checks") * 100 if inp.get("checks") > 0 else 0)
    conflicts_per_theory = _r5(inp.get("conflicts") / inp.get("theories") if inp.get("theories") > 0 else 0)
    total_work = _r5(inp.get("theories") + inp.get("checks"))
    return {"theories": theories, "checks": checks, "passes": passes, "conflicts": conflicts, "checks_per_theory": checks_per_theory, "pass_rate": pass_rate, "conflicts_per_theory": conflicts_per_theory, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('theories'))}, {_fmt(inp.get('checks'))}, {_fmt(inp.get('passes'))}, and {_fmt(inp.get('conflicts'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The checks per theory is {_fmt(res['checks_per_theory'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The checks per theory are the checks over the theories, which is {_fmt(res['checks_per_theory'])}." , f"The pass rate is the passes over the checks, times one hundred, which is {_fmt(res['pass_rate'])}." , f"The conflicts per theory are the conflicts over the theories, which is {_fmt(res['conflicts_per_theory'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the checks per theory times the theories gives {_fmt(_r5(res['checks_per_theory'] * (inp.get('theories'))))} which is the check count." 
def alt_agrees(inp, res):
    return abs(_r5(res['checks_per_theory'] * (inp.get('theories'))) - (inp.get('checks'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"checks per theory {_fmt(res['checks_per_theory'])}", f"pass rate {_fmt(res['pass_rate'])}", f"conflicts per theory {_fmt(res['conflicts_per_theory'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'theories': rng.randrange(2, 101), 'checks': rng.randrange(2, 10001), 'passes': rng.randrange(0, 10001), 'conflicts': rng.randrange(0, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["checks_per_theory"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a checks per theory above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'theories': 10, 'checks': 1000, 'passes': 900, 'conflicts': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

