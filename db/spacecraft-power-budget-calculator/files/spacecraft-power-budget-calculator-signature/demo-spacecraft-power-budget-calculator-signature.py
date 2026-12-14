"""Demo program for the Spacecraft Power Budget Calculator Database (spacecraft-power-budget-calculator-signature).
Run: python3 demo-spacecraft-power-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# spacecraft-power-budget-calculator-signature record 1: What A Spacecraft Power Budget Calculator Is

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
    solar_w = inp.get("solar_w")
    if not _is_whole(solar_w) or solar_w < 10 or solar_w > 10000:
        return {"error": "The solar power must be a whole number from ten to ten thousand."}
    battery_wh = inp.get("battery_wh")
    if not _is_whole(battery_wh) or battery_wh < 10 or battery_wh > 10000:
        return {"error": "The battery energy must be a whole number from ten to ten thousand."}
    load_w = inp.get("load_w")
    if not _is_whole(load_w) or load_w < 10 or load_w > 10000:
        return {"error": "The load must be a whole number from ten to ten thousand."}
    eclipse_min = inp.get("eclipse_min")
    if not _is_whole(eclipse_min) or eclipse_min < 1 or eclipse_min > 1000:
        return {"error": "The eclipse must be a whole number from one to one thousand."}
    surplus = _r5(solar_w - load_w)
    eclipse_energy = _r5(load_w * eclipse_min / 60)
    battery_margin = _r5(battery_wh - eclipse_energy)
    endurance = _r5(battery_wh / load_w)
    return {"solar_w": int(solar_w), "battery_wh": int(battery_wh), "load_w": int(load_w), "eclipse_min": int(eclipse_min), "surplus": surplus, "eclipse_energy": eclipse_energy, "battery_margin": battery_margin, "endurance": endurance}
def _inputs_phrase(inp):
    return f"a spacecraft power budget calculator with solar power {_fmt(inp.get('solar_w'))} watts, battery energy {_fmt(inp.get('battery_wh'))} watt hours, load {_fmt(inp.get('load_w'))} watts and eclipse {_fmt(inp.get('eclipse_min'))} minutes"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The surplus power is the solar power minus the load, which is {_fmt(res['surplus'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The surplus power is the solar power minus the load, which is {_fmt(res['surplus'])}.", f"The eclipse energy is the load times the eclipse minutes over sixty, which is {_fmt(res['eclipse_energy'])}.", f"The battery margin is the battery energy minus the eclipse energy, which is {_fmt(res['battery_margin'])}."]
def alt_line(inp, res):
    return f"Check the eclipse energy the other way: the load times the eclipse minutes over sixty, which is {_fmt(_r5(res['load_w'] * res['eclipse_min'] / 60))}."
def alt_agrees(inp, res):
    return abs(res['eclipse_energy'] - (_r5(res['load_w'] * res['eclipse_min'] / 60))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"surplus power {_fmt(res['surplus'])}", f"eclipse energy {_fmt(res['eclipse_energy'])}", f"battery margin {_fmt(res['battery_margin'])}", f"endurance {_fmt(res['endurance'])}"]
def seeded_hundred():
    rng = random.Random(1358)
    over = 0
    for _ in range(100):
        solar_w = rng.randrange(10, 10001)
        battery_wh = rng.randrange(10, 10001)
        load_w = rng.randrange(10, 10001)
        eclipse_min = rng.randrange(1, 1001)
        s = calc_compute({'solar_w': solar_w, 'battery_wh': battery_wh, 'load_w': load_w, 'eclipse_min': eclipse_min})
        if s['surplus'] > 100:
            over += 1
    return f'100 seeded spacecraft power budget calculators: {over} with surplus power over one hundred and {100 - over} at or under it.'

inputs = {'solar_w': 500, 'battery_wh': 200, 'load_w': 300, 'eclipse_min': 30}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

