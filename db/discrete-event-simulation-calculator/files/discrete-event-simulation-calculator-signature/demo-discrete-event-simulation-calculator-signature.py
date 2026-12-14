"""Demo program for the Discrete Event Simulation Calculator Database (discrete-event-simulation-calculator-signature).
Run: python3 demo-discrete-event-simulation-calculator-signature.py
The calculator computes from the numbers given.
"""
# discrete-event-simulation-calculator-signature record 1: What A Discrete Event Simulation Calculator Is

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
    events = inp.get("events")
    entities = inp.get("entities")
    time_units = inp.get("time_units")
    if not _is_whole(events) or events < 1 or events > 100000:
        return {"error": "The events must be a whole number from one to one hundred thousand."}
    if not _is_whole(entities) or entities < 1 or entities > 10000:
        return {"error": "The entities must be a whole number from one to ten thousand."}
    if not _is_num(time_units) or time_units < 1 or time_units > 10000:
        return {"error": "The time units must be a number from one to ten thousand."}
    events_per_entity = _r5(events / entities)
    rate = _r5(events / time_units)
    entities_per_time = _r5(entities / time_units)
    total_steps = _r5(events + entities)
    return {"events": int(events), "entities": int(entities), "time_units": time_units, "events_per_entity": events_per_entity, "rate": rate, "entities_per_time": entities_per_time, "total_steps": total_steps}
def _inputs_phrase(inp):
    return f"A discrete event simulation calculator with events {_fmt(inp.get('events'))}, entities {_fmt(inp.get('entities'))}, time units {_fmt(inp.get('time_units'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per entity are {_fmt(inp.get('events'))} over {_fmt(inp.get('entities'))}, which is {_fmt(res['events_per_entity'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per entity are {_fmt(inp.get('events'))} over {_fmt(inp.get('entities'))}, which is {_fmt(res['events_per_entity'])}.", f"The event rate is {_fmt(inp.get('events'))} over {_fmt(inp.get('time_units'))}, which is {_fmt(res['rate'])}.", f"The total steps are {_fmt(inp.get('events'))} plus {_fmt(inp.get('entities'))}, which is {_fmt(res['total_steps'])}."]
def alt_line(inp, res):
    return f"Check the events per entity the other way: the events over the entities is {_fmt(_r5(res['events'] / res['entities']))}, which is the events per entity."
def alt_agrees(inp, res):
    return abs(res['events_per_entity'] - (res['events'] / res['entities'])) <= 0.00001 * max(1, abs(res['events_per_entity']))
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per entity {_fmt(res['events_per_entity'])}", f"event rate {_fmt(res['rate'])}", f"entities per time {_fmt(res['entities_per_time'])}", f"total steps {_fmt(res['total_steps'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"events": rng.randrange(1, 100001), "entities": rng.randrange(1, 10001), "time_units": rng.randrange(100, 1000001) / 100}
        res = calc_compute(inp)
        if "error" not in res and res['events_per_entity'] > 10:
            over += 1
    return f'100 seeded discrete event simulation calculators: {over} with events per entity over 10 and {100 - over} at or under it.'

inputs = {'events': 1000, 'entities': 100, 'time_units': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

