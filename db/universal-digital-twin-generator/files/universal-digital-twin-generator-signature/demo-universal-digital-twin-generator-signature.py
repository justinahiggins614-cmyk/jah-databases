"""Demo program for the Universal Digital Twin Generator Database (universal-digital-twin-generator-signature).
Run: python3 demo-universal-digital-twin-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-digital-twin-generator-signature record 1: What An Universal Digital Twin Generator Is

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
    twins = inp.get("twins")
    sensors = inp.get("sensors")
    updates = inp.get("updates")
    models = inp.get("models")
    if not _is_whole(twins) or twins < 2 or twins > 1000:
        return {"error": "The twin count must be a whole number from two to one thousand."}
    if not _is_whole(sensors) or sensors < 2 or sensors > 100000:
        return {"error": "The sensor count must be a whole number from two to one hundred thousand."}
    if not _is_whole(updates) or updates < 2 or updates > 1000000:
        return {"error": "The update count must be a whole number from two to one million."}
    if not _is_whole(models) or models < 2 or models > 1000:
        return {"error": "The model count must be a whole number from two to one thousand."}
    sensors_per_twin = _r5(inp.get("sensors") / inp.get("twins") if inp.get("twins") > 0 else 0)
    updates_per_sensor = _r5(inp.get("updates") / inp.get("sensors") if inp.get("sensors") > 0 else 0)
    models_per_twin = _r5(inp.get("models") / inp.get("twins") if inp.get("twins") > 0 else 0)
    total_signals = _r5(inp.get("sensors") + inp.get("updates"))
    return {"twins": twins, "sensors": sensors, "updates": updates, "models": models, "sensors_per_twin": sensors_per_twin, "updates_per_sensor": updates_per_sensor, "models_per_twin": models_per_twin, "total_signals": total_signals}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('twins'))}, {_fmt(inp.get('sensors'))}, {_fmt(inp.get('updates'))}, and {_fmt(inp.get('models'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensors per twin is {_fmt(res['sensors_per_twin'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensors per twin are the sensors over the twins, which is {_fmt(res['sensors_per_twin'])}." , f"The updates per sensor are the updates over the sensors, which is {_fmt(res['updates_per_sensor'])}." , f"The models per twin are the models over the twins, which is {_fmt(res['models_per_twin'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the sensors per twin times the twins gives {_fmt(_r5(res['sensors_per_twin'] * (inp.get('twins'))))} which is the sensor count." 
def alt_agrees(inp, res):
    return abs(_r5(res['sensors_per_twin'] * (inp.get('twins'))) - (inp.get('sensors'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensors per twin {_fmt(res['sensors_per_twin'])}", f"updates per sensor {_fmt(res['updates_per_sensor'])}", f"models per twin {_fmt(res['models_per_twin'])}", f"total signals {_fmt(res['total_signals'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'twins': rng.randrange(2, 1001), 'sensors': rng.randrange(2, 100001), 'updates': rng.randrange(2, 1000001), 'models': rng.randrange(2, 1001)}
        res = calc_compute(vs)
        if "error" not in res and res["sensors_per_twin"] > 50.0:
            over += 1
    return f'100 seeded sets: {over} have a sensors per twin above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'twins': 10, 'sensors': 500, 'updates': 10000, 'models': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

