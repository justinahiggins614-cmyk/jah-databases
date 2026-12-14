"""Demo program for the AI Reliability Calculator Database (ai-reliability-calculator-signature).
Run: python3 demo-ai-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# ai-reliability-calculator-signature record 1: What A AI Reliability Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    runs = inp.get("runs")
    if not _is_whole(runs) or runs < 0 or runs > 100000:
        return {"error": "The runs must be a whole number from zero to one hundred thousand."}
    runs = int(runs)
    successes = inp.get("successes")
    if not _is_whole(successes) or successes < 0 or successes > 100000:
        return {"error": "The successes must be a whole number from zero to one hundred thousand."}
    successes = int(successes)
    total_hours = inp.get("total_hours")
    if not _is_num(total_hours) or total_hours < 0 or total_hours > 100000:
        return {"error": "The total hours must be a number from zero to one hundred thousand."}
    total_hours = float(total_hours)
    if successes > runs:
        return {"error": "The successes cannot be more than the runs."}
    success_rate = _r5(100 * successes / runs) if runs > 0 else 0.0
    failures = runs - successes
    failure_rate = _r5(100 * failures / runs) if runs > 0 else 0.0
    successes_per_hour = _r5(successes / total_hours) if total_hours > 0 else 0.0
    return {"runs": runs, "successes": successes, "total_hours": total_hours, "success_rate": success_rate, "failures": failures, "failure_rate": failure_rate, "successes_per_hour": successes_per_hour}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('runs'))} runs, {_fmt(inp.get('successes'))} successes, {_fmt(inp.get('total_hours'))} total hours"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The success rate is {_fmt(inp.get('successes'))} over {_fmt(inp.get('runs'))}, times one hundred, which is {_fmt(res['success_rate'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The success rate is {_fmt(inp.get('successes'))} over {_fmt(inp.get('runs'))}, times one hundred, which is {_fmt(res['success_rate'])}.",
            f"The failures are {_fmt(inp.get('runs'))} minus {_fmt(inp.get('successes'))}, which is {_fmt(res['failures'])}.",
            f"The failure rate is the failures over {_fmt(inp.get('runs'))}, times one hundred, which is {_fmt(res['failure_rate'])}."]

def alt_line(inp, res):
    return f"Add them back: the success rate plus the failure rate are one hundred percent."

def alt_agrees(inp, res):
    return _r5(res["success_rate"] + res["failure_rate"]) == 100.0

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"success rate {_fmt(res['success_rate'])}",
            f"failures {_fmt(res['failures'])}",
            f"failure rate {_fmt(res['failure_rate'])}",
            f"successes per hour {_fmt(res['successes_per_hour'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(10, 101)
        s = rng.randrange(0, r + 1)
        if s * 100 // r > 90:
            over += 1
    return f"100 seeded runs: {over} over ninety percent success and {100 - over} at or under it."

inputs = {'runs': 100, 'successes': 98, 'total_hours': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

