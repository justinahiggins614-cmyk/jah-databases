"""Demo program for the Industrial Automation Calculator Database (industrial-automation-calculator-signature).
Run: python3 demo-industrial-automation-calculator-signature.py
The calculator computes from the numbers given.
"""
# industrial-automation-calculator-signature record 1: What A Industrial Automation Calculator Is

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
    stations = inp.get("stations")
    cycle = inp.get("cycle_time")
    uptime = inp.get("uptime_pct")
    defect = inp.get("defect_pct")
    if not _is_whole(stations) or stations < 1 or stations > 100:
        return {"error": "The stations must be a whole number from one to one hundred."}
    if not _is_num(cycle) or cycle <= 0 or cycle > 3600:
        return {"error": "The cycle time must be a number greater than zero and no more than three thousand six hundred."}
    if not _is_num(uptime) or uptime < 0 or uptime > 100:
        return {"error": "The uptime must be a number from zero to one hundred."}
    if not _is_num(defect) or defect < 0 or defect > 100:
        return {"error": "The defect rate must be a number from zero to one hundred."}
    throughput = _r5(3600 / cycle * stations * uptime / 100)
    good = _r5(throughput * (1 - defect / 100))
    defects = _r5(throughput * defect / 100)
    daily = _r5(good * 24)
    return {"stations": int(stations), "cycle_time": cycle, "uptime_pct": uptime,
            "defect_pct": defect, "throughput_per_hour": throughput,
            "good_units_per_hour": good, "defects_per_hour": defects,
            "daily_output": daily}
def _inputs_phrase(inp):
    return f"a line of {_fmt(inp.get('stations'))} stations with a cycle time of {_fmt(inp.get('cycle_time'))} seconds, {_fmt(inp.get('uptime_pct'))} percent uptime, and a defect rate of {_fmt(inp.get('defect_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The throughput is an hour over {_fmt(inp.get('cycle_time'))} times {_fmt(inp.get('stations'))} times {_fmt(inp.get('uptime_pct'))} percent, which is {_fmt(res['throughput_per_hour'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The throughput is an hour over {_fmt(inp.get('cycle_time'))} times {_fmt(inp.get('stations'))} times {_fmt(inp.get('uptime_pct'))} percent, which is {_fmt(res['throughput_per_hour'])}." , f"The good units are {_fmt(res['throughput_per_hour'])} times the good share, which is {_fmt(res['good_units_per_hour'])}." , f"The daily output is {_fmt(res['good_units_per_hour'])} times twenty-four, which is {_fmt(res['daily_output'])}." ]
def alt_line(inp, res):
    return f"Check the split the other way: the good units plus the defects are {_fmt(_r5(res['good_units_per_hour'] + res['defects_per_hour']))}, the throughput." 
def alt_agrees(inp, res):
    return _r5(res["good_units_per_hour"] + res["defects_per_hour"]) == res["throughput_per_hour"]
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"throughput {_fmt(res['throughput_per_hour'])}", f"good units {_fmt(res['good_units_per_hour'])}", f"defects {_fmt(res['defects_per_hour'])}", f"daily output {_fmt(res['daily_output'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        st = rng.randrange(1, 21)
        cy = rng.randrange(1, 121)
        up = rng.randrange(0, 101)
        if 3600 / cy * st * up / 100 > 500:
            over += 1
    return f'100 seeded lines: {over} with more than five hundred units of throughput per hour and {100 - over} at or under it.'

inputs = {'stations': 4, 'cycle_time': 30, 'uptime_pct': 45, 'defect_pct': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

