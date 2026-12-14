"""Demo program for the Mathematical Frontier Exploration Engine Database (mathematical-frontier-exploration-engine-signature).
Run: python3 demo-mathematical-frontier-exploration-engine-signature.py
The calculator computes from the numbers given.
"""
# mathematical-frontier-exploration-engine-signature record 1: What A Mathematical Frontier Exploration Engine Is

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
    regions = inp.get("regions")
    conjectures = inp.get("conjectures")
    explored = inp.get("explored")
    solved = inp.get("solved")
    if not _is_whole(regions) or regions < 2 or regions > 500:
        return {"error": "The region count must be a whole number from two to five hundred."}
    if not _is_whole(conjectures) or conjectures < 2 or conjectures > 10000:
        return {"error": "The conjecture count must be a whole number from two to ten thousand."}
    if not _is_whole(explored) or explored < 0 or explored > 10000:
        return {"error": "The explored count must be a whole number from zero to ten thousand."}
    if not _is_whole(solved) or solved < 0 or solved > 10000:
        return {"error": "The solved count must be a whole number from zero to ten thousand."}
    conjectures_per_region = _r5(inp.get("conjectures") / inp.get("regions") if inp.get("regions") > 0 else 0)
    explored_share = _r5(inp.get("explored") / inp.get("conjectures") * 100 if inp.get("conjectures") > 0 else 0)
    solved_rate = _r5(inp.get("solved") / inp.get("explored") * 100 if inp.get("explored") > 0 else 0)
    total_work = _r5(inp.get("conjectures") + inp.get("explored"))
    return {"regions": regions, "conjectures": conjectures, "explored": explored, "solved": solved, "conjectures_per_region": conjectures_per_region, "explored_share": explored_share, "solved_rate": solved_rate, "total_work": total_work}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('regions'))}, {_fmt(inp.get('conjectures'))}, {_fmt(inp.get('explored'))}, and {_fmt(inp.get('solved'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The conjectures per region is {_fmt(res['conjectures_per_region'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The conjectures per region are the conjectures over the regions, which is {_fmt(res['conjectures_per_region'])}." , f"The explored share is the explored over the conjectures, times one hundred, which is {_fmt(res['explored_share'])}." , f"The solved rate is the solved over the explored, times one hundred, which is {_fmt(res['solved_rate'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the conjectures per region times the regions gives {_fmt(_r5(res['conjectures_per_region'] * (inp.get('regions'))))} which is the conjecture count." 
def alt_agrees(inp, res):
    return abs(_r5(res['conjectures_per_region'] * (inp.get('regions'))) - (inp.get('conjectures'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"conjectures per region {_fmt(res['conjectures_per_region'])}", f"explored share {_fmt(res['explored_share'])}", f"solved rate {_fmt(res['solved_rate'])}", f"total work {_fmt(res['total_work'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'regions': rng.randrange(2, 501), 'conjectures': rng.randrange(2, 10001), 'explored': rng.randrange(0, 10001), 'solved': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["conjectures_per_region"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a conjectures per region above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'regions': 20, 'conjectures': 2000, 'explored': 1000, 'solved': 250}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

