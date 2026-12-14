"""Demo program for the Sensor Network Coverage Calculator Database (sensor-network-coverage-calculator-signature).
Run: python3 demo-sensor-network-coverage-calculator-signature.py
The calculator computes from the numbers given.
"""
# sensor-network-coverage-calculator-signature record 1: What A Sensor Network Coverage Calculator Is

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
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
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
    rng = inp.get("range_m")
    area = inp.get("area_km2")
    targets = inp.get("targets")
    if not _is_whole(sensors) or sensors < 1 or sensors > 100000:
        return {"error": "The sensors must be a whole number from one to one hundred thousand."}
    if not _is_num(rng) or rng < 0 or rng > 10000:
        return {"error": "The range must be a number from zero to ten thousand."}
    if not _is_num(area) or area <= 0 or area > 1000000:
        return {"error": "The area must be a number greater than zero and no more than one million."}
    if not _is_whole(targets) or targets < 1 or targets > 1000000:
        return {"error": "The targets must be a whole number from one to one million."}
    per = _r5(math.pi * rng * rng / 1000000)
    total = _r5(sensors * per)
    pct = _r5(total / area * 100)
    spt = _r5(sensors / targets)
    return {"sensors": int(sensors), "range_m": rng,
            "area_km2": area, "targets": int(targets),
            "coverage_per_sensor_km2": per, "total_coverage_km2": total,
            "coverage_pct": pct, "sensors_per_target": spt}
def _inputs_phrase(inp):
    return f"a sensor network of {_fmt(inp.get('sensors'))} sensors with range {_fmt(inp.get('range_m'))} metres over {_fmt(inp.get('area_km2'))} square kilometres for {_fmt(inp.get('targets'))} targets" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The coverage per sensor is pi times {_fmt(inp.get('range_m'))} squared over one million, which is {_fmt(res['coverage_per_sensor_km2'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The coverage per sensor is pi times {_fmt(inp.get('range_m'))} squared over one million, which is {_fmt(res['coverage_per_sensor_km2'])}." , f"The total coverage is {_fmt(inp.get('sensors'))} times {_fmt(res['coverage_per_sensor_km2'])}, which is {_fmt(res['total_coverage_km2'])}." , f"The coverage is {_fmt(res['total_coverage_km2'])} over {_fmt(inp.get('area_km2'))} times one hundred, which is {_fmt(res['coverage_pct'])}." ]
def alt_line(inp, res):
    return f"Check the coverage the other way: the coverage over one hundred times the area is {_fmt(_r5(res['coverage_pct'] / 100 * res['area_km2']))}, which is the total coverage." 
def alt_agrees(inp, res):
    return abs(_r5(res["coverage_pct"] / 100 * res["area_km2"]) - res["total_coverage_km2"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"coverage per sensor {_fmt(res['coverage_per_sensor_km2'])}", f"total coverage {_fmt(res['total_coverage_km2'])}", f"coverage {_fmt(res['coverage_pct'])}", f"sensors per target {_fmt(res['sensors_per_target'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 100001) / 10
        if math.pi * r * r / 1000000 > 0.1:
            over += 1
    return f'100 seeded networks: {over} with a coverage per sensor over one tenth and {100 - over} at or under it.'

inputs = {'sensors': 100, 'range_m': 100, 'area_km2': 10, 'targets': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

