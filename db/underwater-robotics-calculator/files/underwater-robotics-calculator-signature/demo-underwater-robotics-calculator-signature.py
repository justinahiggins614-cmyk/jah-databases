"""Demo program for the Underwater Robotics Calculator Database (underwater-robotics-calculator-signature).
Run: python3 demo-underwater-robotics-calculator-signature.py
The calculator computes from the numbers given.
"""
# underwater-robotics-calculator-signature record 1: What An Underwater Robotics Calculator Is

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
    depth = inp.get("depth_m")
    v = inp.get("speed_m_s")
    batt = inp.get("battery_wh")
    pw = inp.get("power_w")
    if not _is_num(depth) or depth < 0 or depth > 11000:
        return {"error": "The depth must be a number from zero to eleven thousand."}
    if not _is_num(v) or v < 0 or v > 10:
        return {"error": "The speed must be a number from zero to ten."}
    if not _is_num(batt) or batt < 1 or batt > 100000:
        return {"error": "The battery must be a number from one to one hundred thousand."}
    if not _is_num(pw) or pw < 1 or pw > 10000:
        return {"error": "The power must be a number from one to ten thousand."}
    endurance = _r5(batt / pw)
    rng = _r5(v * endurance * 3.6)
    pressure = _r5(1 + depth * 0.1)
    delay = _r5(depth / 1500 * 2)
    return {"depth_m": depth, "speed_m_s": v, "battery_wh": batt, "power_w": pw,
            "endurance_h": endurance, "range_km": rng, "pressure_bar": pressure,
            "signal_delay_s": delay}
def _inputs_phrase(inp):
    return f"a robot at {_fmt(inp.get('depth_m'))} depth moving at {_fmt(inp.get('speed_m_s'))} with a battery of {_fmt(inp.get('battery_wh'))} and power of {_fmt(inp.get('power_w'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The endurance is the battery over the power, which is {_fmt(res['endurance_h'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The endurance is {_fmt(inp.get('battery_wh'))} over {_fmt(inp.get('power_w'))}, which is {_fmt(res['endurance_h'])}." , f"The range is {_fmt(inp.get('speed_m_s'))} times {_fmt(res['endurance_h'])} times three and six tenths, which is {_fmt(res['range_km'])}." , f"The pressure is one plus {_fmt(inp.get('depth_m'))} times one tenth, which is {_fmt(res['pressure_bar'])}." ]
def alt_line(inp, res):
    return f"Check the delay the other way: the depth over fifteen hundred times two is {_fmt(_r5(inp.get('depth_m') / 1500 * 2))}, which is the signal delay." 
def alt_agrees(inp, res):
    return abs(res["signal_delay_s"] - inp["depth_m"] / 1500 * 2) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"endurance {_fmt(res['endurance_h'])}", f"range {_fmt(res['range_km'])}", f"pressure {_fmt(res['pressure_bar'])}", f"signal delay {_fmt(res['signal_delay_s'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 100001)
        p = rng.randrange(1, 10001)
        if b / p > 100:
            over += 1
    return f'100 seeded robots: {over} with endurance over one hundred hours and {100 - over} at or under it.'

inputs = {'depth_m': 1000, 'speed_m_s': 1.5, 'battery_wh': 10, 'power_w': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

