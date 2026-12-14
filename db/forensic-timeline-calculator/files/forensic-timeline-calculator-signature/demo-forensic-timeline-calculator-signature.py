"""Demo program for the Forensic Timeline Calculator Database (forensic-timeline-calculator-signature).
Run: python3 demo-forensic-timeline-calculator-signature.py
The calculator computes from the numbers given.
"""
# forensic-timeline-calculator-signature record 1: What A Forensic Timeline Calculator Is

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
    if not _is_whole(events) or events < 1 or events > 100000:
        return {"error": "The events must be a whole number from one to one hundred thousand."}
    events = int(events)
    days = inp.get("days")
    if not _is_num(days) or days < 1 or days > 3650:
        return {"error": "The days must be a number from one to three thousand six hundred fifty."}
    gaps = inp.get("gaps")
    if not _is_whole(gaps) or gaps < 1 or gaps > 1000:
        return {"error": "The gaps must be a whole number from one to one thousand."}
    gaps = int(gaps)
    events_per_day = _r5(events / days)
    events_per_gap = _r5(events / gaps)
    total_span_hours = _r5(days * 24)
    gaps_per_day = _r5(gaps / days)
    return {"events": events, "days": days, "gaps": gaps, "events_per_day": events_per_day, "events_per_gap": events_per_gap, "total_span_hours": total_span_hours, "gaps_per_day": gaps_per_day}
def _inputs_phrase(inp):
    return f"a forensic timeline calculator of {_fmt(inp.get('events'))} events, {_fmt(inp.get('days'))} days, and {_fmt(inp.get('gaps'))} gaps"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per day are {_fmt(inp.get('events'))} over {_fmt(inp.get('days'))}, which is {_fmt(res['events_per_day'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per day are {_fmt(inp.get('events'))} over {_fmt(inp.get('days'))}, which is {_fmt(res['events_per_day'])}." , f"The events per gap are {_fmt(inp.get('events'))} over {_fmt(inp.get('gaps'))}, which is {_fmt(res['events_per_gap'])}." , f"The total span hours are {_fmt(inp.get('days'))} times twenty-four, which is {_fmt(res['total_span_hours'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the events per day times the days is {_fmt(_r5(res['events_per_day'] * res['days']))}, which is the events." 
def alt_agrees(inp, res):
    return abs(res["events_per_day"] * res["days"] - res["events"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per day {_fmt(res['events_per_day'])}", f"events per gap {_fmt(res['events_per_gap'])}", f"total span hours {_fmt(res['total_span_hours'])}", f"gaps per day {_fmt(res['gaps_per_day'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        events = rng.randrange(1, 100001)
        days = rng.randrange(100, 365001) / 100
        gaps = rng.randrange(1, 1001)
        res = calc_compute({"events": events, "days": days, "gaps": gaps})
        if "error" not in res and res["events_per_day"] > 10.0:
            over += 1
    return f'100 seeded forensic timeline calculators: {over} with events per day over 10 and {100 - over} at or under it.'

inputs = {'events': 1000, 'days': 100, 'gaps': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

