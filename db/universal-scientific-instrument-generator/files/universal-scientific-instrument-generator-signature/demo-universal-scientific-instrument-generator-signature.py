"""Demo program for the Universal Scientific Instrument Generator Database (universal-scientific-instrument-generator-signature).
Run: python3 demo-universal-scientific-instrument-generator-signature.py
The calculator computes from the numbers given.
"""
# universal-scientific-instrument-generator-signature record 1: What An Universal Scientific Instrument Generator Is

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
    instruments = inp.get("instruments")
    sensors = inp.get("sensors")
    readings = inp.get("readings")
    calibrations = inp.get("calibrations")
    if not _is_whole(instruments) or instruments < 2 or instruments > 1000:
        return {"error": "The instrument count must be a whole number from two to one thousand."}
    if not _is_whole(sensors) or sensors < 2 or sensors > 10000:
        return {"error": "The sensor count must be a whole number from two to ten thousand."}
    if not _is_whole(readings) or readings < 2 or readings > 1000000:
        return {"error": "The reading count must be a whole number from two to one million."}
    if not _is_whole(calibrations) or calibrations < 2 or calibrations > 10000:
        return {"error": "The calibration count must be a whole number from two to ten thousand."}
    sensors_per_instrument = _r5(inp.get("sensors") / inp.get("instruments") if inp.get("instruments") > 0 else 0)
    readings_per_sensor = _r5(inp.get("readings") / inp.get("sensors") if inp.get("sensors") > 0 else 0)
    calibrations_per_instrument = _r5(inp.get("calibrations") / inp.get("instruments") if inp.get("instruments") > 0 else 0)
    total_parts = _r5(inp.get("sensors") + inp.get("readings"))
    return {"instruments": instruments, "sensors": sensors, "readings": readings, "calibrations": calibrations, "sensors_per_instrument": sensors_per_instrument, "readings_per_sensor": readings_per_sensor, "calibrations_per_instrument": calibrations_per_instrument, "total_parts": total_parts}
def _inputs_phrase(inp):
    return f"four inputs {_fmt(inp.get('instruments'))}, {_fmt(inp.get('sensors'))}, {_fmt(inp.get('readings'))}, and {_fmt(inp.get('calibrations'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sensors per instrument is {_fmt(res['sensors_per_instrument'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sensors per instrument are the sensors over the instruments, which is {_fmt(res['sensors_per_instrument'])}." , f"The readings per sensor are the readings over the sensors, which is {_fmt(res['readings_per_sensor'])}." , f"The calibrations per instrument are the calibrations over the instruments, which is {_fmt(res['calibrations_per_instrument'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the sensors per instrument times the instruments gives {_fmt(_r5(res['sensors_per_instrument'] * (inp.get('instruments'))))} which is the sensor count." 
def alt_agrees(inp, res):
    return abs(_r5(res['sensors_per_instrument'] * (inp.get('instruments'))) - (inp.get('sensors'))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sensors per instrument {_fmt(res['sensors_per_instrument'])}", f"readings per sensor {_fmt(res['readings_per_sensor'])}", f"calibrations per instrument {_fmt(res['calibrations_per_instrument'])}", f"total parts {_fmt(res['total_parts'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        vs = {'instruments': rng.randrange(2, 1001), 'sensors': rng.randrange(2, 10001), 'readings': rng.randrange(2, 1000001), 'calibrations': rng.randrange(2, 10001)}
        res = calc_compute(vs)
        if "error" not in res and res["sensors_per_instrument"] > 20.0:
            over += 1
    return f'100 seeded sets: {over} have a sensors per instrument above the textbook value and {100 - over} have it at or below the textbook value.'

inputs = {'instruments': 10, 'sensors': 200, 'readings': 10000, 'calibrations': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

