"""Demo program for the Chronological Synchronization Calculator Database (chronological-synchronization-calculator-signature).
Run: python3 demo-chronological-synchronization-calculator-signature.py
The calculator computes from the numbers given.
"""
# chronological-synchronization-calculator-signature record 1: What A Chronological Synchronization Calculator Is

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
    if not _is_whole(events) or events < 1 or events > 10000:
        return {"error": "The events must be a whole number from one to ten thousand."}
    calendars = inp.get("calendars")
    if not _is_whole(calendars) or calendars < 1 or calendars > 50:
        return {"error": "The calendars must be a whole number from one to fifty."}
    span_years = inp.get("span_years")
    if not _is_whole(span_years) or span_years < 1 or span_years > 10000:
        return {"error": "The span years must be a whole number from one to ten thousand."}
    epc = _r5(events / calendars)
    epy = _r5(events / span_years)
    ypc = _r5(span_years / calendars)
    cpe = _r5(calendars / events)
    return {"events": int(events), "calendars": int(calendars), "span_years": int(span_years), "events_per_calendar": epc, "events_per_year": epy, "years_per_calendar": ypc, "calendars_per_event": cpe}
def _inputs_phrase(inp):
    return f"a timeline of {_fmt(inp.get('events'))} events across {_fmt(inp.get('calendars'))} calendars over {_fmt(inp.get('span_years'))} years" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per calendar are {_fmt(inp.get('events'))} over {_fmt(inp.get('calendars'))}, which is {_fmt(res['events_per_calendar'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per calendar are {_fmt(inp.get('events'))} over {_fmt(inp.get('calendars'))}, which is {_fmt(res['events_per_calendar'])}." , f"The events per year are {_fmt(inp.get('events'))} over {_fmt(inp.get('span_years'))}, which is {_fmt(res['events_per_year'])}." , f"The years per calendar are {_fmt(inp.get('span_years'))} over {_fmt(inp.get('calendars'))}, which is {_fmt(res['years_per_calendar'])}." ]
def alt_line(inp, res):
    return f"Check the events the other way: the events per calendar times the calendars are {_fmt(_r5(res['events_per_calendar'] * res['calendars']))}, which is the events." 
def alt_agrees(inp, res):
    return abs(res["events_per_calendar"] * res["calendars"] - res["events"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per calendar {_fmt(res['events_per_calendar'])}", f"events per year {_fmt(res['events_per_year'])}", f"years per calendar {_fmt(res['years_per_calendar'])}", f"calendars per event {_fmt(res['calendars_per_event'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(1, 10001)
        c = rng.randrange(1, 51)
        if e / c > 20:
            over += 1
    return f'100 seeded timelines: {over} with over twenty events per calendar and {100 - over} at or under twenty.'

inputs = {'events': 120, 'calendars': 6, 'span_years': 600}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

