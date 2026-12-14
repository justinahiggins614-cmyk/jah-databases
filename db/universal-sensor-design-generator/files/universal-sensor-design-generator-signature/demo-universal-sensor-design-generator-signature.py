"""Demo program for the Universal Sensor Design Generator Database (universal-sensor-design-generator-signature).
Run: python3 demo-universal-sensor-design-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-sensor-design-generator-signature record 1: What An Universal Sensor Design Generator Is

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
    sensors = inp.get("sensors")
    readings = inp.get("readings")
    errors = inp.get("errors")
    designs = inp.get("designs")
    if not _is_whole(sensors) or sensors < 2 or sensors > 1000:
        return {"error": "The sensor count must be a whole number from two to one thousand."}
    if not _is_whole(readings) or readings < 2 or readings > 100000:
        return {"error": "The reading count must be a whole number from two to one hundred thousand."}
    if not _is_whole(errors) or errors < 0 or errors > 10000:
        return {"error": "The error count must be a whole number from zero to ten thousand."}
    if not _is_whole(designs) or designs < 2 or designs > 100:
        return {"error": "The design count must be a whole number from two to one hundred."}
    readings_per_sensor = _r5(inp.get("readings") / inp.get("sensors") if inp.get("sensors") > 0 else 0)
    error_rate = _r5(inp.get("errors") / inp.get("readings") * 100 if inp.get("readings") > 0 else 0)
    designs_per_sensor = _r5(inp.get("designs") / inp.get("sensors") if inp.get("sensors") > 0 else 0)
    total_counts = _r5(inp.get("sensors") + inp.get("readings"))
    return {"sensors": sensors, "readings": readings, "errors": errors, "designs": designs, "readings_per_sensor": readings_per_sensor, "error_rate": error_rate, "designs_per_sensor": designs_per_sensor, "total_counts": total_counts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('sensors'))}, {_fmt(inp.get('readings'))}, {_fmt(inp.get('errors'))}, and {_fmt(inp.get('designs'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The readings per sensor is {_fmt(res['readings_per_sensor'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The readings per sensor are the readings over the sensors, which is {_fmt(res['readings_per_sensor'])}." , f"The error rate is the errors over the readings, times one hundred, which is {_fmt(res['error_rate'])}." , f"The designs per sensor are the designs over the sensors, which is {_fmt(res['designs_per_sensor'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the readings per sensor times the sensors gives {_fmt(_r5(res['readings_per_sensor'] * (inp.get('sensors'))))} which is the reading count." 
def alt_agrees(inp, res):
    return abs(_r5(res['readings_per_sensor'] * (inp.get('sensors'))) - (inp.get('readings'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"readings per sensor {_fmt(res['readings_per_sensor'])}", f"error rate {_fmt(res['error_rate'])}", f"designs per sensor {_fmt(res['designs_per_sensor'])}", f"total counts {_fmt(res['total_counts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'sensors': rng.randrange(2, 1001), 'readings': rng.randrange(2, 100001), 'errors': rng.randrange(0, 10001), 'designs': rng.randrange(2, 101)}
        res = calc_compute(vs)
        if "error" not in res and res["readings_per_sensor"] > 1000.0:
            over += 1
    return f'100 seeded sets: {over} have a readings per sensor above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'sensors': 10, 'readings': 10000, 'errors': 50, 'designs': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

