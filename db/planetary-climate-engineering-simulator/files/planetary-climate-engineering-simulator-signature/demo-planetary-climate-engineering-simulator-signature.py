"""Demo program for the Planetary Climate Engineering Simulator Database (planetary-climate-engineering-simulator-signature).
Run: python3 demo-planetary-climate-engineering-simulator-signature.py
The calculator computes from the numbers given.
"""
# planetary-climate-engineering-simulator-signature record 1: What A Planetary Climate Engineering Simulator Is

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
    projects = inp.get("projects")
    aerosols = inp.get("aerosols")
    degrees = inp.get("degrees")
    regions = inp.get("regions")
    if not _is_whole(projects) or projects < 2 or projects > 1000:
        return {"error": "The project count must be a whole number from two to one thousand."}
    if not _is_whole(aerosols) or aerosols < 2 or aerosols > 100000:
        return {"error": "The aerosol count must be a whole number from two to one hundred thousand."}
    if not _is_whole(degrees) or degrees < 2 or degrees > 100:
        return {"error": "The degree count must be a whole number from two to one hundred."}
    if not _is_whole(regions) or regions < 2 or regions > 1000:
        return {"error": "The region count must be a whole number from two to one thousand."}
    aerosols_per_project = _r5(inp.get("aerosols") / inp.get("projects") if inp.get("projects") > 0 else 0)
    degrees_per_project = _r5(inp.get("degrees") / inp.get("projects") if inp.get("projects") > 0 else 0)
    regions_per_project = _r5(inp.get("regions") / inp.get("projects") if inp.get("projects") > 0 else 0)
    total_measure = _r5(inp.get("aerosols") + inp.get("degrees"))
    return {"projects": projects, "aerosols": aerosols, "degrees": degrees, "regions": regions, "aerosols_per_project": aerosols_per_project, "degrees_per_project": degrees_per_project, "regions_per_project": regions_per_project, "total_measure": total_measure}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('projects'))}, {_fmt(inp.get('aerosols'))}, {_fmt(inp.get('degrees'))}, and {_fmt(inp.get('regions'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The aerosols per project is {_fmt(res['aerosols_per_project'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The aerosols per project are the aerosols over the projects, which is {_fmt(res['aerosols_per_project'])}." , f"The degrees per project are the degrees over the projects, which is {_fmt(res['degrees_per_project'])}." , f"The regions per project are the regions over the projects, which is {_fmt(res['regions_per_project'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the aerosols per project times the projects gives {_fmt(_r5(res['aerosols_per_project'] * (inp.get('projects'))))} which is the aerosol count." 
def alt_agrees(inp, res):
    return abs(_r5(res['aerosols_per_project'] * (inp.get('projects'))) - (inp.get('aerosols'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"aerosols per project {_fmt(res['aerosols_per_project'])}", f"degrees per project {_fmt(res['degrees_per_project'])}", f"regions per project {_fmt(res['regions_per_project'])}", f"total measure {_fmt(res['total_measure'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'projects': rng.randrange(2, 1001), 'aerosols': rng.randrange(2, 100001), 'degrees': rng.randrange(2, 101), 'regions': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["aerosols_per_project"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a aerosols per project above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'projects': 10, 'aerosols': 1000, 'degrees': 20, 'regions': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

