"""Demo program for the Boundless System Verification Calculator Database (boundless-system-verification-calculator-signature).
Run: python3 demo-boundless-system-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# boundless-system-verification-calculator-signature record 1: What A Boundless System Verification Calculator Is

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
    n = inp.get("checks")
    p = inp.get("passed")
    t = inp.get("seconds")
    if not _is_whole(n) or n < 1 or n > 100000:
        return {"error": "The checks must be a whole number from one to one hundred thousand."}
    if not _is_whole(p) or p < 0 or p > 100000:
        return {"error": "The passed checks must be a whole number from zero to one hundred thousand."}
    if not _is_whole(t) or t < 1 or t > 10000:
        return {"error": "The seconds must be a whole number from one to ten thousand."}
    n = int(n)
    p = int(p)
    t = int(t)
    if p > n:
        return {"error": "The passed checks cannot be more than the checks."}
    return {"checks": n, "passed": p, "seconds": t,
            "failed_checks": n - p,
            "pass_rate": _r5(p / n * 100),
            "checks_per_second": _r5(n / t),
            "time_per_check": _r5(t / n)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('checks'))} checks with {_fmt(inp.get('passed'))} passed "
            f"in {_fmt(inp.get('seconds'))} seconds")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The failed checks are {_fmt(inp.get('checks'))} minus "
            f"{_fmt(inp.get('passed'))}, which is {_fmt(res['failed_checks'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The failed checks are {_fmt(inp.get('checks'))} minus {_fmt(inp.get('passed'))}, which is {_fmt(res['failed_checks'])}.",
            f"The pass rate is {_fmt(inp.get('passed'))} over {_fmt(inp.get('checks'))}, as a share of one hundred, which is {_fmt(res['pass_rate'])}.",
            f"The checks per second are {_fmt(inp.get('checks'))} over {_fmt(inp.get('seconds'))}, which is {_fmt(res['checks_per_second'])}."]

def alt_line(inp, res):
    return (f"Add them back: the passed checks plus the failed checks are "
            f"{_fmt(inp.get('passed'))} plus {_fmt(res['failed_checks'])}, which is "
            f"{_fmt(int(inp.get('passed')) + res['failed_checks'])}, the checks.")

def alt_agrees(inp, res):
    return int(inp.get("passed")) + res["failed_checks"] == int(inp.get("checks"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"failed checks {_fmt(res['failed_checks'])}",
            f"pass rate {_fmt(res['pass_rate'])}",
            f"checks per second {_fmt(res['checks_per_second'])}",
            f"time per check {_fmt(res['time_per_check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(1, 1001)
        p = rng.randrange(0, n + 1)
        if p / n * 100 > 95:
            over += 1
    return f"100 seeded verifications: {over} with a pass rate over ninety-five and {100 - over} at or under it."

inputs = {'checks': 1000, 'passed': 976, 'seconds': 50}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

