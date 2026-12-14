"""Demo program for the Scientific Instrument Performance Calculator Database (scientific-instrument-performance-calculator-signature).
Run: python3 demo-scientific-instrument-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# scientific-instrument-performance-calculator-signature record 1: What A Scientific Instrument Performance Calculator Is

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
    inst = inp.get("instruments")
    up = inp.get("uptime_h")
    down = inp.get("downtime_h")
    meas = inp.get("measurements")
    if not _is_whole(inst) or inst < 1 or inst > 100000:
        return {"error": "The instruments must be a whole number from one to one hundred thousand."}
    if not _is_num(up) or up < 0 or up > 8760:
        return {"error": "The uptime must be a number from zero to eight thousand seven hundred and sixty."}
    if not _is_num(down) or down < 0 or down > 8760:
        return {"error": "The downtime must be a number from zero to eight thousand seven hundred and sixty."}
    if not _is_whole(meas) or meas < 1 or meas > 100000000:
        return {"error": "The measurements must be a whole number from one to one hundred million."}
    total = up + down
    avail = _r5(up / total * 100) if total != 0 else 0.0
    mph = _r5(meas / total) if total != 0 else 0.0
    mpi = _r5(meas / inst)
    dpc = _r5(100 - avail)
    return {"instruments": int(inst), "uptime_h": up,
            "downtime_h": down, "measurements": int(meas),
            "availability_pct": avail, "measurements_per_hour": mph,
            "measurements_per_instrument": mpi, "downtime_pct": dpc}
def _inputs_phrase(inp):
    return f"a scientific instrument performance of {_fmt(inp.get('instruments'))} instruments with uptime {_fmt(inp.get('uptime_h'))} hours and downtime {_fmt(inp.get('downtime_h'))} hours and {_fmt(inp.get('measurements'))} measurements" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The availability is {_fmt(inp.get('uptime_h'))} over {_fmt(inp.get('uptime_h'))} plus {_fmt(inp.get('downtime_h'))} times one hundred, which is {_fmt(res['availability_pct'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The availability is {_fmt(inp.get('uptime_h'))} over {_fmt(inp.get('uptime_h'))} plus {_fmt(inp.get('downtime_h'))} times one hundred, which is {_fmt(res['availability_pct'])}." , f"The measurements per hour are {_fmt(inp.get('measurements'))} over {_fmt(inp.get('uptime_h'))} plus {_fmt(inp.get('downtime_h'))}, which is {_fmt(res['measurements_per_hour'])}." , f"The measurements per instrument are {_fmt(inp.get('measurements'))} over {_fmt(inp.get('instruments'))}, which is {_fmt(res['measurements_per_instrument'])}." ]
def alt_line(inp, res):
    return f"Check the availability the other way: the downtime plus the availability is {_fmt(_r5(res['downtime_pct'] + res['availability_pct']))}, which is one hundred." 
def alt_agrees(inp, res):
    return abs(_r5(res["downtime_pct"] + res["availability_pct"]) - 100) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"availability {_fmt(res['availability_pct'])}", f"measurements per hour {_fmt(res['measurements_per_hour'])}", f"measurements per instrument {_fmt(res['measurements_per_instrument'])}", f"downtime {_fmt(res['downtime_pct'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        up = rng.randrange(0, 876001) / 100
        down = rng.randrange(0, 876001) / 100
        if up + down and up / (up + down) * 100 > 90:
            over += 1
    return f'100 seeded instruments: {over} with an availability over ninety and {100 - over} at or under it.'

inputs = {'instruments': 10, 'uptime_h': 4000, 'downtime_h': 380, 'measurements': 500000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

