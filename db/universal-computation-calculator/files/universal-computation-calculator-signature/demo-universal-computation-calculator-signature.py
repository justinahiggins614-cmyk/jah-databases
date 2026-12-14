"""Demo program for the Universal Computation Calculator Database (universal-computation-calculator-signature).
Run: python3 demo-universal-computation-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-computation-calculator-signature record 1: What A Universal Computation Calculator Is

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

def calc_compute(inp):
    a = inp.get("alphabet")
    L = inp.get("length")
    s = inp.get("steps")
    if not _is_whole(a) or a < 1:
        return {"error": "The alphabet must hold at least one symbol, as a whole number."}
    if not _is_whole(L) or L < 0:
        return {"error": "The program length must be a whole number that is not negative."}
    if not _is_num(s) or s < 0:
        return {"error": "The step count must be a number that is not negative."}
    programs = int(a) ** int(L)
    if programs > 1000000000000:
        return {"error": "Too many programs to count here: the alphabet to the power of the length passes one trillion."}
    total = _r5(programs * s)
    return {"alphabet": int(a), "length": int(L), "steps": s, "programs": programs,
            "total_steps": total, "seconds": _r5(total / 1000000000.0),
            "microseconds": _r5(total / 1000.0)}

def _inputs_phrase(inp):
    return (f"an alphabet of {_fmt(inp.get('alphabet'))}, a program length of "
            f"{_fmt(inp.get('length'))}, and {_fmt(inp.get('steps'))} steps")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The programs are {_fmt(inp.get('alphabet'))} to the power of "
            f"{_fmt(inp.get('length'))}, which is {_fmt(res['programs'])}, and the total "
            f"steps are {_fmt(res['programs'])} times {_fmt(inp.get('steps'))}, which is "
            f"{_fmt(res['total_steps'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The programs are {_fmt(inp.get('alphabet'))} to the power of {_fmt(inp.get('length'))}, which is {_fmt(res['programs'])}.",
            f"The total steps are {_fmt(res['programs'])} times {_fmt(inp.get('steps'))}, which is {_fmt(res['total_steps'])}.",
            f"The seconds are {_fmt(res['total_steps'])} over a billion, which is {_fmt(res['seconds'])}."]

def alt_line(inp, res):
    s = inp.get("steps")
    if s == 0:
        return "With no steps the total is zero."
    return (f"Work it back: {_fmt(res['total_steps'])} over {_fmt(s)} is "
            f"{_fmt(_r5(res['total_steps'] / s))} programs, the same count.")

def alt_agrees(inp, res):
    s = inp.get("steps")
    if s == 0:
        return res["total_steps"] == 0
    return abs(res["total_steps"] / s - res["programs"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"programs {_fmt(res['programs'])}",
            f"total steps {_fmt(res['total_steps'])}",
            f"seconds {_fmt(res['seconds'])}",
            f"microseconds {_fmt(res['microseconds'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 4)
        L = rng.randrange(0, 11)
        if a ** L > 1000:
            over += 1
    return f"100 seeded universal computations: {over} with over a thousand programs and {100 - over} at or under it."

inputs = {'alphabet': 2, 'length': 8, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

