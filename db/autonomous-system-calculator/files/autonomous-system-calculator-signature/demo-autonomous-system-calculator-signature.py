"""Demo program for the Autonomous System Calculator Database (autonomous-system-calculator-signature).
Run: python3 demo-autonomous-system-calculator-signature.py
The calculator computes from the numbers given.
"""
# autonomous-system-calculator-signature record 1: What An Autonomous System Calculator Is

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
    # values pass through unchanged so the caller's finite check can
    # refuse them honestly instead of math.floor(inf) raising.
    fv = float(v)
    if not math.isfinite(fv):
        return fv
    r = math.floor(fv * 100000 + 0.5) / 100000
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
    r = inp.get("component_reliability")
    n = inp.get("components")
    mtbf = inp.get("mtbf_hours")
    mttr = inp.get("mttr_hours")
    if not _is_num(r) or r < 0 or r > 1:
        return {"error": "The part reliability must be a number from zero to one."}
    if not _is_whole(n) or n < 1 or n > 100:
        return {"error": "The parts must be a whole number from one to one hundred."}
    if not _is_num(mtbf) or mtbf < 0 or mtbf > 100000:
        return {"error": "The mean time between failures must be a number from zero to one hundred thousand."}
    if not _is_num(mttr) or mttr < 0 or mttr > 100000:
        return {"error": "The mean time to repair must be a number from zero to one hundred thousand."}
    if mtbf + mttr == 0:
        return {"error": "The two times must not both be zero."}
    rel = 1 - (1 - r) ** n
    avail = mtbf / (mtbf + mttr)
    downtime = (1 - avail) * 8760.0
    if not (math.isfinite(rel) and math.isfinite(avail) and math.isfinite(downtime)):
        return {"error": "The calculation grew too large to give a finite answer."}
    return {"component_reliability": r, "components": n, "mtbf_hours": mtbf,
            "mttr_hours": mttr, "system_reliability": _r5(rel),
            "availability": _r5(avail), "downtime_hours": _r5(downtime)}

def _inputs_phrase(inp):
    return (f"part reliability {_fmt(inp.get('component_reliability'))} with "
            f"{_fmt(inp.get('components'))} parts, a mean time between failures of "
            f"{_fmt(inp.get('mtbf_hours'))} hours and a mean time to repair of "
            f"{_fmt(inp.get('mttr_hours'))} hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The system reliability is one, less the chance that every part fails at once, "
            f"which is {_fmt(res['system_reliability'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    r = inp.get("component_reliability")
    n = inp.get("components")
    mtbf = inp.get("mtbf_hours")
    mttr = inp.get("mttr_hours")
    return [f"One part works with a chance of {_fmt(r)}.",
            f"With {_fmt(n)} parts in parallel, the chance that all of them fail is one less {_fmt(r)} to the power of {_fmt(n)}, so the system reliability is {_fmt(res['system_reliability'])}.",
            f"The availability is {_fmt(mtbf)} over {_fmt(mtbf)} plus {_fmt(mttr)}, which is {_fmt(res['availability'])}.",
            f"The downtime is one less the availability, times the hours in a year, which is {_fmt(res['downtime_hours'])} hours.",
            f"The system therefore works {_fmt(res['system_reliability'])} of the time it is asked, and rests {_fmt(res['downtime_hours'])} hours in a year."]

def alt_line(inp, res):
    mtbf = inp.get("mtbf_hours")
    mttr = inp.get("mttr_hours")
    downtime_alt = mttr / (mtbf + mttr) * 8760.0
    return (f"Work it from the repair time: {_fmt(mttr)} over {_fmt(mtbf)} plus {_fmt(mttr)} "
            f"times the hours in a year is {_fmt(_r5(downtime_alt))} hours, the same downtime.")

def alt_agrees(inp, res):
    mtbf = inp.get("mtbf_hours")
    mttr = inp.get("mttr_hours")
    return abs(_r5(mttr / (mtbf + mttr) * 8760.0) - res["downtime_hours"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"system reliability {_fmt(res['system_reliability'])}",
            f"availability {_fmt(res['availability'])}",
            f"downtime {_fmt(res['downtime_hours'])} hours"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(50, 100) / 100.0
        n = 1 + rng.randrange(0, 10)
        if 1 - (1 - r) ** n > 0.99:
            over += 1
    return f"100 seeded systems: {over} with a system reliability over 0.99 and {100 - over} at or under it."

inputs = {'component_reliability': 0.9, 'components': 4, 'mtbf_hours': 1000, 'mttr_hours': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

