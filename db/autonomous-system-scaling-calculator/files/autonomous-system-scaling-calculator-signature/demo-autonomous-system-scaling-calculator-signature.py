"""Demo program for the Autonomous System Scaling Calculator Database (autonomous-system-scaling-calculator-signature).
Run: python3 demo-autonomous-system-scaling-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-system-scaling-calculator-signature record 1: What An Autonomous System Scaling Calculator Is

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
    n = inp.get("processors")
    p = inp.get("parallel_fraction")
    t = inp.get("serial_time")
    if not _is_whole(n) or n < 1 or n > 64:
        return {"error": "The processors must be a whole number from one to sixty-four."}
    if not _is_num(p) or p <= 0 or p >= 1:
        return {"error": "The parallel fraction must be a number more than zero and less than one."}
    if not _is_whole(t) or t < 1 or t > 1000:
        return {"error": "The serial time must be a whole number from one to one thousand."}
    n = int(n)
    p = float(p)
    t = int(t)
    denom = _r5((1 - p) + p / n)
    speedup = _r5(1 / denom)
    parallel = _r5(t * denom)
    return {"processors": n, "parallel_fraction": p, "serial_time": t,
            "speedup": speedup,
            "efficiency": _r5(speedup / n),
            "parallel_time": parallel,
            "time_saved": _r5(t - parallel)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('processors'))} processors with parallel fraction "
            f"{_fmt(inp.get('parallel_fraction'))} and serial time {_fmt(inp.get('serial_time'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The speedup is one over {_fmt(_r5(1 - float(inp.get('parallel_fraction'))))} "
            f"plus {_fmt(_r5(float(inp.get('parallel_fraction')) / int(inp.get('processors'))))}, "
            f"which is {_fmt(res['speedup'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    p = float(inp.get("parallel_fraction"))
    n = int(inp.get("processors"))
    t = int(inp.get("serial_time"))
    denom = _r5((1 - p) + p / n)
    return [f"The speedup is one over {_fmt(_r5(1 - p))} plus {_fmt(_r5(p / n))}, which is {_fmt(res['speedup'])}.",
            f"The parallel time is {_fmt(t)} times {_fmt(denom)}, which is {_fmt(res['parallel_time'])}.",
            f"The time saved is {_fmt(t)} minus {_fmt(res['parallel_time'])}, which is {_fmt(res['time_saved'])}."]

def alt_line(inp, res):
    return (f"Add them back: the parallel time plus the time saved are "
            f"{_fmt(res['parallel_time'])} plus {_fmt(res['time_saved'])}, which is "
            f"{_fmt(_r5(res['parallel_time'] + res['time_saved']))}, the serial time.")

def alt_agrees(inp, res):
    return _r5(res["parallel_time"] + res["time_saved"]) == _r5(inp.get("serial_time"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"speedup {_fmt(res['speedup'])}",
            f"efficiency {_fmt(res['efficiency'])}",
            f"parallel time {_fmt(res['parallel_time'])}",
            f"time saved {_fmt(res['time_saved'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 33)
        p = rng.randrange(1, 100) / 100.0
        t = rng.randrange(1, 501)
        if 1 / ((1 - p) + p / n) > 2:
            over += 1
    return f"100 seeded scalings: {over} with a speedup over two and {100 - over} at or under it."

inputs = {'processors': 8, 'parallel_fraction': 0.4, 'serial_time': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

