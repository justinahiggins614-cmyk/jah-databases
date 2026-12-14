"""Demo program for the LiDAR Calculator Database (lidar-calculator-signature).
Run: python3 demo-lidar-calculator-signature.py
The calculator computes from the numbers given.
"""
# lidar-calculator-signature record 1: What A LiDAR Calculator Is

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
    rng = inp.get("range_m")
    res = inp.get("angular_resolution_deg")
    rate = inp.get("scan_rate_hz")
    if not _is_num(rng) or rng < 0 or rng > 1000:
        return {"error": "The range must be a number from zero to one thousand."}
    if not _is_num(res) or res <= 0 or res > 10:
        return {"error": "The angular resolution must be a number greater than zero and no more than ten."}
    if not _is_num(rate) or rate <= 0 or rate > 100:
        return {"error": "The scan rate must be a number greater than zero and no more than one hundred."}
    tof = _r5(2 * rng / 299792458 * 1000000)
    points = _r5(360 / res)
    pps = _r5(points * rate)
    period = _r5(1 / rate)
    return {"range_m": rng, "angular_resolution_deg": res, "scan_rate_hz": rate,
            "time_of_flight_us": tof, "points_per_scan": points,
            "points_per_second": pps, "scan_period_s": period}
def _inputs_phrase(inp):
    return f"a range of {_fmt(inp.get('range_m'))} metres with {_fmt(inp.get('angular_resolution_deg'))} degrees of resolution at {_fmt(inp.get('scan_rate_hz'))} hertz" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The time of flight is twice {_fmt(inp.get('range_m'))} over the speed of light, which is {_fmt(res['time_of_flight_us'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The time of flight is twice {_fmt(inp.get('range_m'))} over the speed of light, which is {_fmt(res['time_of_flight_us'])}." , f"The points per scan are a full turn over {_fmt(inp.get('angular_resolution_deg'))}, which is {_fmt(res['points_per_scan'])}." , f"The points per second are {_fmt(res['points_per_scan'])} times {_fmt(inp.get('scan_rate_hz'))}, which is {_fmt(res['points_per_second'])}." ]
def alt_line(inp, res):
    return f"Work it back: the points per second over the scan rate is {_fmt(_r5(res['points_per_second'] / res['scan_rate_hz']))}, the points per scan." 
def alt_agrees(inp, res):
    return res["points_per_second"] == _r5(res["points_per_scan"] * res["scan_rate_hz"])
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"time of flight {_fmt(res['time_of_flight_us'])}", f"points per scan {_fmt(res['points_per_scan'])}", f"points per second {_fmt(res['points_per_second'])}", f"scan period {_fmt(res['scan_period_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(0, 501)
        if 2 * r / 299792458 * 1000000 > 1:
            over += 1
    return f'100 seeded lidar ranges: {over} with more than one microsecond of flight time and {100 - over} at or under it.'

inputs = {'range_m': 150, 'angular_resolution_deg': 0.5, 'scan_rate_hz': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

