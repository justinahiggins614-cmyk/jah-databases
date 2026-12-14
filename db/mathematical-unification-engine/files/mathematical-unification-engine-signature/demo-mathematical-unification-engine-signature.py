"""Demo program for the Mathematical Unification Engine Database (mathematical-unification-engine-signature).
Run: python3 demo-mathematical-unification-engine-signature.py
The calculator computes from the numbers given.
"""
# mathematical-unification-engine-signature record 1: What A Mathematical Unification Engine Is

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
    equations = inp.get("equations")
    constants = inp.get("constants")
    bridges = inp.get("bridges")
    if not _is_whole(theories) or theories < 1 or theories > 1000:
        return {"error": "The theory count must be a whole number from one to one thousand."}
    if not _is_whole(equations) or equations < 1 or equations > 100000:
        return {"error": "The equation count must be a whole number from one to one hundred thousand."}
    if not _is_whole(constants) or constants < 0 or constants > 10000:
        return {"error": "The constant count must be a whole number from zero to ten thousand."}
    if not _is_whole(bridges) or bridges < 0 or bridges > 10000:
        return {"error": "The bridge count must be a whole number from zero to ten thousand."}
    equations_per_theory = _r5(inp.get("equations") / inp.get("theories") if inp.get("theories") > 0 else 0)
    constants_per_theory = _r5(inp.get("constants") / inp.get("theories") if inp.get("theories") > 0 else 0)
    bridges_per_theory = _r5(inp.get("bridges") / inp.get("theories") if inp.get("theories") > 0 else 0)
    total_links = _r5(inp.get("equations") + inp.get("bridges"))
    return {"theories": theories, "equations": equations, "constants": constants, "bridges": bridges, "equations_per_theory": equations_per_theory, "constants_per_theory": constants_per_theory, "bridges_per_theory": bridges_per_theory, "total_links": total_links}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('theories'))}, {_fmt(inp.get('equations'))}, {_fmt(inp.get('constants'))}, and {_fmt(inp.get('bridges'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equations per theory is {_fmt(res['equations_per_theory'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equations per theory are the equations over the theories, which is {_fmt(res['equations_per_theory'])}." , f"The constants per theory are the constants over the theories, which is {_fmt(res['constants_per_theory'])}." , f"The bridges per theory are the bridges over the theories, which is {_fmt(res['bridges_per_theory'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the equations per theory times the theories gives {_fmt(_r5(res['equations_per_theory'] * (inp.get('theories'))))} which is the equation count." 
def alt_agrees(inp, res):
    return abs(_r5(res['equations_per_theory'] * (inp.get('theories'))) - (inp.get('equations'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equations per theory {_fmt(res['equations_per_theory'])}", f"constants per theory {_fmt(res['constants_per_theory'])}", f"bridges per theory {_fmt(res['bridges_per_theory'])}", f"total links {_fmt(res['total_links'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'theories': rng.randrange(1, 1001), 'equations': rng.randrange(1, 100001), 'constants': rng.randrange(0, 10001), 'bridges': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["equations_per_theory"] > 125.0:
            over += 1
    return f'100 seeded sets: {over} have a equations per theory above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'theories': 4, 'equations': 500, 'constants': 20, 'bridges': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

