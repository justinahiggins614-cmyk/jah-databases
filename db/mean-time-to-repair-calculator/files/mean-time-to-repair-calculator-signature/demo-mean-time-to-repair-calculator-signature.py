"""Demo program for the Mean Time To Repair Calculator Database (mean-time-to-repair-calculator-signature).
Run: python3 demo-mean-time-to-repair-calculator-signature.py
The calculator computes from the numbers given.
"""
# mean-time-to-repair-calculator-signature record 1: What A Mean Time To Repair Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    r = inp.get("repair_hours")
    n = inp.get("repairs")
    u = inp.get("uptime_hours")
    if not _is_num(r) or r < 0.01 or r > 1000000:
        return {"error": "The repair hours must be a number from one hundredth to one million."}
    if not _is_whole(n) or n < 1 or n > 1000000:
        return {"error": "The repairs must be a whole number from one to one million."}
    if not _is_num(u) or u < 0.01 or u > 1000000:
        return {"error": "The uptime hours must be a number from one hundredth to one million."}
    mttr = _r5(r / n)
    avail = _r5(u / (u + r) * 100)
    return {"repair_hours": r, "repairs": int(n), "uptime_hours": u,
            "mttr": mttr,
            "availability": avail,
            "downtime_per_year": _r5(r / (u + r) * 8760)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('repair_hours'))} repair hours over {_fmt(inp.get('repairs'))} repairs "
            f"with {_fmt(inp.get('uptime_hours'))} uptime hours")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The mean time to repair is {_fmt(inp.get('repair_hours'))} repair hours divided by "
            f"{_fmt(inp.get('repairs'))} repairs, which is {_fmt(res['mttr'])} hours.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The mean time to repair is {_fmt(inp.get('repair_hours'))} repair hours divided by {_fmt(inp.get('repairs'))} repairs, which is {_fmt(res['mttr'])} hours.",
            f"The availability is {_fmt(inp.get('uptime_hours'))} divided by {_fmt(inp.get('uptime_hours'))} plus {_fmt(inp.get('repair_hours'))}, times one hundred, which is {_fmt(res['availability'])} percent.",
            f"The downtime per year is {_fmt(inp.get('repair_hours'))} divided by {_fmt(inp.get('uptime_hours'))} plus {_fmt(inp.get('repair_hours'))}, times eighty-seven hundred and sixty, which is {_fmt(res['downtime_per_year'])} hours."]

def alt_line(inp, res):
    return ("Work the shares the other way, by adding the availability to the downtime per year "
            "over eighty-seven and six tenths, and the sum agrees with one hundred.")

def alt_agrees(inp, res):
    return abs(res["availability"] + res["downtime_per_year"] / 87.6 - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"mean time to repair {_fmt(res['mttr'])}",
            f"availability {_fmt(res['availability'])}",
            f"downtime per year {_fmt(res['downtime_per_year'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = (1 + rng.randrange(100000000)) / 100
        n = rng.randrange(1, 1000001)
        u = (1 + rng.randrange(100000000)) / 100
        res = calc_compute({"repair_hours": r, "repairs": n, "uptime_hours": u})
        if "error" not in res and res["mttr"] > 10:
            over += 1
    return f"100 seeded repairs: {over} with a mean repair time over ten hours and {100 - over} at or under it."

inputs = {'repair_hours': 50, 'repairs': 10, 'uptime_hours': 10000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

