"""Demo program for the Scientific Frontier Expansion Generator Database (scientific-frontier-expansion-generator-signature).
Run: python3 demo-scientific-frontier-expansion-generator-signature.py
The calculator computes from the numbers given.
"""
# scientific-frontier-expansion-generator-signature record 1: What A Scientific Frontier Expansion Generator Is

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
    fro = inp.get("frontiers")
    pro = inp.get("projects")
    yea = inp.get("years")
    if not _is_whole(fro) or fro < 5 or fro > 100:
        return {"error": "The frontiers must be a whole number from five to one hundred."}
    if not _is_whole(pro) or pro < 10 or pro > 1000:
        return {"error": "The projects must be a whole number from ten to one thousand."}
    if not _is_whole(yea) or yea < 1 or yea > 50:
        return {"error": "The years must be a whole number from one to fifty."}
    per_frontier = _r5(pro / fro)
    per_year = _r5(pro / yea)
    effort = pro * yea
    frontier_years = fro * yea
    return {"frontiers": fro, "projects": pro, "years": yea,
            "projects_per_frontier": per_frontier, "projects_per_year": per_year,
            "total_effort": effort, "frontier_years": frontier_years}
def _inputs_phrase(inp):
    return f"an expansion of {_fmt(inp.get('frontiers'))} frontiers with {_fmt(inp.get('projects'))} projects over {_fmt(inp.get('years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The projects per frontier are {_fmt(inp.get('projects'))} over {_fmt(inp.get('frontiers'))}, which is {_fmt(res['projects_per_frontier'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The projects per frontier are {_fmt(inp.get('projects'))} over {_fmt(inp.get('frontiers'))}, which is {_fmt(res['projects_per_frontier'])}." , f"The projects per year are {_fmt(inp.get('projects'))} over {_fmt(inp.get('years'))}, which is {_fmt(res['projects_per_year'])}." , f"The total effort is {_fmt(inp.get('projects'))} times {_fmt(inp.get('years'))}, which is {_fmt(res['total_effort'])}." ]
def alt_line(inp, res):
    return f"Check the projects the other way: the projects per year times the years are {_fmt(_r5(res['projects_per_year'] * res['years']))}, which is the projects." 
def alt_agrees(inp, res):
    return abs(res["projects"] - res["projects_per_year"] * res["years"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"projects per frontier {_fmt(res['projects_per_frontier'])}", f"projects per year {_fmt(res['projects_per_year'])}", f"total effort {_fmt(res['total_effort'])}", f"frontier years {_fmt(res['frontier_years'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"frontiers": rng.randrange(5, 101), "projects": rng.randrange(10, 1001), "years": rng.randrange(1, 51)}
        res = calc_compute(inp)
        if res["total_effort"] > 1000:
            over += 1
    return f'100 seeded scientific frontier expansion generators: {over} over one thousand effort units in total and {100 - over} at or under one thousand effort units in total.'

inputs = {'frontiers': 10, 'projects': 100, 'years': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

