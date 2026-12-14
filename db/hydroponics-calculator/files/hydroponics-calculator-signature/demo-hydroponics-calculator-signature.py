"""Demo program for the Hydroponics Calculator Database (hydroponics-calculator-signature).
Run: python3 demo-hydroponics-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydroponics-calculator-signature record 1: What A Hydroponics Calculator Is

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
    tank = inp.get("tank_l")
    target = inp.get("ec_target")
    current = inp.get("ec_current")
    if not _is_num(tank) or tank < 1 or tank > 10000:
        return {"error": "The tank must be a number from one to ten thousand."}
    if not _is_num(target) or target < 0 or target > 5:
        return {"error": "The target strength must be a number from zero to five."}
    if not _is_num(current) or current < 0 or current > 5:
        return {"error": "The current strength must be a number from zero to five."}
    if current > target:
        return {"error": "The current strength must not be above the target strength."}
    deficit = _r5(target - current)
    dose_ml = _r5(deficit * tank * 2)
    dose_l = _r5(dose_ml / 1000)
    total = _r5(tank + dose_l)
    return {"tank_l": tank, "ec_target": target, "ec_current": current,
            "deficit_ec": deficit, "dose_ml": dose_ml,
            "dose_l": dose_l, "total_l": total}
def _inputs_phrase(inp):
    return f"a tank of {_fmt(inp.get('tank_l'))} litres at strength {_fmt(inp.get('ec_current'))} with a target of {_fmt(inp.get('ec_target'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dose is the deficit times the tank times two, which is {_fmt(res['dose_ml'])} millilitres." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The deficit is {_fmt(inp.get('ec_target'))} minus {_fmt(inp.get('ec_current'))}, which is {_fmt(res['deficit_ec'])}." , f"The dose is {_fmt(res['deficit_ec'])} times {_fmt(inp.get('tank_l'))} times two, which is {_fmt(res['dose_ml'])}." , f"The dose in litres is {_fmt(res['dose_ml'])} over one thousand, which is {_fmt(res['dose_l'])}." ]
def alt_line(inp, res):
    return f"Check the total the other way: the tank plus the dose in litres is {_fmt(_r5(inp.get('tank_l') + res['dose_l']))}, which is the total." 
def alt_agrees(inp, res):
    return abs(res["total_l"] - (res["tank_l"] + res["dose_l"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"deficit {_fmt(res['deficit_ec'])}", f"dose in millilitres {_fmt(res['dose_ml'])}", f"dose in litres {_fmt(res['dose_l'])}", f"total {_fmt(res['total_l'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        tank = rng.randrange(1, 10001)
        target = rng.randrange(0, 51) / 10
        current = target * rng.randrange(0, 101) / 100
        if (target - current) * tank * 2 > 1000:
            over += 1
    return f'100 seeded tanks: {over} with a dose over one thousand millilitres and {100 - over} at or under it.'

inputs = {'tank_l': 100, 'ec_target': 2.0, 'ec_current': 1.2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

