"""Demo program for the Resilient Systems Calculator Database (resilient-systems-calculator-signature).
Run: python3 demo-resilient-systems-calculator-signature.py
The calculator computes from the numbers given.
"""
# resilient-systems-calculator-signature record 1: What A Resilient Systems Calculator Is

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
    b = inp.get("mtbf")
    r = inp.get("mttr")
    n = inp.get("redundancy")
    if not _is_num(b) or b <= 0 or b > 100000:
        return {"error": "The mean time between failures must be a number greater than zero and no more than one hundred thousand."}
    if not _is_num(r) or r <= 0 or r > 100:
        return {"error": "The mean time to repair must be a number greater than zero and no more than one hundred."}
    if not _is_whole(n) or n < 1 or n > 10:
        return {"error": "The redundancy must be a whole number from one to ten."}
    a = _r5(b / (b + r))
    sys_a = _r5(1 - (1 - a) ** n)
    lam = _r5(1 / b)
    down = _r5((1 - a) * 8760)
    return {"mtbf": b, "mttr": r, "redundancy": int(n),
            "availability": a, "system_availability": sys_a,
            "failure_rate": lam, "downtime_hours": down}
def _inputs_phrase(inp):
    return f"a system with a mean time between failures of {_fmt(inp.get('mtbf'))} hours, a mean time to repair of {_fmt(inp.get('mttr'))} hours, and a redundancy of {_fmt(inp.get('redundancy'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The availability is {_fmt(inp.get('mtbf'))} over {_fmt(inp.get('mtbf'))} plus {_fmt(inp.get('mttr'))}, which is {_fmt(res['availability'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The availability is {_fmt(inp.get('mtbf'))} over {_fmt(inp.get('mtbf'))} plus {_fmt(inp.get('mttr'))}, which is {_fmt(res['availability'])}." , f"The failure rate is one over {_fmt(inp.get('mtbf'))}, which is {_fmt(res['failure_rate'])}." , f"The downtime is one minus {_fmt(res['availability'])} times hours in a year, which is {_fmt(res['downtime_hours'])}." ]
def alt_line(inp, res):
    return f"Check the system availability the other way: one minus one minus the availability to the power of the redundancy is {_fmt(_r5(1 - (1 - res['availability']) ** res['redundancy']))}, which is the system availability." 
def alt_agrees(inp, res):
    return abs(res["system_availability"] - (1 - (1 - res["availability"]) ** res["redundancy"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"availability {_fmt(res['availability'])}", f"system availability {_fmt(res['system_availability'])}", f"failure rate {_fmt(res['failure_rate'])}", f"downtime hours {_fmt(res['downtime_hours'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        b = rng.randrange(1, 100001)
        r = rng.randrange(1, 10001) / 100
        if b / (b + r) < 0.99:
            over += 1
    return f'100 seeded systems: {over} with an availability under ninety nine hundredths and {100 - over} at or over it.'

inputs = {'mtbf': 1000, 'mttr': 10, 'redundancy': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

