"""Demo program for the Constraint-Bounded Future Technology Explorer Database (constraint-bounded-future-technology-explorer-signature).
Run: python3 demo-constraint-bounded-future-technology-explorer-signature.py
The calculator computes from the numbers given.
"""
# constraint-bounded-future-technology-explorer-signature record 1: What A Constraint-Bounded Future Technology Explorer Is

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
    constraints = inp.get("constraints")
    technologies = inp.get("technologies")
    horizons = inp.get("horizons")
    scenarios = inp.get("scenarios")
    if not _is_whole(constraints) or constraints < 2 or constraints > 1000:
        return {"error": "The constraint count must be a whole number from two to one thousand."}
    if not _is_whole(technologies) or technologies < 2 or technologies > 10000:
        return {"error": "The technology count must be a whole number from two to ten thousand."}
    if not _is_whole(horizons) or horizons < 2 or horizons > 1000:
        return {"error": "The horizon count must be a whole number from two to one thousand."}
    if not _is_whole(scenarios) or scenarios < 2 or scenarios > 10000:
        return {"error": "The scenario count must be a whole number from two to ten thousand."}
    technologies_per_constraint = _r5(inp.get("technologies") / inp.get("constraints") if inp.get("constraints") > 0 else 0)
    scenarios_per_technology = _r5(inp.get("scenarios") / inp.get("technologies") if inp.get("technologies") > 0 else 0)
    horizons_per_constraint = _r5(inp.get("horizons") / inp.get("constraints") if inp.get("constraints") > 0 else 0)
    total_items = _r5(inp.get("technologies") + inp.get("scenarios"))
    return {"constraints": constraints, "technologies": technologies, "horizons": horizons, "scenarios": scenarios, "technologies_per_constraint": technologies_per_constraint, "scenarios_per_technology": scenarios_per_technology, "horizons_per_constraint": horizons_per_constraint, "total_items": total_items}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('constraints'))}, {_fmt(inp.get('technologies'))}, {_fmt(inp.get('horizons'))}, and {_fmt(inp.get('scenarios'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The technologies per constraint is {_fmt(res['technologies_per_constraint'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The technologies per constraint are the technologies over the constraints, which is {_fmt(res['technologies_per_constraint'])}." , f"The scenarios per technology are the scenarios over the technologies, which is {_fmt(res['scenarios_per_technology'])}." , f"The horizons per constraint are the horizons over the constraints, which is {_fmt(res['horizons_per_constraint'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the technologies per constraint times the constraints gives {_fmt(_r5(res['technologies_per_constraint'] * (inp.get('constraints'))))} which is the technology count." 
def alt_agrees(inp, res):
    return abs(_r5(res['technologies_per_constraint'] * (inp.get('constraints'))) - (inp.get('technologies'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"technologies per constraint {_fmt(res['technologies_per_constraint'])}", f"scenarios per technology {_fmt(res['scenarios_per_technology'])}", f"horizons per constraint {_fmt(res['horizons_per_constraint'])}", f"total items {_fmt(res['total_items'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'constraints': rng.randrange(2, 1001), 'technologies': rng.randrange(2, 10001), 'horizons': rng.randrange(2, 1001), 'scenarios': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["technologies_per_constraint"] > 5.0:
            over += 1
    return f'100 seeded sets: {over} have a technologies per constraint above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'constraints': 20, 'technologies': 100, 'horizons': 10, 'scenarios': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

