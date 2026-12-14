"""Demo program for the Lunar Industrial Development Calculator Database (lunar-industrial-development-calculator-signature).
Run: python3 demo-lunar-industrial-development-calculator-signature.py
The calculator computes from the numbers given.
"""
# lunar-industrial-development-calculator-signature record 1: What A Lunar Industrial Development Calculator Is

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
    sites = inp.get("sites")
    plants = inp.get("plants")
    workers = inp.get("workers")
    output = inp.get("output")
    if not _is_whole(sites) or sites < 2 or sites > 1000:
        return {"error": "The site count must be a whole number from two to one thousand."}
    if not _is_whole(plants) or plants < 2 or plants > 1000:
        return {"error": "The plant count must be a whole number from two to one thousand."}
    if not _is_whole(workers) or workers < 2 or workers > 100000:
        return {"error": "The worker count must be a whole number from two to one hundred thousand."}
    if not _is_whole(output) or output < 2 or output > 1000000:
        return {"error": "The output count must be a whole number from two to one million."}
    workers_per_site = _r5(inp.get("workers") / inp.get("sites") if inp.get("sites") > 0 else 0)
    plants_per_site = _r5(inp.get("plants") / inp.get("sites") if inp.get("sites") > 0 else 0)
    output_per_worker = _r5(inp.get("output") / inp.get("workers") if inp.get("workers") > 0 else 0)
    total_yield = _r5(inp.get("output") + inp.get("workers"))
    return {"sites": sites, "plants": plants, "workers": workers, "output": output, "workers_per_site": workers_per_site, "plants_per_site": plants_per_site, "output_per_worker": output_per_worker, "total_yield": total_yield}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('sites'))}, {_fmt(inp.get('plants'))}, {_fmt(inp.get('workers'))}, and {_fmt(inp.get('output'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The workers per site is {_fmt(res['workers_per_site'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The workers per site are the workers over the sites, which is {_fmt(res['workers_per_site'])}." , f"The plants per site are the plants over the sites, which is {_fmt(res['plants_per_site'])}." , f"The output per worker are the output over the workers, which is {_fmt(res['output_per_worker'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the workers per site times the sites gives {_fmt(_r5(res['workers_per_site'] * (inp.get('sites'))))} which is the worker count." 
def alt_agrees(inp, res):
    return abs(_r5(res['workers_per_site'] * (inp.get('sites'))) - (inp.get('workers'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"workers per site {_fmt(res['workers_per_site'])}", f"plants per site {_fmt(res['plants_per_site'])}", f"output per worker {_fmt(res['output_per_worker'])}", f"total yield {_fmt(res['total_yield'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'sites': rng.randrange(2, 1001), 'plants': rng.randrange(2, 1001), 'workers': rng.randrange(2, 100001), 'output': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["workers_per_site"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a workers per site above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'sites': 10, 'plants': 20, 'workers': 1000, 'output': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

