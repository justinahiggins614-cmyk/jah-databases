"""Demo program for the Weather Forecasting Calculator Database (weather-forecasting-calculator-signature).
Run: python3 demo-weather-forecasting-calculator-signature.py
The calculator computes from the numbers given.
"""
# weather-forecasting-calculator-signature record 1: What A Weather Forecasting Calculator Is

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
    t = inp.get("temperature_c")
    td = inp.get("dewpoint_c")
    if not _is_num(t) or t < -100 or t > 100:
        return {"error": "The temperature must be a number from minus one hundred to one hundred."}
    if not _is_num(td) or td < -100 or td > 100:
        return {"error": "The dewpoint must be a number from minus one hundred to one hundred."}
    if td > t:
        return {"error": "The dewpoint must not be above the temperature."}
    spread = _r5(t - td)
    rh = _r5(100 * math.exp((17.625 * td / (243.04 + td)) - (17.625 * t / (243.04 + t))))
    base = _r5(spread * 125)
    tf = _r5(t * 9 / 5 + 32)
    return {"temperature_c": t, "dewpoint_c": td,
            "dewpoint_spread_c": spread, "relative_humidity_pct": rh,
            "cloud_base_m": base, "temperature_f": tf}
def _inputs_phrase(inp):
    return f"air at {_fmt(inp.get('temperature_c'))} degrees with a dewpoint of {_fmt(inp.get('dewpoint_c'))} degrees" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dewpoint spread is {_fmt(inp.get('temperature_c'))} minus {_fmt(inp.get('dewpoint_c'))}, which is {_fmt(res['dewpoint_spread_c'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dewpoint spread is {_fmt(inp.get('temperature_c'))} minus {_fmt(inp.get('dewpoint_c'))}, which is {_fmt(res['dewpoint_spread_c'])}." , f"The relative humidity is one hundred times the exponential of the dewpoint term minus the temperature term, which is {_fmt(res['relative_humidity_pct'])}." , f"The cloud base is {_fmt(res['dewpoint_spread_c'])} times one hundred and twenty-five, which is {_fmt(res['cloud_base_m'])}." ]
def alt_line(inp, res):
    return f"Check the cloud base the other way: the cloud base over one hundred and twenty-five is {_fmt(_r5(res['cloud_base_m'] / 125))}, which is the dewpoint spread." 
def alt_agrees(inp, res):
    return abs(res["cloud_base_m"] / 125 - res["dewpoint_spread_c"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dewpoint spread {_fmt(res['dewpoint_spread_c'])}", f"relative humidity {_fmt(res['relative_humidity_pct'])}", f"cloud base {_fmt(res['cloud_base_m'])}", f"temperature in Fahrenheit {_fmt(res['temperature_f'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        t = rng.randrange(-10000, 10001) / 100
        td = rng.randrange(-10000, 10001) / 100
        if td <= t and t - td > 5:
            over += 1
    return f'100 seeded airs: {over} with a spread over five and {100 - over} at or under it.'

inputs = {'temperature_c': 20, 'dewpoint_c': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

