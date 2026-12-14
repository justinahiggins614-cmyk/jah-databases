"""Demo program for the Event Processing Calculator Database (event-processing-calculator-signature).
Run: python3 demo-event-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# event-processing-calculator-signature record 1: What An Event Processing Calculator Is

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
    if not _is_whole(events) or events < 1 or events > 1000000:
        return {"error": "The events must be a whole number from one to one million."}
    events = int(events)
    handlers = inp.get("handlers")
    if not _is_whole(handlers) or handlers < 1 or handlers > 1000:
        return {"error": "The handlers must be a whole number from one to one thousand."}
    handlers = int(handlers)
    seconds = inp.get("seconds")
    if not _is_num(seconds) or seconds < 1 or seconds > 3600:
        return {"error": "The seconds must be a number from one to three thousand six hundred."}
    events_per_handler = _r5(events / handlers)
    events_per_second = _r5(events / seconds)
    handler_seconds = _r5(handlers * seconds)
    events_per_handler_second = _r5(events / handlers / seconds)
    return {"events": events, "handlers": handlers, "seconds": seconds, "events_per_handler": events_per_handler, "events_per_second": events_per_second, "handler_seconds": handler_seconds, "events_per_handler_second": events_per_handler_second}
def _inputs_phrase(inp):
    return f"a event processing calculator of {_fmt(inp.get('events'))} events, {_fmt(inp.get('handlers'))} handlers, and {_fmt(inp.get('seconds'))} seconds"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per handler are {_fmt(inp.get('events'))} over {_fmt(inp.get('handlers'))}, which is {_fmt(res['events_per_handler'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per handler are {_fmt(inp.get('events'))} over {_fmt(inp.get('handlers'))}, which is {_fmt(res['events_per_handler'])}." , f"The events per second are {_fmt(inp.get('events'))} over {_fmt(inp.get('seconds'))}, which is {_fmt(res['events_per_second'])}." , f"The handler seconds are {_fmt(inp.get('handlers'))} times {_fmt(inp.get('seconds'))}, which is {_fmt(res['handler_seconds'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the events per handler times the handlers is {_fmt(_r5(res['events_per_handler'] * res['handlers']))}, which is the events." 
def alt_agrees(inp, res):
    return abs(res["events_per_handler"] * res["handlers"] - res["events"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per handler {_fmt(res['events_per_handler'])}", f"events per second {_fmt(res['events_per_second'])}", f"handler seconds {_fmt(res['handler_seconds'])}", f"events per handler second {_fmt(res['events_per_handler_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        events = rng.randrange(1, 1000001)
        handlers = rng.randrange(1, 1001)
        seconds = rng.randrange(100, 360001) / 100
        res = calc_compute({"events": events, "handlers": handlers, "seconds": seconds})
        if "error" not in res and res["events_per_handler"] > 1000.0:
            over += 1
    return f'100 seeded event processing calculators: {over} with events per handler over 1000 and {100 - over} at or under it.'

inputs = {'events': 10000, 'handlers': 10, 'seconds': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

