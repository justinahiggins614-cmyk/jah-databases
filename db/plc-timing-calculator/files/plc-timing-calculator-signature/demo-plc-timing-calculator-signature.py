"""Demo program for the PLC Timing Calculator Database (plc-timing-calculator-signature).
Run: python3 demo-plc-timing-calculator-signature.py
The calculator computes from the numbers given.
"""
# plc-timing-calculator-signature record 1: What A PLC Timing Calculator Is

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
    scan = inp.get("scan_time")
    nin = inp.get("inputs_count")
    nout = inp.get("outputs_count")
    steps = inp.get("program_steps")
    if not _is_num(scan) or scan <= 0 or scan > 1000:
        return {"error": "The scan time must be a number greater than zero and no more than one thousand."}
    if not _is_whole(nin) or nin < 1 or nin > 10000:
        return {"error": "The inputs must be a whole number from one to ten thousand."}
    if not _is_whole(nout) or nout < 1 or nout > 10000:
        return {"error": "The outputs must be a whole number from one to ten thousand."}
    if not _is_whole(steps) or steps < 1 or steps > 1000000:
        return {"error": "The program steps must be a whole number from one to one million."}
    io_time = _r5((nin + nout) * 0.01)
    step_time = _r5(steps * 0.001)
    total = _r5(scan + io_time + step_time)
    sps = _r5(1000 / total)
    return {"scan_time": scan, "inputs_count": int(nin), "outputs_count": int(nout),
            "program_steps": int(steps), "io_time": io_time, "step_time": step_time,
            "total_scan": total, "scans_per_second": sps}
def _inputs_phrase(inp):
    return f"a controller with a scan time of {_fmt(inp.get('scan_time'))} milliseconds, {_fmt(inp.get('inputs_count'))} inputs, {_fmt(inp.get('outputs_count'))} outputs, and {_fmt(inp.get('program_steps'))} program steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total scan is {_fmt(inp.get('scan_time'))} plus the input-output time plus the step time, which is {_fmt(res['total_scan'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The input-output time is {_fmt(inp.get('inputs_count'))} plus {_fmt(inp.get('outputs_count'))} times a hundredth, which is {_fmt(res['io_time'])}." , f"The step time is {_fmt(inp.get('program_steps'))} times a thousandth, which is {_fmt(res['step_time'])}." , f"The total scan is {_fmt(inp.get('scan_time'))} plus {_fmt(res['io_time'])} plus {_fmt(res['step_time'])}, which is {_fmt(res['total_scan'])}." ]
def alt_line(inp, res):
    return f"Check the rate the other way: the scans per second times the total scan is {_fmt(_r5(res['scans_per_second'] * res['total_scan']))}, near a thousand." 
def alt_agrees(inp, res):
    return abs(res["scans_per_second"] * res["total_scan"] - 1000) <= 0.001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"input-output time {_fmt(res['io_time'])}", f"step time {_fmt(res['step_time'])}", f"total scan {_fmt(res['total_scan'])}", f"scans per second {_fmt(res['scans_per_second'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sc = rng.randrange(1, 101) / 10
        io = rng.randrange(2, 201)
        st = rng.randrange(1, 2001)
        if sc + io * 0.01 + st * 0.001 > 20:
            over += 1
    return f'100 seeded controllers: {over} with more than twenty milliseconds of total scan and {100 - over} at or under it.'

inputs = {'scan_time': 10, 'inputs_count': 64, 'outputs_count': 32, 'program_steps': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

