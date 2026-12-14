"""Demo program for the Multi Physics Equation Composition Calculator Database (multi-physics-equation-composition-calculator-signature).
Run: python3 demo-multi-physics-equation-composition-calculator-signature.py
The calculator computes from the numbers given.
"""
# multi-physics-equation-composition-calculator-signature record 1: What A Multi Physics Equation Composition Calculator Is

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
    physics_domains = inp.get("physics_domains")
    if not _is_whole(physics_domains) or physics_domains < 1 or physics_domains > 100:
        return {"error": "The physics domains must be a whole number from one to one hundred."}
    physics_domains = int(physics_domains)
    equations_per_domain = inp.get("equations_per_domain")
    if not _is_whole(equations_per_domain) or equations_per_domain < 1 or equations_per_domain > 10000:
        return {"error": "The equations per domain must be a whole number from one to ten thousand."}
    equations_per_domain = int(equations_per_domain)
    coupling_pct = inp.get("coupling_pct")
    if not _is_num(coupling_pct) or coupling_pct < 0 or coupling_pct > 100:
        return {"error": "The coupling share must be a number from zero to one hundred."}
    total_equations = _r5(physics_domains * equations_per_domain)
    coupled = _r5(total_equations * coupling_pct / 100)
    uncoupled = _r5(total_equations - coupled)
    coupling_per_domain = _r5(coupled / physics_domains)
    return {"physics_domains": physics_domains, "equations_per_domain": equations_per_domain, "coupling_pct": coupling_pct, "total_equations": total_equations, "coupled": coupled, "uncoupled": uncoupled, "coupling_per_domain": coupling_per_domain}
def _inputs_phrase(inp):
    return f"a multi-physics equation composition calculator of {_fmt(inp.get('physics_domains'))} domains, {_fmt(inp.get('equations_per_domain'))} equations, and {_fmt(inp.get('coupling_pct'))} percent"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total equations are {_fmt(inp.get('physics_domains'))} times {_fmt(inp.get('equations_per_domain'))}, which is {_fmt(res['total_equations'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total equations are {_fmt(inp.get('physics_domains'))} times {_fmt(inp.get('equations_per_domain'))}, which is {_fmt(res['total_equations'])}." , f"The coupled equations are {_fmt(res['total_equations'])} times {_fmt(inp.get('coupling_pct'))} over one hundred, which is {_fmt(res['coupled'])}." , f"The uncoupled equations are {_fmt(res['total_equations'])} minus {_fmt(res['coupled'])}, which is {_fmt(res['uncoupled'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the coupled plus the uncoupled is {_fmt(_r5(res['coupled'] + res['uncoupled']))}, which is the total equations." 
def alt_agrees(inp, res):
    return abs(res["coupled"] + res["uncoupled"] - res["total_equations"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total equations {_fmt(res['total_equations'])}", f"coupled equations {_fmt(res['coupled'])}", f"uncoupled equations {_fmt(res['uncoupled'])}", f"coupling per domain {_fmt(res['coupling_per_domain'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        physics_domains = rng.randrange(1, 101)
        equations_per_domain = rng.randrange(1, 10001)
        coupling_pct = rng.randrange(0, 10001) / 100
        res = calc_compute({"physics_domains": physics_domains, "equations_per_domain": equations_per_domain, "coupling_pct": coupling_pct})
        if "error" not in res and res["total_equations"] > 400.0:
            over += 1
    return f'100 seeded multi-physics equation composition calculators: {over} with total equations over 400 and {100 - over} at or under it.'

inputs = {'physics_domains': 4, 'equations_per_domain': 100, 'coupling_pct': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

