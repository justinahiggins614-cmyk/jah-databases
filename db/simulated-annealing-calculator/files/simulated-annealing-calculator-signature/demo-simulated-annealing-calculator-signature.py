"""Demo program for the Simulated Annealing Calculator Database (simulated-annealing-calculator-signature).
Run: python3 demo-simulated-annealing-calculator-signature.py
The calculator computes from the numbers given.
"""
# simulated-annealing-calculator-signature record 1: What A Simulated Annealing Calculator Is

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

def calc_compute(inp):
    de = inp.get("energy_change")
    t = inp.get("temperature")
    r = inp.get("cooling_rate")
    if not _is_num(de):
        return {"error": "The energy change must be a number."}
    if not _is_num(t) or t <= 0:
        return {"error": "The temperature must be a number larger than zero."}
    if not _is_num(r) or r <= 0 or r >= 1:
        return {"error": "The cooling rate must be a number larger than zero and smaller than one."}
    acc = 1.0 if de <= 0 else math.exp(-de / t)
    return {"energy_change": de, "temperature": t, "cooling_rate": r,
            "acceptance": _r5(acc), "cooled_temperature": _r5(t * r)}

def _inputs_phrase(inp):
    return (f"an energy change of {_fmt(inp.get('energy_change'))} at a temperature of "
            f"{_fmt(inp.get('temperature'))} and a cooling rate of {_fmt(inp.get('cooling_rate'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The acceptance is the exponential of minus {_fmt(inp.get('energy_change'))} "
            f"over {_fmt(inp.get('temperature'))}, which is {_fmt(res['acceptance'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The acceptance is the exponential of minus {_fmt(inp.get('energy_change'))} over {_fmt(inp.get('temperature'))}, which is {_fmt(res['acceptance'])}.",
            f"The cooled temperature is {_fmt(inp.get('temperature'))} times {_fmt(inp.get('cooling_rate'))}, which is {_fmt(res['cooled_temperature'])}."]

def alt_line(inp, res):
    return (f"Check it backwards: the exponential of minus {_fmt(inp.get('energy_change'))} "
            f"over {_fmt(inp.get('temperature'))} is {_fmt(res['acceptance'])}, the same acceptance.")

def alt_agrees(inp, res):
    de = inp.get("energy_change")
    t = inp.get("temperature")
    want = 1.0 if de <= 0 else math.exp(-de / t)
    return abs(want - res["acceptance"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"acceptance {_fmt(res['acceptance'])}",
            f"cooled temperature {_fmt(res['cooled_temperature'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        de = rng.randrange(0, 21)
        t = 1 + rng.randrange(0, 20)
        if math.exp(-de / t) > 0.5:
            over += 1
    return f"100 seeded annealings: {over} with an acceptance over 0.5 and {100 - over} at or under it."

inputs = {'energy_change': 5, 'temperature': 10, 'cooling_rate': 0.45}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

