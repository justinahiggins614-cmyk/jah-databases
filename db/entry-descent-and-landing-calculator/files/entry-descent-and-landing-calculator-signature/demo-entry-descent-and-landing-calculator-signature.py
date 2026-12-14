"""Demo program for the Entry, Descent and Landing Calculator Database (entry-descent-and-landing-calculator-signature).
Run: python3 demo-entry-descent-and-landing-calculator-signature.py
The calculator computes from the numbers given.
"""
# entry-descent-and-landing-calculator-signature record 1: What An Entry, Descent and Landing Calculator Is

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
    entry_velocity = inp.get("entry_velocity")
    if not _is_whole(entry_velocity) or entry_velocity < 100 or entry_velocity > 20000:
        return {"error": "The entry velocity must be a whole number from one hundred to twenty thousand."}
    altitude_km = inp.get("altitude_km")
    if not _is_whole(altitude_km) or altitude_km < 1 or altitude_km > 1000:
        return {"error": "The altitude must be a whole number from one to one thousand."}
    drag = inp.get("drag")
    if not _is_num(drag) or drag < 0.01 or drag > 10:
        return {"error": "The drag factor must be a number from one hundredth to ten."}
    time_s = inp.get("time_s")
    if not _is_whole(time_s) or time_s < 1 or time_s > 10000:
        return {"error": "The time must be a whole number from one to ten thousand."}
    descent_rate = _r5(altitude_km * 1000 / time_s)
    velocity_loss = _r5(entry_velocity - descent_rate)
    deceleration = _r5(velocity_loss / time_s * drag)
    distance = _r5(descent_rate * time_s)
    return {"entry_velocity": int(entry_velocity), "altitude_km": int(altitude_km), "drag": drag, "time_s": int(time_s), "descent_rate": descent_rate, "velocity_loss": velocity_loss, "deceleration": deceleration, "distance": distance}
def _inputs_phrase(inp):
    return f"a entry descent and landing calculator with entry velocity {_fmt(inp.get('entry_velocity'))} metres per second, altitude {_fmt(inp.get('altitude_km'))} kilometres, drag factor {_fmt(inp.get('drag'))} factor and time {_fmt(inp.get('time_s'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The descent rate is the altitude times one thousand over the time, which is {_fmt(res['descent_rate'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The descent rate is the altitude times one thousand over the time, which is {_fmt(res['descent_rate'])}.", f"The velocity loss is the entry velocity minus the descent rate, which is {_fmt(res['velocity_loss'])}.", f"The deceleration is the velocity loss over the time, times the drag factor, which is {_fmt(res['deceleration'])}."]
def alt_line(inp, res):
    return f"Check the distance the other way: the descent rate times the time, which is {_fmt(_r5(res['descent_rate'] * res['time_s']))}."
def alt_agrees(inp, res):
    return abs(res['distance'] - (_r5(res['descent_rate'] * res['time_s']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"descent rate {_fmt(res['descent_rate'])}", f"velocity loss {_fmt(res['velocity_loss'])}", f"deceleration {_fmt(res['deceleration'])}", f"distance {_fmt(res['distance'])}"]
def seeded_hundred():
    rng = random.Random(1370)
    over = 0
    for _ in range(100):
        entry_velocity = rng.randrange(100, 20001)
        altitude_km = rng.randrange(1, 1001)
        drag = rng.randrange(1, 1001) / 100
        time_s = rng.randrange(1, 10001)
        s = calc_compute({'entry_velocity': entry_velocity, 'altitude_km': altitude_km, 'drag': drag, 'time_s': time_s})
        if s['descent_rate'] > 200:
            over += 1
    return f'100 seeded entry descent and landing calculators: {over} with descent rate over two hundred and {100 - over} at or under it.'

inputs = {'entry_velocity': 8000, 'altitude_km': 100, 'drag': 0.5, 'time_s': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

