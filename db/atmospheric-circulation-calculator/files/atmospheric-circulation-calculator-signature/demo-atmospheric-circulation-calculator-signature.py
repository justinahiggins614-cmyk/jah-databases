"""Demo program for the Atmospheric Circulation Calculator Database (atmospheric-circulation-calculator-signature).
Run: python3 demo-atmospheric-circulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# atmospheric-circulation-calculator-signature record 1: What A Atmospheric Circulation Calculator Is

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
    wind = inp.get("wind_speed_ms")
    lat = inp.get("latitude_deg")
    if not _is_num(wind) or wind < 0 or wind > 200:
        return {"error": "The wind speed must be a number from zero to two hundred."}
    if not _is_num(lat) or lat < -90 or lat > 90:
        return {"error": "The latitude must be a number from minus ninety to ninety."}
    sin_lat = _r5(math.sin(math.radians(lat)))
    cor = _r5(2 * 7.2921e-5 * sin_lat)
    period = _r5(2 * math.pi / abs(cor) / 3600) if cor != 0 else 0
    per_h = _r5(cor * 3600)
    return {"wind_speed_ms": wind, "latitude_deg": lat,
            "sine_latitude": sin_lat, "coriolis_parameter": cor,
            "inertial_period_h": period, "coriolis_per_hour": per_h}
def _inputs_phrase(inp):
    return f"a wind of {_fmt(inp.get('wind_speed_ms'))} metres per second at latitude {_fmt(inp.get('latitude_deg'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The sine of the latitude is {_fmt(res['sine_latitude'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The sine of the latitude is {_fmt(res['sine_latitude'])}." , f"The Coriolis parameter is two times seven point two nine two one times ten to the minus five times {_fmt(res['sine_latitude'])}, which is {_fmt(res['coriolis_parameter'])}." , f"The Coriolis per hour is {_fmt(res['coriolis_parameter'])} times three thousand six hundred, which is {_fmt(res['coriolis_per_hour'])}." ]
def alt_line(inp, res):
    return f"Check the Coriolis per hour the other way: the Coriolis parameter times three thousand six hundred is {_fmt(_r5(res['coriolis_parameter'] * 3600))}, which is the Coriolis per hour." 
def alt_agrees(inp, res):
    return abs(res["coriolis_parameter"] * 3600 - res["coriolis_per_hour"]) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"sine of the latitude {_fmt(res['sine_latitude'])}", f"Coriolis parameter {_fmt(res['coriolis_parameter'])}", f"inertial period {_fmt(res['inertial_period_h'])}", f"Coriolis per hour {_fmt(res['coriolis_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        lat = rng.randrange(-9000, 9001) / 100
        if abs(math.sin(math.radians(lat))) > 0.5:
            over += 1
    return f'100 seeded latitudes: {over} with a sine over one half in size and {100 - over} at or under it.'

inputs = {'wind_speed_ms': 10, 'latitude_deg': 45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

