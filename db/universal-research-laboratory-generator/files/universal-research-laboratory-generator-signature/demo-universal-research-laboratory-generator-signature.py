"""Demo program for the Universal Research Laboratory Generator Database (universal-research-laboratory-generator-signature).
Run: python3 demo-universal-research-laboratory-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-research-laboratory-generator-signature record 1: What An Universal Research Laboratory Generator Is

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
    labs = inp.get("labs")
    projects = inp.get("projects")
    researchers = inp.get("researchers")
    instruments = inp.get("instruments")
    if not _is_whole(labs) or labs < 2 or labs > 1000:
        return {"error": "The lab count must be a whole number from two to one thousand."}
    if not _is_whole(projects) or projects < 2 or projects > 10000:
        return {"error": "The project count must be a whole number from two to ten thousand."}
    if not _is_whole(researchers) or researchers < 2 or researchers > 100000:
        return {"error": "The researcher count must be a whole number from two to one hundred thousand."}
    if not _is_whole(instruments) or instruments < 2 or instruments > 10000:
        return {"error": "The instrument count must be a whole number from two to ten thousand."}
    projects_per_lab = _r5(inp.get("projects") / inp.get("labs") if inp.get("labs") > 0 else 0)
    researchers_per_project = _r5(inp.get("researchers") / inp.get("projects") if inp.get("projects") > 0 else 0)
    instruments_per_lab = _r5(inp.get("instruments") / inp.get("labs") if inp.get("labs") > 0 else 0)
    total_people = _r5(inp.get("researchers") + inp.get("projects"))
    return {"labs": labs, "projects": projects, "researchers": researchers, "instruments": instruments, "projects_per_lab": projects_per_lab, "researchers_per_project": researchers_per_project, "instruments_per_lab": instruments_per_lab, "total_people": total_people}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('labs'))}, {_fmt(inp.get('projects'))}, {_fmt(inp.get('researchers'))}, and {_fmt(inp.get('instruments'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The projects per lab is {_fmt(res['projects_per_lab'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The projects per lab are the projects over the labs, which is {_fmt(res['projects_per_lab'])}." , f"The researchers per project are the researchers over the projects, which is {_fmt(res['researchers_per_project'])}." , f"The instruments per lab are the instruments over the labs, which is {_fmt(res['instruments_per_lab'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the projects per lab times the labs gives {_fmt(_r5(res['projects_per_lab'] * (inp.get('labs'))))} which is the project count." 
def alt_agrees(inp, res):
    return abs(_r5(res['projects_per_lab'] * (inp.get('labs'))) - (inp.get('projects'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"projects per lab {_fmt(res['projects_per_lab'])}", f"researchers per project {_fmt(res['researchers_per_project'])}", f"instruments per lab {_fmt(res['instruments_per_lab'])}", f"total people {_fmt(res['total_people'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'labs': rng.randrange(2, 1001), 'projects': rng.randrange(2, 10001), 'researchers': rng.randrange(2, 100001), 'instruments': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["projects_per_lab"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a projects per lab above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'labs': 10, 'projects': 100, 'researchers': 500, 'instruments': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

