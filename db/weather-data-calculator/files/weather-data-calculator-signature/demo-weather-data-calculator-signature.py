"""Demo program for the Weather Data Calculator Database (weather-data-calculator-signature).
Run: python3 demo-weather-data-calculator-signature.py
The calculator computes from the numbers given.
"""
# weather-data-calculator-signature record 1: What A Weather Data Calculator Is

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
    temp = inp.get("temp")
    humidity = inp.get("humidity")
    if not _is_num(temp) or temp < -100 or temp > 100:
        return {"error": "The temperature must be a number from -100 to 100."}
    if not _is_num(humidity) or humidity < 0 or humidity > 100:
        return {"error": "The humidity must be a number from 0 to 100."}
    dew_point = _r5(temp - (100 - humidity) / 5)
    fahrenheit = _r5(temp * 9 / 5 + 32)
    comfort_index = _r5(temp + humidity / 10)
    return {"temp": temp, "humidity": humidity, "dew_point": dew_point, "fahrenheit": fahrenheit, "comfort_index": comfort_index}
def _inputs_phrase(inp):
    return f"a weather data calculator with temperature {_fmt(inp.get('temp'))} and humidity {_fmt(inp.get('humidity'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The dew point is {_fmt(res['dew_point'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The dew point is {_fmt(res['dew_point'])}.", f"The fahrenheit is {_fmt(res['fahrenheit'])}.", f"The comfort index is {_fmt(res['comfort_index'])}."]
def alt_line(inp, res):
    return f"Check the dew point the other way: the dew point plus one hundred minus the humidity over five is {_fmt(_r5(res['dew_point'] + (100 - res['humidity']) / 5))}, which is the temperature."
def alt_agrees(inp, res):
    return abs(res["dew_point"] + (100 - res["humidity"]) / 5 - res["temp"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"dew point {_fmt(res['dew_point'])}", f"fahrenheit {_fmt(res['fahrenheit'])}", f"comfort index {_fmt(res['comfort_index'])}", f"humidity {_fmt(res['humidity'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['temp'] = rng.randrange(-10000, 10000 + 1) / 100
        inp['humidity'] = rng.randrange(0, 10000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['dew_point'] > 18:
            over += 1
    return f'100 seeded weather data calculators: {over} with dew point over 18 and {100 - over} at or under it.'

inputs = {'temp': 30, 'humidity': 40}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

