"""Demo program for the Stream Processing Calculator Database (stream-processing-calculator-signature).
Run: python3 demo-stream-processing-calculator-signature.py
The calculator computes from the numbers given.
"""
# stream-processing-calculator-signature record 1: What A Stream Processing Calculator Is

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
    events_per_second = inp.get("events_per_second")
    if not _is_num(events_per_second) or events_per_second < 1 or events_per_second > 100000:
        return {"error": "The events per second must be a number from one to one hundred thousand."}
    window_seconds = inp.get("window_seconds")
    if not _is_num(window_seconds) or window_seconds < 1 or window_seconds > 3600:
        return {"error": "The window seconds must be a number from one to three thousand six hundred."}
    partitions = inp.get("partitions")
    if not _is_whole(partitions) or partitions < 1 or partitions > 100:
        return {"error": "The partitions must be a whole number from one to one hundred."}
    partitions = int(partitions)
    events_per_window = _r5(events_per_second * window_seconds)
    per_partition = _r5(events_per_window / partitions)
    events_per_minute = _r5(events_per_second * 60)
    windows_per_hour = _r5(3600 / window_seconds)
    return {"events_per_second": events_per_second, "window_seconds": window_seconds, "partitions": partitions, "events_per_window": events_per_window, "per_partition": per_partition, "events_per_minute": events_per_minute, "windows_per_hour": windows_per_hour}
def _inputs_phrase(inp):
    return f"a stream processing calculator of {_fmt(inp.get('events_per_second'))} events, {_fmt(inp.get('window_seconds'))} seconds, and {_fmt(inp.get('partitions'))} partitions"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The events per window are {_fmt(inp.get('events_per_second'))} times {_fmt(inp.get('window_seconds'))}, which is {_fmt(res['events_per_window'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The events per window are {_fmt(inp.get('events_per_second'))} times {_fmt(inp.get('window_seconds'))}, which is {_fmt(res['events_per_window'])}." , f"The events per partition are {_fmt(res['events_per_window'])} over {_fmt(inp.get('partitions'))}, which is {_fmt(res['per_partition'])}." , f"The events per minute are {_fmt(inp.get('events_per_second'))} times sixty, which is {_fmt(res['events_per_minute'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the events per partition times the partitions is {_fmt(_r5(res['per_partition'] * res['partitions']))}, which is the events per window." 
def alt_agrees(inp, res):
    return abs(res["per_partition"] * res["partitions"] - res["events_per_window"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"events per window {_fmt(res['events_per_window'])}", f"events per partition {_fmt(res['per_partition'])}", f"events per minute {_fmt(res['events_per_minute'])}", f"windows per hour {_fmt(res['windows_per_hour'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        events_per_second = rng.randrange(100, 10000001) / 100
        window_seconds = rng.randrange(100, 360001) / 100
        partitions = rng.randrange(1, 101)
        res = calc_compute({"events_per_second": events_per_second, "window_seconds": window_seconds, "partitions": partitions})
        if "error" not in res and res["events_per_window"] > 1000.0:
            over += 1
    return f'100 seeded stream processing calculators: {over} with events per window over 1000 and {100 - over} at or under it.'

inputs = {'events_per_second': 100, 'window_seconds': 10, 'partitions': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

