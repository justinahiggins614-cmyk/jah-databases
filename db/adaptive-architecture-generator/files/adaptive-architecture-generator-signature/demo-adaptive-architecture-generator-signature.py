"""Demo program for the Adaptive Architecture Generator Database (adaptive-architecture-generator-signature).
Run: python3 demo-adaptive-architecture-generator-signature.py
The calculator computes from the numbers given.
"""
# adaptive-architecture-generator-signature record 1: What An Adaptive Architecture Generator Is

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
    buildings = inp.get("buildings")
    modules = inp.get("modules")
    sensors = inp.get("sensors")
    changes = inp.get("changes")
    if not _is_whole(buildings) or buildings < 2 or buildings > 100:
        return {"error": "The building count must be a whole number from two to one hundred."}
    if not _is_whole(modules) or modules < 2 or modules > 10000:
        return {"error": "The module count must be a whole number from two to ten thousand."}
    if not _is_whole(sensors) or sensors < 0 or sensors > 100000:
        return {"error": "The sensor count must be a whole number from zero to one hundred thousand."}
    if not _is_whole(changes) or changes < 0 or changes > 10000:
        return {"error": "The change count must be a whole number from zero to ten thousand."}
    modules_per_building = _r5(inp.get("modules") / inp.get("buildings") if inp.get("buildings") > 0 else 0)
    sensors_per_module = _r5(inp.get("sensors") / inp.get("modules") if inp.get("modules") > 0 else 0)
    changes_per_building = _r5(inp.get("changes") / inp.get("buildings") if inp.get("buildings") > 0 else 0)
    total_parts = _r5(inp.get("buildings") + inp.get("modules"))
    return {"buildings": buildings, "modules": modules, "sensors": sensors, "changes": changes, "modules_per_building": modules_per_building, "sensors_per_module": sensors_per_module, "changes_per_building": changes_per_building, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('buildings'))}, {_fmt(inp.get('modules'))}, {_fmt(inp.get('sensors'))}, and {_fmt(inp.get('changes'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The modules per building is {_fmt(res['modules_per_building'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The modules per building are the modules over the buildings, which is {_fmt(res['modules_per_building'])}." , f"The sensors per module are the sensors over the modules, which is {_fmt(res['sensors_per_module'])}." , f"The changes per building are the changes over the buildings, which is {_fmt(res['changes_per_building'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the modules per building times the buildings gives {_fmt(_r5(res['modules_per_building'] * (inp.get('buildings'))))} which is the module count." 
def alt_agrees(inp, res):
    return abs(_r5(res['modules_per_building'] * (inp.get('buildings'))) - (inp.get('modules'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"modules per building {_fmt(res['modules_per_building'])}", f"sensors per module {_fmt(res['sensors_per_module'])}", f"changes per building {_fmt(res['changes_per_building'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'buildings': rng.randrange(2, 101), 'modules': rng.randrange(2, 10001), 'sensors': rng.randrange(0, 100001), 'changes': rng.randrange(0, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["modules_per_building"] > 100.0:
            over += 1
    return f'100 seeded sets: {over} have a modules per building above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'buildings': 10, 'modules': 1000, 'sensors': 10000, 'changes': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

