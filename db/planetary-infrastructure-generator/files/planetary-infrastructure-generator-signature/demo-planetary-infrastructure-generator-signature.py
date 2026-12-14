"""Demo program for the Planetary Infrastructure Generator Database (planetary-infrastructure-generator-signature).
Run: python3 demo-planetary-infrastructure-generator-signature.py
The calculator computes from the numbers given.
"""
# planetary-infrastructure-generator-signature record 1: What A Planetary Infrastructure Generator Is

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
    bases = inp.get("bases")
    modules = inp.get("modules")
    crews = inp.get("crews")
    power = inp.get("power")
    if not _is_whole(bases) or bases < 2 or bases > 1000:
        return {"error": "The base count must be a whole number from two to one thousand."}
    if not _is_whole(modules) or modules < 2 or modules > 10000:
        return {"error": "The module count must be a whole number from two to ten thousand."}
    if not _is_whole(crews) or crews < 2 or crews > 100000:
        return {"error": "The crew count must be a whole number from two to one hundred thousand."}
    if not _is_whole(power) or power < 2 or power > 1000000:
        return {"error": "The power count must be a whole number from two to one million."}
    modules_per_base = _r5(inp.get("modules") / inp.get("bases") if inp.get("bases") > 0 else 0)
    crew_per_base = _r5(inp.get("crews") / inp.get("bases") if inp.get("bases") > 0 else 0)
    power_per_crew = _r5(inp.get("power") / inp.get("crews") if inp.get("crews") > 0 else 0)
    total_units = _r5(inp.get("modules") + inp.get("crews"))
    return {"bases": bases, "modules": modules, "crews": crews, "power": power, "modules_per_base": modules_per_base, "crew_per_base": crew_per_base, "power_per_crew": power_per_crew, "total_units": total_units}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('bases'))}, {_fmt(inp.get('modules'))}, {_fmt(inp.get('crews'))}, and {_fmt(inp.get('power'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modules per base is {_fmt(res['modules_per_base'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modules per base are the modules over the bases, which is {_fmt(res['modules_per_base'])}." , f"The crew per base are the crew over the bases, which is {_fmt(res['crew_per_base'])}." , f"The power per crew are the power over the crew, which is {_fmt(res['power_per_crew'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the modules per base times the bases gives {_fmt(_r5(res['modules_per_base'] * (inp.get('bases'))))} which is the module count." 
def alt_agrees(inp, res):
    return abs(_r5(res['modules_per_base'] * (inp.get('bases'))) - (inp.get('modules'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modules per base {_fmt(res['modules_per_base'])}", f"crew per base {_fmt(res['crew_per_base'])}", f"power per crew {_fmt(res['power_per_crew'])}", f"total units {_fmt(res['total_units'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'bases': rng.randrange(2, 1001), 'modules': rng.randrange(2, 10001), 'crews': rng.randrange(2, 100001), 'power': rng.randrange(2, 1000001)}
        res = calc_compute(vs)
        if "error" not in res and res["modules_per_base"] > 10.0:
            over += 1
    return f'100 seeded sets: {over} have a modules per base above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'bases': 10, 'modules': 100, 'crews': 200, 'power': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

