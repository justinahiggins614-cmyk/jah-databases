"""Demo program for the Generator Performance Calculator Database (generator-performance-calculator-signature).
Run: python3 demo-generator-performance-calculator-signature.py
The calculator computes from the numbers given.
"""
# generator-performance-calculator-signature record 1: What A Generator Performance Calculator Is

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
    g = inp.get("generators")
    o = inp.get("operations")
    s = inp.get("seconds")
    if not _is_whole(g) or g < 1 or g > 100:
        return {"error": "The generators must be a whole number from one to one hundred."}
    if not _is_whole(o) or o < 1 or o > 1000000:
        return {"error": "The operations must be a whole number from one to one million."}
    if not _is_whole(s) or s < 1 or s > 10000:
        return {"error": "The seconds must be a whole number from one to ten thousand."}
    g = int(g)
    o = int(o)
    s = int(s)
    rate = _r5(o / s)
    return {"generators": g, "operations": o, "seconds": s,
            "total_operations": o,
            "operations_per_second": rate,
            "operations_per_generator": _r5(rate / g),
            "time_per_operation_ms": _r5(s / o * 1000)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('generators'))} generators running "
            f"{_fmt(inp.get('operations'))} operations in {_fmt(inp.get('seconds'))} seconds")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The operations per second are {_fmt(inp.get('operations'))} over "
            f"{_fmt(inp.get('seconds'))}, which is {_fmt(res['operations_per_second'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The operations per second are {_fmt(inp.get('operations'))} over {_fmt(inp.get('seconds'))}, which is {_fmt(res['operations_per_second'])}.",
            f"The operations per generator are {_fmt(res['operations_per_second'])} over {_fmt(inp.get('generators'))}, which is {_fmt(res['operations_per_generator'])}.",
            f"The time per operation is {_fmt(inp.get('seconds'))} over {_fmt(inp.get('operations'))} times one thousand, which is {_fmt(res['time_per_operation_ms'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the operations per second times the seconds are "
            f"{_fmt(res['operations_per_second'])} times {_fmt(inp.get('seconds'))}, which is "
            f"{_fmt(_r5(res['operations_per_second'] * int(inp.get('seconds'))))}, the operations.")

def alt_agrees(inp, res):
    return _r5(res["operations_per_second"] * int(inp.get("seconds"))) == _r5(inp.get("operations"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total operations {_fmt(res['total_operations'])}",
            f"operations per second {_fmt(res['operations_per_second'])}",
            f"operations per generator {_fmt(res['operations_per_generator'])}",
            f"time per operation {_fmt(res['time_per_operation_ms'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        g = rng.randrange(1, 21)
        o = rng.randrange(1, 100001)
        s = rng.randrange(1, 1001)
        if o / s > 1000:
            over += 1
    return f"100 seeded performance runs: {over} with more than a thousand operations per second and {100 - over} at or under it."

inputs = {'generators': 4, 'operations': 500000, 'seconds': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

